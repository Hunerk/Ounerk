// 密钥工具：生成 SSH 密钥对，并把 PKCS#8 私钥转换为 ssh2 能解析的格式。
// ssh2 只支持 OpenSSH 格式与 PKCS#1（RSA PRIVATE KEY），不支持 WebCrypto 导出的 PKCS#8。

const b64e = (u: Uint8Array) => { let s = ""; for (const n of u) s += String.fromCharCode(n); return btoa(s); };
const b64d = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const te = new TextEncoder();

export function pemWrap(label: string, der: Uint8Array, cols = 64): string {
  const re = new RegExp("(.{" + cols + "})", "g");
  return "-----BEGIN " + label + "-----\n" + b64e(der).replace(re, "$1\n").replace(/\n$/, "") + "\n-----END " + label + "-----\n";
}
function concat(parts: Uint8Array[]): Uint8Array {
  const o = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0;
  for (const p of parts) { o.set(p, at); at += p.length; }
  return o;
}
const u32 = (n: number) => { const o = new Uint8Array(4); new DataView(o.buffer).setUint32(0, n); return o; };
export const sshString = (b: Uint8Array) => concat([u32(b.length), b]);
export function mpint(bytes: Uint8Array): Uint8Array {
  let i = 0; while (i < bytes.length - 1 && bytes[i] === 0) i++;
  let b = bytes.slice(i);
  if (b[0]! & 0x80) { const t = new Uint8Array(b.length + 1); t.set(b, 1); b = t; }
  return b;
}
function b64urlToBytes(s: string): Uint8Array {
  return b64d(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4));
}

type Tlv = { tag: number; start: number; end: number };
function tlv(buf: Uint8Array, off: number): Tlv {
  const tag = buf[off]!; let len = buf[off + 1]!; let p = off + 2;
  if (len & 0x80) { const n = len & 0x7f; len = 0; for (let i = 0; i < n; i++) len = (len << 8) | buf[p++]!; }
  return { tag, start: p, end: p + len };
}
const eq = (a: Uint8Array, b: number[]) => a.length === b.length && b.every((v, i) => a[i] === v);
const OID_RSA = [0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x01];
const OID_ED25519 = [0x2b, 0x65, 0x70];

function openSshEd25519(seed: Uint8Array, pub: Uint8Array, comment = "ounerk"): string {
  const keyType = sshString(te.encode("ssh-ed25519"));
  const pubBlob = concat([keyType, sshString(pub)]);
  const check = crypto.getRandomValues(new Uint8Array(4));
  let priv = concat([check, check, keyType, sshString(pub), sshString(concat([seed, pub])), sshString(te.encode(comment))]);
  const pad = (8 - (priv.length % 8)) % 8;
  priv = concat([priv, Uint8Array.from({ length: pad }, (_, i) => i + 1)]);
  const body = concat([te.encode("openssh-key-v1\0"), sshString(te.encode("none")), sshString(te.encode("none")), sshString(new Uint8Array(0)), u32(1), sshString(pubBlob), sshString(priv)]);
  return pemWrap("OPENSSH PRIVATE KEY", body, 70);
}

/** 返回 ssh2 可直接使用的私钥文本；已是 OpenSSH / PKCS#1 等格式时原样返回。 */
export async function normalizePrivateKey(pem: string): Promise<string> {
  const text = pem.trim().replace(/\r\n/g, "\n");
  const m = text.match(/-----BEGIN PRIVATE KEY-----([\s\S]+?)-----END PRIVATE KEY-----/);
  if (!m) return text;
  const der = b64d(m[1]!.replace(/\s+/g, ""));
  const seq = tlv(der, 0), ver = tlv(der, seq.start), alg = tlv(der, ver.end), oidT = tlv(der, alg.start), oct = tlv(der, alg.end);
  const oid = der.slice(oidT.start, oidT.end), inner = der.slice(oct.start, oct.end);
  if (eq(oid, OID_RSA)) return pemWrap("RSA PRIVATE KEY", inner);
  if (eq(oid, OID_ED25519)) {
    const o2 = tlv(inner, 0), seed = inner.slice(o2.start, o2.end);
    const key = await crypto.subtle.importKey("pkcs8", der, { name: "Ed25519" }, true, ["sign"]);
    const jwk = await crypto.subtle.exportKey("jwk", key) as JsonWebKey;
    return openSshEd25519(seed, b64urlToBytes(jwk.x!));
  }
  throw new Error("暂不支持该 PKCS#8 私钥类型（仅支持 RSA / Ed25519），请转换为 OpenSSH 或 PEM(RSA) 格式");
}

export async function generateRsaKeypair(): Promise<{ privatePem: string; publicOpenSsh: string }> {
  const kp = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]) as CryptoKeyPair;
  const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", kp.privateKey));
  const jwk = await crypto.subtle.exportKey("jwk", kp.publicKey) as JsonWebKey;
  const blob = concat([sshString(te.encode("ssh-rsa")), sshString(mpint(b64urlToBytes(jwk.e!))), sshString(mpint(b64urlToBytes(jwk.n!)))]);
  const pem = await normalizePrivateKey(pemWrap("PRIVATE KEY", pkcs8));
  return { privatePem: pem, publicOpenSsh: "ssh-rsa " + b64e(blob) };
}

export async function generateEd25519Keypair(): Promise<{ privatePem: string; publicOpenSsh: string }> {
  const kp = await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]) as CryptoKeyPair;
  const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", kp.privateKey));
  const raw = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  const pem = await normalizePrivateKey(pemWrap("PRIVATE KEY", pkcs8));
  return { privatePem: pem, publicOpenSsh: "ssh-ed25519 " + b64e(concat([sshString(te.encode("ssh-ed25519")), sshString(raw)])) };
}
