import { connect } from "cloudflare:sockets";
import { Duplex } from "node:stream";
import { Client } from "ssh2";
import { normalizePrivateKey } from "./keys";
import type { ClientChannel, ConnectConfig } from "ssh2";

// Workers 里没有 node:net 的出站 TCP，使用 cloudflare:sockets 并包装成 Node Duplex 交给 ssh2。
// ssh2 的 poly1305 WASM 初始化已由 scripts/patch-ssh2.mjs 去掉，因此不协商 chacha20 算法。
export const SSH_ALGORITHMS: NonNullable<ConnectConfig["algorithms"]> = {
  cipher: ["aes128-gcm@openssh.com", "aes256-gcm@openssh.com", "aes128-ctr", "aes192-ctr", "aes256-ctr"]
};

export function socketDuplex(hostname: string, port: number): Duplex {
  const sock = connect({ hostname, port }, { secureTransport: "off", allowHalfOpen: false });
  const reader = sock.readable.getReader();
  const writer = sock.writable.getWriter();
  const d = new Duplex({
    read() {},
    write(chunk: Buffer, _enc, cb) {
      writer.write(new Uint8Array(chunk)).then(() => cb(), (e) => cb(e as Error));
    },
    final(cb) {
      writer.close().then(() => cb(), () => cb());
    },
    destroy(err, cb) {
      try { void reader.cancel().catch(() => {}); } catch { /* ignore */ }
      try { void sock.close().catch(() => {}); } catch { /* ignore */ }
      cb(err);
    }
  });
  (async () => {
    try {
      await sock.opened;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        d.push(Buffer.from(value));
      }
      d.push(null);
    } catch (e) {
      d.destroy(e as Error);
    }
  })();
  return d;
}

export type SshTarget = {
  host: string;
  port: number;
  username: string;
  password?: string;
  privateKey?: string;
  passphrase?: string;
  sock?: Duplex | ClientChannel;
  /** 已保存的主机指纹（sha256 hex）。为空表示首次连接，接受并通过 onFingerprint 回传。 */
  expectedFingerprint?: string | null;
  onFingerprint?: (sha256Hex: string) => void;
  /** 为 true 时不校验主机密钥（仅用于 OCI 官方 instance-console 端点）。 */
  skipHostCheck?: boolean;
};

export class HostKeyMismatch extends Error {
  constructor(public readonly got: string, public readonly expected: string) {
    super("主机指纹与已保存的不一致，已拒绝连接（可能遭遇中间人攻击，或服务器重装过）。");
  }
}

export function hexToSshFingerprint(hex: string): string {
  const bytes = new Uint8Array(hex.match(/../g)!.map((h) => parseInt(h, 16)));
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return "SHA256:" + btoa(s).replace(/=+$/, "");
}

export async function sshConnect(t: SshTarget, timeoutMs = 15000): Promise<Client> {
  const privateKey = t.privateKey ? await normalizePrivateKey(t.privateKey) : undefined;
  return new Promise((resolve, reject) => {
    const client = new Client();
    let mismatch: HostKeyMismatch | null = null;
    let settled = false;
    const done = (fn: () => void) => { if (!settled) { settled = true; fn(); } };
    client.once("ready", () => done(() => resolve(client)));
    client.once("error", (err: Error) => done(() => {
      try { client.end(); } catch { /* ignore */ }
      reject(mismatch || err);
    }));
    client.once("close", () => done(() => reject(mismatch || new Error("SSH 连接已关闭"))));
    client.on("keyboard-interactive", (_name, _instr, _lang, prompts, finish) => {
      finish(prompts.map(() => t.password || ""));
    });
    const cfg: ConnectConfig = {
      sock: (t.sock as Duplex | undefined) ?? socketDuplex(t.host, t.port),
      username: t.username,
      readyTimeout: timeoutMs,
      algorithms: SSH_ALGORITHMS,
      keepaliveInterval: 20000,
      keepaliveCountMax: 3,
      hostHash: "sha256",
      hostVerifier: (hash: string) => {
        if (t.skipHostCheck) return true;
        const got = String(hash).toLowerCase();
        if (!t.expectedFingerprint) { t.onFingerprint?.(got); return true; }
        if (t.expectedFingerprint.toLowerCase() === got) return true;
        mismatch = new HostKeyMismatch(got, t.expectedFingerprint);
        return false;
      }
    };
    if (privateKey) { cfg.privateKey = privateKey; if (t.passphrase) cfg.passphrase = t.passphrase; }
    if (t.password) { cfg.password = t.password; cfg.tryKeyboard = true; }
    try { client.connect(cfg); } catch (e) { done(() => reject(e)); }
  });
}

/** 通过已建立的 SSH 会话转发到目标 host:port，得到一条可继续承载 SSH/VNC 的流。 */
export function forwardOut(client: Client, host: string, port: number): Promise<ClientChannel> {
  return new Promise((resolve, reject) => {
    client.forwardOut("127.0.0.1", 0, host, port, (err, stream) => (err ? reject(err) : resolve(stream)));
  });
}

export function describeSshError(e: unknown): string {
  const m = e instanceof Error ? e.message : String(e);
  if (/All configured authentication methods failed/i.test(m)) return "认证失败：用户名、密码或密钥不正确";
  if (/Timed out while waiting for handshake/i.test(m)) return "SSH 握手超时：请确认主机、端口可从 Cloudflare 访问（安全列表/防火墙需放行）";
  if (/ECONNREFUSED|refused/i.test(m)) return "连接被拒绝：目标端口未开放";
  if (/Disallowed operation called within global scope/i.test(m)) return "运行时限制：请检查 Worker 部署是否包含 nodejs_compat";
  return m;
}
