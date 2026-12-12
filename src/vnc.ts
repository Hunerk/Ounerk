import { DurableObject } from "cloudflare:workers";
import type { Client, ClientChannel } from "ssh2";
import { audit, clearConsoleConnections, fjson, hexid, nowSec, readAccount, seal, signedRequest, unseal } from "./oci-features";
import type { SshEnv } from "./ssh";
import { generateRsaKeypair } from "./keys";
import { describeSshError, forwardOut, sshConnect } from "./tunnel";

const SESSION_TTL = 30 * 60;

type SessionRow = {
  id: string; account_id: string; instance_id: string; connection_id: string; region: string;
  key_ciphertext: string; key_iv: string; created_at: number; expires_at: number; kind?: string;
};

/* ------------------------------------------------------- Worker 路由 */

async function pollActive(c: any, id: string): Promise<any> {
  for (let i = 0; i < 12; i++) {
    const x = await signedRequest(c, "GET", "/20160918/instanceConsoleConnections/" + encodeURIComponent(id));
    if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 400));
    const item = JSON.parse(x.text);
    if (item.lifecycleState === "ACTIVE") return item;
    if (item.lifecycleState === "FAILED" || item.lifecycleState === "DELETED") throw new Error("控制台连接状态：" + item.lifecycleState);
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error("控制台连接创建超时，请稍后重试");
}

export async function cleanupVncSessions(env: SshEnv) {
  const rows = await env.DB.prepare("SELECT * FROM vnc_sessions WHERE expires_at<?").bind(nowSec()).all<SessionRow>();
  for (const r of rows.results || []) {
    try {
      const c = await readAccount(env, r.account_id);
      if (c) await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(r.connection_id));
    } catch { /* best effort */ }
    await env.DB.prepare("DELETE FROM vnc_sessions WHERE id=?").bind(r.id).run();
  }
}

export async function handleVnc(req: Request, env: SshEnv, u: URL): Promise<Response | null> {
  if (!u.pathname.startsWith("/api/vnc/")) return null;
  try {
    if (u.pathname === "/api/vnc/ws" && req.method === "GET") {
      if (req.headers.get("Upgrade") !== "websocket") return fjson({ error: "需要 WebSocket 连接" }, 426);
      const origin = req.headers.get("Origin");
      if (!origin || new URL(origin).host !== u.host) return fjson({ error: "来源校验失败" }, 403);
      const sid = u.searchParams.get("session") || "";
      const row = await env.DB.prepare("SELECT id FROM vnc_sessions WHERE id=? AND expires_at>?").bind(sid, nowSec()).first();
      if (!row) return fjson({ error: "会话不存在或已过期，请重新创建" }, 404);
      const stub = env.VNC_TUNNEL.get(env.VNC_TUNNEL.idFromName("vnc:" + sid + ":" + hexid(4)));
      return stub.fetch(new Request("https://vnc.internal/tunnel?session=" + encodeURIComponent(sid) + "&cols=" + (u.searchParams.get("cols") || "80") + "&rows=" + (u.searchParams.get("rows") || "24"), req));
    }

    if (u.pathname === "/api/vnc/console-connections" && req.method === "GET") {
      const c = await readAccount(env, u.searchParams.get("accountId") || "");
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const instanceId = u.searchParams.get("instanceId");
      const q = "/20160918/instanceConsoleConnections?compartmentId=" + encodeURIComponent(c.compartmentOCID) + (instanceId ? "&instanceId=" + encodeURIComponent(instanceId) : "");
      const x = await signedRequest(c, "GET", q);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      const items = (JSON.parse(x.text) as any[]).filter((i) => i.lifecycleState !== "DELETED");
      return fjson({ items });
    }

    if (u.pathname === "/api/vnc/start" && req.method === "POST") {
      const b = await req.json() as any;
      const c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      if (!/^ocid1\.instance\./.test(String(b.instanceId || ""))) return fjson({ error: "实例 OCID 无效" }, 400);
      const kind = b.kind === "serial" ? "serial" : "vnc";
      const { privatePem, publicOpenSsh } = await generateRsaKeypair();
      // 先清理残留控制台连接并等删除完成：同一实例只能有一个连接，残留未删完创建会报
      // 409 IncorrectState（already exists or has not been terminated）；旧连接绑的是旧密钥也无法复用。
      const clearStale = async () => {
        const cleared = await clearConsoleConnections(c, b.instanceId);
        for (const cid of cleared) await env.DB.prepare("DELETE FROM vnc_sessions WHERE connection_id=?").bind(cid).run();
      };
      await clearStale();
      let made = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({ instanceId: b.instanceId, publicKey: publicOpenSsh }));
      if (made.response.status === 409) {
        await clearStale();
        made = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({ instanceId: b.instanceId, publicKey: publicOpenSsh }));
      }
      if (!made.response.ok) return fjson({ error: made.response.status === 409
        ? "OCI 仍拒绝创建控制台连接（残留连接未删完），请稍后重试，或在「VNC / 串行控制台」页手动删除已有连接。原始错误：" + made.text.slice(0, 400)
        : "OCI " + made.response.status + ": " + made.text.slice(0, 600) }, 502);
      const created = JSON.parse(made.text);
      const active = await pollActive(c, created.id);
      const sealed = await seal(env, privatePem);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO vnc_sessions(id,account_id,instance_id,connection_id,region,key_ciphertext,key_iv,kind,created_at,expires_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
        .bind(id, c.id, b.instanceId, active.id, c.region, sealed.ciphertext, sealed.iv, kind, now, now + SESSION_TTL).run();
      await audit(env, "CONSOLE_CONNECTION_CREATE", active.id, { instanceId: b.instanceId, kind });
      return fjson({ ok: true, sessionId: id, connectionId: active.id, kind, expiresAt: now + SESSION_TTL }, 201);
    }

    const del = u.pathname.match(/^\/api\/vnc\/console-connections\/([^/]+)$/);
    if (del && req.method === "DELETE") {
      const c = await readAccount(env, u.searchParams.get("accountId") || "");
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const cid = decodeURIComponent(del[1]!);
      const x = await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(cid));
      if (!x.response.ok && x.response.status !== 404) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await env.DB.prepare("DELETE FROM vnc_sessions WHERE connection_id=?").bind(cid).run();
      await audit(env, "CONSOLE_CONNECTION_DELETE", cid, {});
      return fjson({ ok: true });
    }
    return fjson({ error: "接口不存在" }, 404);
  } catch (e) {
    return fjson({ error: describeSshError(e) }, 400);
  }
}

/* ------------------------------------------------------- Durable Object：SSH-over-SSH 隧道 */

export class VncTunnel extends DurableObject<SshEnv> {
  async fetch(req: Request): Promise<Response> {
    const u = new URL(req.url);
    if (u.pathname !== "/tunnel" || req.headers.get("Upgrade") !== "websocket") return new Response("需要 WebSocket", { status: 426 });
    const row = await this.env.DB.prepare("SELECT * FROM vnc_sessions WHERE id=? AND expires_at>?").bind(u.searchParams.get("session") || "", nowSec()).first<SessionRow>();
    if (!row) return fjson({ error: "会话不存在或已过期" }, 404);
    const cols = Number(u.searchParams.get("cols")) || 80, rows = Number(u.searchParams.get("rows")) || 24;

    const pair = new WebSocketPair();
    const client = pair[0], server = pair[1];
    server.accept();
    const kind = row.kind === "serial" ? "serial" : "vnc";
    const status = (type: string, message: string) => { if (kind === "serial") { try { server.send(JSON.stringify({ type, message })); } catch { /* closed */ } } };
    let a: Client | null = null, b: Client | null = null, stream: ClientChannel | null = null, closed = false;
    const queue: Uint8Array[] = [];
    const cleanup = () => {
      if (closed) return; closed = true;
      try { stream?.close(); } catch { /* ignore */ }
      try { b?.end(); } catch { /* ignore */ }
      try { a?.end(); } catch { /* ignore */ }
      try { server.close(1000, "closed"); } catch { /* ignore */ }
    };
    const handle = (d: string | ArrayBuffer) => {
      if (typeof d === "string") {
        if (kind !== "serial") return;
        let m: any; try { m = JSON.parse(d); } catch { return; }
        if (m.type === "resize" && stream) { try { stream.setWindow(Math.max(1, m.rows | 0), Math.max(1, m.cols | 0), 0, 0); } catch { /* ignore */ } }
        else if (m.type === "input" && typeof m.data === "string") { if (stream) stream.write(m.data); }
        return;
      }
      const bytes = new Uint8Array(d);
      if (stream) stream.write(Buffer.from(bytes)); else queue.push(bytes);
    };
    // 二进制帧在新兼容日期下以 Blob 交付，统一转成 ArrayBuffer，并用 Promise 链保证顺序
    let chain: Promise<void> = Promise.resolve();
    server.addEventListener("message", (ev) => {
      const d = ev.data as string | ArrayBuffer | Blob;
      chain = chain.then(async () => handle(typeof d === "string" ? d : d instanceof Blob ? await d.arrayBuffer() : d)).catch(() => {});
    });
    server.addEventListener("close", cleanup);
    server.addEventListener("error", cleanup);

    (async () => {
      try {
        status("info", "正在连接 OCI 控制台网关 ...");
        const key = await unseal(this.env, row.key_ciphertext, row.key_iv);
        a = await sshConnect({ host: "instance-console." + row.region + ".oci.oraclecloud.com", port: 443, username: row.connection_id, privateKey: key, skipHostCheck: true }, 20000);
        a.on("error", cleanup); a.on("close", cleanup);
        const target = kind === "serial" ? row.connection_id : row.instance_id;
        const hop = await forwardOut(a, target, 22);
        b = await sshConnect({ sock: hop, host: target, port: 22, username: target, privateKey: key, skipHostCheck: true }, 20000);
        b.on("error", cleanup); b.on("close", cleanup);
        if (kind === "serial") {
          stream = await new Promise<ClientChannel>((res, rej) => b!.shell({ term: "xterm-256color", cols, rows }, (e, s) => (e ? rej(e) : res(s))));
        } else {
          stream = await forwardOut(b, row.instance_id, 5900);
        }
        stream.on("data", (d: Buffer) => { try { server.send(new Uint8Array(d)); } catch { cleanup(); } });
        stream.on("close", cleanup);
        status("ready", "已连接");
        for (const q of queue.splice(0)) stream.write(Buffer.from(q));
      } catch (e) {
        status("error", describeSshError(e));
        cleanup();
      }
    })();

    const headers: Record<string, string> = {};
    if ((req.headers.get("Sec-WebSocket-Protocol") || "").split(",").map((s) => s.trim()).includes("binary")) headers["Sec-WebSocket-Protocol"] = "binary";
    return new Response(null, { status: 101, webSocket: client, headers });
  }
}
