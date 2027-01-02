import { connect } from "cloudflare:sockets";

/**
 * 每账号出站代理（参照 oci-start 按租户绑代理 / R 探长每账号独立出站 IP）。
 * Workers 的 fetch 不能走代理，这里用 cloudflare:sockets 手工做
 * HTTP CONNECT / SOCKS5 握手，再 startTls 到 OCI 端点发原始 HTTP/1.1 请求。
 * 支持 http://、https://（TLS 连代理）、socks5://、socks5h://，均可带 user:pass@。
 */
export type ProxyResponse = {
  ok: boolean;
  status: number;
  headers: { get(name: string): string | null };
  text: string;
  bytes: Uint8Array;
};

const te = new TextEncoder();
const td = new TextDecoder();

export function parseProxyUrl(raw: string): URL {
  let u: URL;
  try { u = new URL(raw.trim()); } catch { throw new Error("代理地址格式不正确，示例：socks5://user:pass@host:1080 或 http://host:8080"); }
  if (!["http:", "https:", "socks5:", "socks5h:"].includes(u.protocol))
    throw new Error("代理只支持 http / https / socks5 / socks5h");
  if (!u.hostname) throw new Error("代理地址缺少主机名");
  return u;
}

class BufferedReader {
  private buf = new Uint8Array(0);
  private done = false;
  constructor(private reader: ReadableStreamDefaultReader<Uint8Array>) {}
  private async fill(min: number): Promise<boolean> {
    while (this.buf.length < min && !this.done) {
      const { value, done } = await this.reader.read();
      if (done) { this.done = true; break; }
      if (value?.length) {
        const next = new Uint8Array(this.buf.length + value.length);
        next.set(this.buf); next.set(value, this.buf.length);
        this.buf = next;
      }
    }
    return this.buf.length >= min;
  }
  async readExact(n: number): Promise<Uint8Array> {
    if (!await this.fill(n)) throw new Error("代理连接提前关闭");
    const out = this.buf.slice(0, n);
    this.buf = this.buf.slice(n);
    return out;
  }
  /** 读到分隔符（含）为止，返回分隔符之前的内容。 */
  async readUntil(sep: Uint8Array, limit = 65536): Promise<Uint8Array> {
    for (;;) {
      outer: for (let i = 0; i + sep.length <= this.buf.length; i++) {
        for (let j = 0; j < sep.length; j++) if (this.buf[i + j] !== sep[j]) continue outer;
        const out = this.buf.slice(0, i);
        this.buf = this.buf.slice(i + sep.length);
        return out;
      }
      if (this.buf.length > limit) throw new Error("代理响应头过大");
      if (!await this.fill(this.buf.length + 1)) throw new Error("代理连接提前关闭");
    }
  }
  async readRest(): Promise<Uint8Array> {
    while (!this.done) await this.fill(this.buf.length + 1);
    const out = this.buf; this.buf = new Uint8Array(0);
    return out;
  }
}

async function httpConnect(br: BufferedReader, writer: WritableStreamDefaultWriter<Uint8Array>, u: URL, host: string, port: number) {
  const target = host + ":" + port;
  let req = "CONNECT " + target + " HTTP/1.1\r\nHost: " + target + "\r\nProxy-Connection: keep-alive\r\n";
  if (u.username) req += "Proxy-Authorization: Basic " + btoa(decodeURIComponent(u.username) + ":" + decodeURIComponent(u.password)) + "\r\n";
  req += "\r\n";
  await writer.write(te.encode(req));
  const head = td.decode(await br.readUntil(te.encode("\r\n\r\n")));
  const status = Number(head.split(" ")[1] || 0);
  if (status !== 200) throw new Error("HTTP 代理 CONNECT 失败（" + status + "）：" + head.split("\r\n")[0]);
}

async function socks5Connect(br: BufferedReader, writer: WritableStreamDefaultWriter<Uint8Array>, u: URL, host: string, port: number) {
  const hasAuth = !!u.username;
  await writer.write(Uint8Array.from(hasAuth ? [5, 2, 0, 2] : [5, 1, 0]));
  const greet = await br.readExact(2);
  if (greet[0] !== 5 || greet[1] === 0xff) throw new Error("SOCKS5 代理握手失败");
  if (greet[1] === 2) {
    const user = te.encode(decodeURIComponent(u.username));
    const pass = te.encode(decodeURIComponent(u.password));
    await writer.write(Uint8Array.from([1, user.length, ...user, pass.length, ...pass]));
    const auth = await br.readExact(2);
    if (auth[1] !== 0) throw new Error("SOCKS5 代理认证失败（用户名/密码不正确）");
  }
  const hostBytes = te.encode(host);
  await writer.write(Uint8Array.from([5, 1, 0, 3, hostBytes.length, ...hostBytes, port >> 8, port & 255]));
  const head = await br.readExact(4);
  if (head[1] !== 0) throw new Error("SOCKS5 代理连接目标失败（代码 " + head[1] + "）");
  const atyp = head[3];
  if (atyp === 1) await br.readExact(4);
  else if (atyp === 3) { const len = (await br.readExact(1))[0]!; await br.readExact(len); }
  else if (atyp === 4) await br.readExact(16);
  await br.readExact(2); // bound port
}

export async function proxyFetch(proxyUrl: string, host: string, path: string, method: string, headers: Record<string, string>, body?: Uint8Array, timeoutMs = 60000): Promise<ProxyResponse> {
  const u = parseProxyUrl(proxyUrl);
  const isSocks = u.protocol.startsWith("socks5");
  const proxyPort = Number(u.port) || (isSocks ? 1080 : u.protocol === "https:" ? 443 : 80);
  const sock = connect(
    { hostname: u.hostname, port: proxyPort },
    { secureTransport: u.protocol === "https:" ? "on" : "starttls", allowHalfOpen: false }
  );
  const timer = setTimeout(() => { void sock.close().catch(() => {}); }, timeoutMs);
  try {
    await sock.opened;
    let reader = sock.readable.getReader();
    let writer = sock.writable.getWriter();
    let br = new BufferedReader(reader);
    if (isSocks) await socks5Connect(br, writer, u, host, 443);
    else await httpConnect(br, writer, u, host, 443);
    // 握手后升级 TLS 到 OCI 端点；startTls 前必须释放 reader/writer 锁。
    reader.releaseLock(); writer.releaseLock();
    const tls = sock.startTls();
    reader = tls.readable.getReader();
    writer = tls.writable.getWriter();
    br = new BufferedReader(reader);

    const lines = [method + " " + path + " HTTP/1.1", "host: " + host, "connection: close", "accept-encoding: identity"];
    // 请求头顺序按客户端画像（User-Agent）固定打乱，不同账号顺序不同，同一账号保持一致。
    const ua = headers["user-agent"] || "";
    const rank = (k: string) => { let h = 0; const seed = ua + "|" + k; for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0; return h; };
    for (const [k, v] of Object.entries(headers).sort((a, b) => rank(a[0]) - rank(b[0]))) lines.push(k + ": " + v);
    if (body !== undefined) lines.push("content-length: " + body.length);
    await writer.write(te.encode(lines.join("\r\n") + "\r\n\r\n"));
    if (body?.length) await writer.write(body);

    const headText = td.decode(await br.readUntil(te.encode("\r\n\r\n"), 262144));
    const [statusLine, ...headerLines] = headText.split("\r\n");
    const status = Number((statusLine || "").split(" ")[1] || 0);
    const map = new Map<string, string>();
    for (const line of headerLines) {
      const i = line.indexOf(":");
      if (i > 0) map.set(line.slice(0, i).trim().toLowerCase(), line.slice(i + 1).trim());
    }
    let bytes: Uint8Array;
    if ((map.get("transfer-encoding") || "").toLowerCase().includes("chunked")) {
      const chunks: Uint8Array[] = [];
      for (;;) {
        const sizeLine = td.decode(await br.readUntil(te.encode("\r\n"), 1024));
        const size = parseInt(sizeLine.split(";")[0]!, 16);
        if (!size) { await br.readUntil(te.encode("\r\n"), 8192).catch(() => new Uint8Array(0)); break; }
        chunks.push(await br.readExact(size));
        await br.readExact(2); // trailing CRLF
      }
      bytes = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
      let off = 0; for (const c of chunks) { bytes.set(c, off); off += c.length; }
    } else if (map.has("content-length")) {
      bytes = await br.readExact(Number(map.get("content-length")) || 0);
    } else {
      bytes = await br.readRest();
    }
    return {
      ok: status >= 200 && status < 300,
      status,
      headers: { get: (name: string) => map.get(name.toLowerCase()) ?? null },
      text: td.decode(bytes),
      bytes
    };
  } finally {
    clearTimeout(timer);
    try { await sock.close(); } catch { /* 已关闭 */ }
  }
}

/** 连通性探测（参照 oci-start testConnection）：经代理 CONNECT 到 www.oracle.com:443，只做握手不发请求。 */
export async function probeProxy(proxyUrl: string): Promise<{ connected: boolean; elapsedMs: number; error?: string }> {
  const started = Date.now();
  const u = parseProxyUrl(proxyUrl);
  const isSocks = u.protocol.startsWith("socks5");
  const proxyPort = Number(u.port) || (isSocks ? 1080 : u.protocol === "https:" ? 443 : 80);
  const sock = connect(
    { hostname: u.hostname, port: proxyPort },
    { secureTransport: u.protocol === "https:" ? "on" : "off", allowHalfOpen: false }
  );
  const timer = setTimeout(() => { void sock.close().catch(() => {}); }, 15000);
  try {
    await sock.opened;
    const reader = sock.readable.getReader();
    const writer = sock.writable.getWriter();
    const br = new BufferedReader(reader);
    if (isSocks) await socks5Connect(br, writer, u, "www.oracle.com", 443);
    else await httpConnect(br, writer, u, "www.oracle.com", 443);
    return { connected: true, elapsedMs: Date.now() - started };
  } catch (e) {
    return { connected: false, elapsedMs: Date.now() - started, error: e instanceof Error ? e.message : String(e) };
  } finally {
    clearTimeout(timer);
    try { await sock.close(); } catch { /* 已关闭 */ }
  }
}
