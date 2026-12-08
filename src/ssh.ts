import { DurableObject } from "cloudflare:workers";
import type { Client, ClientChannel, SFTPWrapper } from "ssh2";
import { audit, b64e, fjson, hexid, nowSec, seal, unseal } from "./oci-features";
import { describeSshError, hexToSshFingerprint, sshConnect } from "./tunnel";

export type SshEnv = {
  DB: D1Database;
  KEY_ENCRYPTION_SECRET: string;
  SSH_TUNNEL: DurableObjectNamespace;
  VNC_TUNNEL: DurableObjectNamespace;
};

type ConnRow = {
  id: string; name: string; host: string; port: number; username: string; auth_type: string;
  secret_ciphertext: string | null; secret_iv: string | null;
  passphrase_ciphertext: string | null; passphrase_iv: string | null;
  host_fingerprint: string | null; account_id: string | null; instance_id: string | null;
  sort_order: number; created_at: number; updated_at: number;
};

const MAX_FILE = 25 * 1024 * 1024;
const HOST_RE = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,251}[a-zA-Z0-9])?|\[?[0-9a-fA-F:]+\]?)$/;

function publicRow(r: ConnRow) {
  return {
    id: r.id, name: r.name, host: r.host, port: r.port, username: r.username, authType: r.auth_type,
    hasSecret: !!r.secret_ciphertext, hasPassphrase: !!r.passphrase_ciphertext,
    hostFingerprint: r.host_fingerprint ? hexToSshFingerprint(r.host_fingerprint) : null,
    accountId: r.account_id, instanceId: r.instance_id, sortOrder: r.sort_order,
    createdAt: r.created_at, updatedAt: r.updated_at
  };
}

async function loadRow(env: SshEnv, id: string) {
  return env.DB.prepare("SELECT * FROM ssh_connections WHERE id=?").bind(id).first<ConnRow>();
}

function validate(b: any, partial: boolean) {
  const out: Record<string, unknown> = {};
  if (!partial || b.name !== undefined) {
    const name = String(b.name || "").trim().slice(0, 80);
    if (!name) throw new Error("连接名称必填");
    out.name = name;
  }
  if (!partial || b.host !== undefined) {
    const host = String(b.host || "").trim();
    if (!host || !HOST_RE.test(host)) throw new Error("主机地址无效");
    out.host = host.replace(/^\[|\]$/g, "");
  }
  if (!partial || b.port !== undefined) {
    const port = Number(b.port ?? 22);
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("端口无效");
    out.port = port;
  }
  if (!partial || b.username !== undefined) {
    const username = String(b.username || "").trim();
    if (!username || username.length > 64 || /\s/.test(username)) throw new Error("用户名无效");
    out.username = username;
  }
  if (!partial || b.authType !== undefined) {
    const authType = String(b.authType || "password");
    if (!["password", "key"].includes(authType)) throw new Error("认证方式无效");
    out.authType = authType;
  }
  return out;
}

async function connectFromRow(env: SshEnv, r: ConnRow, onFp?: (hex: string) => void): Promise<Client> {
  if (!r.secret_ciphertext || !r.secret_iv) throw new Error("该连接没有保存密码或私钥");
  const secret = await unseal(env, r.secret_ciphertext, r.secret_iv);
  const passphrase = r.passphrase_ciphertext && r.passphrase_iv ? await unseal(env, r.passphrase_ciphertext, r.passphrase_iv) : undefined;
  return sshConnect({
    host: r.host, port: r.port, username: r.username,
    ...(r.auth_type === "key" ? { privateKey: secret, passphrase } : { password: secret }),
    expectedFingerprint: r.host_fingerprint,
    onFingerprint: onFp
  });
}

/* --------------------------------------------------------------- Worker 侧路由 */

export async function handleSsh(req: Request, env: SshEnv, u: URL): Promise<Response | null> {
  if (!u.pathname.startsWith("/api/ssh/")) return null;
  try {
    if (u.pathname === "/api/ssh/ws" && req.method === "GET") {
      if (req.headers.get("Upgrade") !== "websocket") return fjson({ error: "需要 WebSocket 连接" }, 426);
      const origin = req.headers.get("Origin");
      if (!origin || new URL(origin).host !== u.host) return fjson({ error: "来源校验失败" }, 403);
      const id = u.searchParams.get("id") || "";
      if (!await loadRow(env, id)) return fjson({ error: "SSH 连接不存在" }, 404);
      const stub = env.SSH_TUNNEL.get(env.SSH_TUNNEL.idFromName("shell:" + id + ":" + hexid(4)));
      return stub.fetch(new Request("https://ssh.internal/shell?id=" + encodeURIComponent(id) + "&cols=" + (u.searchParams.get("cols") || "80") + "&rows=" + (u.searchParams.get("rows") || "24"), req));
    }

    if (u.pathname === "/api/ssh/connections" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM ssh_connections ORDER BY sort_order, created_at").all<ConnRow>();
      return fjson({ items: (r.results || []).map(publicRow) });
    }
    if (u.pathname === "/api/ssh/connections" && req.method === "POST") {
      const b = await req.json() as any;
      const v = validate(b, false) as any;
      const secretRaw = String(v.authType === "key" ? b.privateKey || "" : b.password || "");
      if (!secretRaw) return fjson({ error: v.authType === "key" ? "请填写私钥" : "请填写密码" }, 400);
      if (v.authType === "key" && !secretRaw.includes("-----BEGIN")) return fjson({ error: "私钥必须是 PEM / OpenSSH 格式文本" }, 400);
      const id = hexid(), now = nowSec();
      const sec = await seal(env, secretRaw);
      const pass = b.passphrase ? await seal(env, String(b.passphrase)) : null;
      const max = await env.DB.prepare("SELECT COALESCE(MAX(sort_order),0)+1 AS n FROM ssh_connections").first<{ n: number }>();
      await env.DB.prepare("INSERT INTO ssh_connections(id,name,host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,account_id,instance_id,sort_order,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, v.name, v.host, v.port, v.username, v.authType, sec.ciphertext, sec.iv, pass?.ciphertext ?? null, pass?.iv ?? null, b.accountId || null, b.instanceId || null, max?.n || 1, now, now).run();
      await audit(env, "SSH_CONNECTION_CREATE", id, { name: v.name, host: v.host });
      return fjson({ ok: true, id }, 201);
    }
    if (u.pathname === "/api/ssh/connections/reorder" && req.method === "POST") {
      const b = await req.json() as any;
      const ids: string[] = Array.isArray(b.ids) ? b.ids.map(String) : [];
      await env.DB.batch(ids.map((id, i) => env.DB.prepare("UPDATE ssh_connections SET sort_order=? WHERE id=?").bind(i + 1, id)));
      return fjson({ ok: true });
    }

    const m = u.pathname.match(/^\/api\/ssh\/connections\/([a-f0-9]+)(?:\/(.*))?$/);
    if (!m) return fjson({ error: "接口不存在" }, 404);
    const id = m[1]!, sub = m[2] || "";
    const row = await loadRow(env, id);
    if (!row) return fjson({ error: "SSH 连接不存在" }, 404);

    if (!sub && req.method === "PATCH") {
      const b = await req.json() as any;
      const v = validate(b, true) as any;
      const sets: string[] = [], vals: unknown[] = [];
      const map: Record<string, string> = { name: "name", host: "host", port: "port", username: "username", authType: "auth_type" };
      for (const k of Object.keys(v)) { sets.push(map[k] + "=?"); vals.push(v[k]); }
      const secretRaw = String((v.authType || row.auth_type) === "key" ? b.privateKey || "" : b.password || "");
      if (secretRaw) { const s = await seal(env, secretRaw); sets.push("secret_ciphertext=?", "secret_iv=?"); vals.push(s.ciphertext, s.iv); }
      if (b.passphrase) { const s = await seal(env, String(b.passphrase)); sets.push("passphrase_ciphertext=?", "passphrase_iv=?"); vals.push(s.ciphertext, s.iv); }
      // 主机/端口变化或显式要求时重置已保存的主机指纹
      if (b.resetFingerprint || v.host !== undefined && v.host !== row.host || v.port !== undefined && v.port !== row.port) sets.push("host_fingerprint=NULL");
      if (!sets.length) return fjson({ ok: true });
      sets.push("updated_at=?"); vals.push(nowSec());
      await env.DB.prepare("UPDATE ssh_connections SET " + sets.join(",") + " WHERE id=?").bind(...vals, id).run();
      await audit(env, "SSH_CONNECTION_UPDATE", id, { fields: Object.keys(v), resetFingerprint: !!b.resetFingerprint });
      return fjson({ ok: true });
    }
    if (!sub && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM ssh_connections WHERE id=?").bind(id).run();
      await audit(env, "SSH_CONNECTION_DELETE", id, { name: row.name });
      return fjson({ ok: true });
    }
    if (sub === "duplicate" && req.method === "POST") {
      const nid = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO ssh_connections(id,name,host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,account_id,instance_id,sort_order,created_at,updated_at) SELECT ?,name||' 副本',host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,account_id,instance_id,sort_order+1,?,? FROM ssh_connections WHERE id=?")
        .bind(nid, now, now, id).run();
      return fjson({ ok: true, id: nid }, 201);
    }
    if (sub === "test" && req.method === "POST") {
      let fp: string | null = null;
      const c = await connectFromRow(env, row, (h) => { fp = h; });
      c.end();
      if (fp) await env.DB.prepare("UPDATE ssh_connections SET host_fingerprint=? WHERE id=? AND host_fingerprint IS NULL").bind(fp, id).run();
      return fjson({ ok: true, hostFingerprint: fp ? hexToSshFingerprint(fp) : (row.host_fingerprint ? hexToSshFingerprint(row.host_fingerprint) : null) });
    }

    // SFTP：转发给 Durable Object，由其建立 SSH 并执行单次文件操作
    const f = sub.match(/^files(?:\/(list|download|view|write|upload|mkdir|rename|delete))?$/);
    if (f) {
      const op = f[1] || "list";
      const stub = env.SSH_TUNNEL.get(env.SSH_TUNNEL.idFromName("sftp:" + id));
      const target = new URL("https://ssh.internal/sftp");
      target.searchParams.set("id", id);
      target.searchParams.set("op", op);
      for (const k of ["path", "to"]) { const v = u.searchParams.get(k); if (v !== null) target.searchParams.set(k, v); }
      const init: RequestInit = { method: req.method };
      if (req.method !== "GET" && req.method !== "HEAD") { init.body = req.body; init.headers = { "content-type": req.headers.get("content-type") || "application/octet-stream" }; }
      return stub.fetch(new Request(target.toString(), init));
    }
    return fjson({ error: "接口不存在" }, 404);
  } catch (e) {
    return fjson({ error: describeSshError(e) }, 400);
  }
}

/* --------------------------------------------------------------- Durable Object */

const p = <T>(fn: (cb: (err: any, v: T) => void) => void) => new Promise<T>((res, rej) => fn((e, v) => (e ? rej(e) : res(v))));
const isDir = (mode: number) => (mode & 0o170000) === 0o040000;
const isLink = (mode: number) => (mode & 0o170000) === 0o120000;

async function rmrf(sftp: SFTPWrapper, path: string): Promise<void> {
  const st = await p<any>((cb) => sftp.lstat(path, cb));
  if (isDir(st.mode)) {
    const list = await p<any[]>((cb) => sftp.readdir(path, cb));
    for (const e of list) if (e.filename !== "." && e.filename !== "..") await rmrf(sftp, path.replace(/\/$/, "") + "/" + e.filename);
    await p<void>((cb) => sftp.rmdir(path, cb as any));
  } else {
    await p<void>((cb) => sftp.unlink(path, cb as any));
  }
}

export class SshTunnel extends DurableObject<SshEnv> {
  async fetch(req: Request): Promise<Response> {
    const u = new URL(req.url);
    const id = u.searchParams.get("id") || "";
    const row = await loadRow(this.env, id);
    if (!row) return fjson({ error: "SSH 连接不存在" }, 404);
    if (u.pathname === "/shell") return this.shell(req, row, Number(u.searchParams.get("cols")) || 80, Number(u.searchParams.get("rows")) || 24);
    if (u.pathname === "/sftp") return this.sftp(req, row, u);
    return fjson({ error: "not found" }, 404);
  }

  private shell(req: Request, row: ConnRow, cols: number, rows: number): Response {
    if (req.headers.get("Upgrade") !== "websocket") return new Response("需要 WebSocket", { status: 426 });
    const pair = new WebSocketPair();
    const client = pair[0], server = pair[1];
    server.accept();
    const status = (type: string, message: string) => { try { server.send(JSON.stringify({ type, message })); } catch { /* closed */ } };
    let ssh: Client | null = null, stream: ClientChannel | null = null, closed = false, lastActive = Date.now();
    const queue: (string | Uint8Array)[] = [];
    const cleanup = () => {
      if (closed) return; closed = true;
      clearInterval(idle);
      try { stream?.close(); } catch { /* ignore */ }
      try { ssh?.end(); } catch { /* ignore */ }
      try { server.close(1000, "closed"); } catch { /* ignore */ }
    };
    const idle = setInterval(() => { if (Date.now() - lastActive > 30 * 60_000) { status("error", "空闲超过 30 分钟，连接已关闭"); cleanup(); } }, 30_000);
    const feed = (d: string | ArrayBuffer) => {
      lastActive = Date.now();
      if (typeof d === "string") {
        let m: any; try { m = JSON.parse(d); } catch { return; }
        if (m.type === "resize" && stream) { try { stream.setWindow(Math.max(1, m.rows | 0), Math.max(1, m.cols | 0), 0, 0); } catch { /* ignore */ } }
        else if (m.type === "input" && typeof m.data === "string") { if (stream) stream.write(m.data); else queue.push(m.data); }
        else if (m.type === "ping") status("pong", "");
      } else {
        const b = new Uint8Array(d);
        if (stream) stream.write(Buffer.from(b)); else queue.push(b);
      }
    };
    // 二进制帧在新兼容日期下以 Blob 交付，统一转成 ArrayBuffer，并用 Promise 链保证输入顺序
    let chain: Promise<void> = Promise.resolve();
    server.addEventListener("message", (ev) => {
      const d = ev.data as string | ArrayBuffer | Blob;
      chain = chain.then(async () => feed(typeof d === "string" ? d : d instanceof Blob ? await d.arrayBuffer() : d)).catch(() => {});
    });
    server.addEventListener("close", cleanup);
    server.addEventListener("error", cleanup);

    (async () => {
      try {
        status("info", "正在连接 " + row.host + ":" + row.port + " ...");
        let fp: string | null = null;
        ssh = await connectFromRow(this.env, row, (h) => { fp = h; });
        if (fp) {
          await this.env.DB.prepare("UPDATE ssh_connections SET host_fingerprint=? WHERE id=? AND host_fingerprint IS NULL").bind(fp, row.id).run();
          status("info", "首次连接，已记录主机指纹 " + hexToSshFingerprint(fp));
        }
        ssh.on("close", cleanup);
        ssh.on("error", cleanup);
        stream = await new Promise<ClientChannel>((res, rej) => ssh!.shell({ term: "xterm-256color", cols, rows }, (e, s) => (e ? rej(e) : res(s))));
        stream.on("data", (d: Buffer) => { try { server.send(new Uint8Array(d)); } catch { cleanup(); } });
        stream.stderr.on("data", (d: Buffer) => { try { server.send(new Uint8Array(d)); } catch { cleanup(); } });
        stream.on("close", cleanup);
        status("ready", "已连接");
        for (const q of queue.splice(0)) stream.write(typeof q === "string" ? q : Buffer.from(q));
      } catch (e) {
        status("error", describeSshError(e));
        cleanup();
      }
    })();
    return new Response(null, { status: 101, webSocket: client });
  }

  private async sftp(req: Request, row: ConnRow, u: URL): Promise<Response> {
    const op = u.searchParams.get("op") || "list";
    const path = u.searchParams.get("path") || "";
    let ssh: Client | null = null;
    try {
      let fp: string | null = null;
      ssh = await connectFromRow(this.env, row, (h) => { fp = h; });
      if (fp) await this.env.DB.prepare("UPDATE ssh_connections SET host_fingerprint=? WHERE id=? AND host_fingerprint IS NULL").bind(fp, row.id).run();
      const sftp = await p<SFTPWrapper>((cb) => ssh!.sftp(cb as any));
      const real = path || await p<string>((cb) => sftp.realpath(".", cb));

      if (op === "list") {
        const list = await p<any[]>((cb) => sftp.readdir(real, cb));
        const items = list.filter((e) => e.filename !== "." && e.filename !== "..").map((e) => ({
          name: e.filename, size: e.attrs.size, mtime: e.attrs.mtime, mode: e.attrs.mode,
          type: isDir(e.attrs.mode) ? "dir" : isLink(e.attrs.mode) ? "link" : "file"
        })).sort((a, b) => (a.type === "dir" ? 0 : 1) - (b.type === "dir" ? 0 : 1) || a.name.localeCompare(b.name));
        return fjson({ path: real, items });
      }
      if (op === "download" || op === "view") {
        const st = await p<any>((cb) => sftp.stat(real, cb));
        const limit = op === "view" ? 1024 * 1024 : MAX_FILE;
        if (isDir(st.mode)) return fjson({ error: "这是目录" }, 400);
        if (st.size > limit) return fjson({ error: "文件过大（" + (op === "view" ? "在线查看上限 1 MB" : "单次下载上限 25 MB") + "），请使用 scp/rsync" }, 413);
        const data = await p<Buffer>((cb) => sftp.readFile(real, cb as any));
        if (op === "view") return fjson({ path: real, size: st.size, content: new TextDecoder("utf-8", { fatal: false }).decode(data) });
        const name = real.split("/").pop() || "file";
        return new Response(new Uint8Array(data), { headers: {
          "content-type": "application/octet-stream", "cache-control": "no-store",
          "content-disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(name)
        } });
      }
      if (op === "write" || op === "upload") {
        if (!path) return fjson({ error: "缺少目标路径" }, 400);
        let data: Uint8Array;
        if (op === "write") { const b = await req.json() as any; data = new TextEncoder().encode(String(b.content ?? "")); }
        else data = new Uint8Array(await req.arrayBuffer());
        if (data.length > MAX_FILE) return fjson({ error: "文件过大，单次上传上限 25 MB" }, 413);
        await p<void>((cb) => sftp.writeFile(path, Buffer.from(data), cb as any));
        await audit(this.env, op === "write" ? "SFTP_WRITE" : "SFTP_UPLOAD", row.id, { path, size: data.length });
        return fjson({ ok: true, size: data.length });
      }
      if (op === "mkdir") {
        if (!path) return fjson({ error: "缺少目录路径" }, 400);
        await p<void>((cb) => sftp.mkdir(path, cb as any));
        return fjson({ ok: true });
      }
      if (op === "rename") {
        const to = u.searchParams.get("to") || "";
        if (!path || !to) return fjson({ error: "缺少源或目标路径" }, 400);
        await p<void>((cb) => sftp.rename(path, to, cb as any));
        await audit(this.env, "SFTP_RENAME", row.id, { from: path, to });
        return fjson({ ok: true });
      }
      if (op === "delete") {
        if (!path || path === "/" || path.split("/").filter(Boolean).length < 1) return fjson({ error: "拒绝删除根目录或空路径" }, 400);
        await rmrf(sftp, path);
        await audit(this.env, "SFTP_DELETE", row.id, { path });
        return fjson({ ok: true });
      }
      return fjson({ error: "不支持的操作" }, 400);
    } catch (e) {
      return fjson({ error: describeSshError(e) }, 502);
    } finally {
      try { ssh?.end(); } catch { /* ignore */ }
    }
  }
}

export { b64e };
