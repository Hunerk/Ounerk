import { monthOutboundBytes } from "./analytics";
import { detectAndStore } from "./subscription";
import { buildLaunchBody, sealLaunchPayload } from "./launch";
import { parseProxyUrl, probeProxy, proxyFetch } from "./proxy";
export type FeatureEnv = {
  DB: D1Database;
  KEY_ENCRYPTION_SECRET: string;
  KEY_ENCRYPTION_SECRET_PREVIOUS?: string;
};

export type AccountConfig = {
  id: string; name: string; tenancyOCID: string; userOCID: string;
  fingerprint: string; region: string; compartmentOCID: string; privateKey: string;
  /** 出站代理（代理配置菜单选出：绑定代理或全局共享）；为空直连。 */
  proxyUrl?: string;
  /** 强制代理：代理失败拒绝请求、绝不直连（oci-start forceProxy）。 */
  proxyForce?: boolean;
  clientProfileIdx?: number;
  /** 非强制代理失败回退直连时回写可用状态。 */
  onProxyFail?: () => Promise<void>;
};

const te = new TextEncoder();
const td = new TextDecoder();
export const fjson = (v: unknown, status = 200) => new Response(JSON.stringify(v), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
export const b64e = (v: Uint8Array) => {
  let s = ""; for (const n of v) s += String.fromCharCode(n); return btoa(s);
};
export const b64d = (v: string) => Uint8Array.from(atob(v), c => c.charCodeAt(0));
export const hexid = (n = 16) => {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, x => x.toString(16).padStart(2, "0")).join("");
};
export const nowSec = () => Math.floor(Date.now() / 1000);
const fkeyCache = new Map<string, Promise<CryptoKey>>();
function fkey(env: FeatureEnv, secret = env.KEY_ENCRYPTION_SECRET) {
  let k = fkeyCache.get(secret);
  if (!k) {
    k = (async () => {
      const master = await crypto.subtle.importKey("raw", te.encode(secret), "HKDF", false, ["deriveKey"]);
      return crypto.subtle.deriveKey({
        name: "HKDF", hash: "SHA-256", salt: te.encode("Ounerk-v1"), info: te.encode("OCI-feature-store")
      }, master, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    })();
    if (fkeyCache.size > 4) fkeyCache.clear();
    fkeyCache.set(secret, k);
  }
  return k;
}
const signKeyCache = new Map<string, Promise<CryptoKey>>();
function signKey(privateKey: string) {
  let k = signKeyCache.get(privateKey);
  if (!k) {
    k = crypto.subtle.importKey("pkcs8", pkcs8(privateKey) as unknown as BufferSource,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
    if (signKeyCache.size > 32) signKeyCache.clear();
    signKeyCache.set(privateKey, k);
  }
  return k;
}
export async function seal(env: FeatureEnv, value: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await fkey(env), te.encode(value));
  return { ciphertext: b64e(new Uint8Array(data)), iv: b64e(iv) };
}
export async function unseal(env: FeatureEnv, ciphertext: string, iv: string, onPreviousKey?: (value: string) => Promise<void>) {
  let data: ArrayBuffer;
  try {
    data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, await fkey(env), b64d(ciphertext));
  } catch {
    const previous = env.KEY_ENCRYPTION_SECRET_PREVIOUS;
    if (!previous || previous === env.KEY_ENCRYPTION_SECRET) throw new Error("敏感配置解密失败：当前密钥和备用旧密钥均无法解密。");
    try {
      data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, await fkey(env, previous), b64d(ciphertext));
    } catch {
      throw new Error("敏感配置解密失败：当前密钥和备用旧密钥均无法解密。");
    }
    const value = td.decode(data);
    if (onPreviousKey) {
      const encrypted = await seal(env, value);
      await onPreviousKey(JSON.stringify(encrypted));
    }
    return value;
  }
  return td.decode(data);
}
function derLen(n: number): number[] {
  if (n < 128) return [n];
  const a: number[] = []; while (n > 0) { a.unshift(n & 255); n >>= 8; }
  return [128 | a.length, ...a];
}
function der(tag: number, body: Uint8Array) {
  const h = Uint8Array.from([tag, ...derLen(body.length)]);
  const o = new Uint8Array(h.length + body.length); o.set(h); o.set(body, h.length); return o;
}
function cat(parts: Uint8Array[]) {
  const o = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o;
}
function pkcs8(input: string) {
  const pem = input.replace(/^\uFEFF/, "").replace(/\r/g, "").trim();
  if (/BEGIN ENCRYPTED PRIVATE KEY|Proc-Type:\s*4,ENCRYPTED/i.test(pem))
    throw new Error("检测到加密私钥。请先在本地解密，再导入未加密 PEM 私钥。");
  const match = pem.match(/-----BEGIN ([A-Z0-9 ]*PRIVATE KEY)-----([\s\S]*?)-----END ([A-Z0-9 ]*PRIVATE KEY)-----/);
  if (!match) throw new Error("未找到有效 PEM 私钥块。支持 RSA PRIVATE KEY（PKCS#1）和 PRIVATE KEY（PKCS#8）。");
  if (match[1] !== match[3]) throw new Error("PEM 起止标记不匹配。");
  const label = match[1]!;
  const body = match[2]!.replace(/\s/g, "");
  if (label !== "RSA PRIVATE KEY" && label !== "PRIVATE KEY")
    throw new Error("不支持 " + label + " 格式；请使用 RSA PKCS#1 或 PKCS#8 PEM 私钥。");
  if (!body || !/^[A-Za-z0-9+/]+={0,2}$/.test(body) || body.length % 4 === 1)
    throw new Error("PEM 内容不是有效的 Base64 编码。");
  let raw: Uint8Array;
  try { raw = b64d(body); } catch { throw new Error("PEM Base64 解码失败，请检查私钥文件是否完整。"); }
  if (raw.length < 64) throw new Error("私钥内容不完整或不是有效 RSA 私钥。");
  if (label === "RSA PRIVATE KEY") {
    const oid = Uint8Array.from([6,9,42,134,72,134,247,13,1,1,1,5,0]);
    return der(48, cat([Uint8Array.from([2,1,0]), der(48, oid), der(4, raw)]));
  }
  return raw;
}


/** 解密 PKCS#8 加密私钥（PBES2 + PBKDF2 + AES-CBC），返回未加密 PEM；口令错误抛错。 */
export async function decryptEncryptedPkcs8(pem: string, passphrase: string): Promise<string> {
  const m = pem.match(/-----BEGIN ENCRYPTED PRIVATE KEY-----([\s\S]*?)-----END ENCRYPTED PRIVATE KEY-----/);
  if (!m) throw new Error("不是 PKCS#8 加密私钥（ENCRYPTED PRIVATE KEY）。");
  if (!passphrase) throw new Error("检测到加密私钥，请填写私钥口令。");
  const derBytes = b64d(m[1]!.replace(/\s/g, ""));
  // 极简 ASN.1 TLV 读取
  const read = (buf: Uint8Array, off: number) => {
    const tag = buf[off]!; let len = buf[off + 1]!, hdr = 2;
    if (len & 0x80) { const n = len & 0x7f; len = 0; for (let i = 0; i < n; i++) len = (len << 8) | buf[off + 2 + i]!; hdr = 2 + n; }
    return { tag, start: off + hdr, end: off + hdr + len, next: off + hdr + len };
  };
  const oidStr = (buf: Uint8Array, a: number, b: number) => {
    const parts = [Math.floor(buf[a]! / 40), buf[a]! % 40]; let v = 0;
    for (let i = a + 1; i < b; i++) { v = (v << 7) | (buf[i]! & 0x7f); if (!(buf[i]! & 0x80)) { parts.push(v); v = 0; } }
    return parts.join(".");
  };
  const intVal = (buf: Uint8Array, a: number, b: number) => { let v = 0; for (let i = a; i < b; i++) v = v * 256 + buf[i]!; return v; };
  try {
    const top = read(derBytes, 0);
    const alg = read(derBytes, top.start);
    const data = read(derBytes, alg.next);
    const pbes2 = read(derBytes, alg.start);
    if (oidStr(derBytes, pbes2.start, pbes2.end) !== "1.2.840.113549.1.5.13") throw new Error("不支持的私钥加密算法（仅 PBES2）。");
    const params = read(derBytes, pbes2.next);
    const kdf = read(derBytes, params.start);
    const kdfOid = read(derBytes, kdf.start);
    if (oidStr(derBytes, kdfOid.start, kdfOid.end) !== "1.2.840.113549.1.5.12") throw new Error("不支持的私钥派生算法（仅 PBKDF2）。");
    const kdfParams = read(derBytes, kdfOid.next);
    const salt = read(derBytes, kdfParams.start);
    const iter = read(derBytes, salt.next);
    const iterations = intVal(derBytes, iter.start, iter.end);
    let hash = "SHA-1"; let keyLen = 0;
    let cur = iter.next;
    while (cur < kdfParams.end) {
      const el = read(derBytes, cur);
      if (el.tag === 0x02) keyLen = intVal(derBytes, el.start, el.end);
      if (el.tag === 0x30) { const o = read(derBytes, el.start); const id = oidStr(derBytes, o.start, o.end);
        hash = ({ "1.3.14.3.2.26": "SHA-1", "2.16.840.1.101.3.4.2.1": "SHA-256", "2.16.840.1.101.3.4.2.2": "SHA-384", "2.16.840.1.101.3.4.2.3": "SHA-512", "1.2.840.113549.2.7": "SHA-1", "1.2.840.113549.2.9": "SHA-256", "1.2.840.113549.2.10": "SHA-384", "1.2.840.113549.2.11": "SHA-512" } as any)[id] || ""; if (!hash) throw new Error("不支持的 PBKDF2 哈希。"); }
      cur = el.next;
    }
    const enc = read(derBytes, kdf.next);
    const encOid = read(derBytes, enc.start);
    const encId = oidStr(derBytes, encOid.start, encOid.end);
    const bits = ({ "2.16.840.1.101.3.4.1.2": 128, "2.16.840.1.101.3.4.1.22": 192, "2.16.840.1.101.3.4.1.42": 256 } as any)[encId];
    if (!bits) throw new Error("不支持的私钥加密方式（仅 AES-CBC）。");
    const iv = read(derBytes, encOid.next);
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: derBytes.slice(salt.start, salt.end) as BufferSource, iterations, hash },
      base, { name: "AES-CBC", length: keyLen ? keyLen * 8 : bits }, false, ["decrypt"]);
    const plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-CBC", iv: derBytes.slice(iv.start, iv.end) as BufferSource }, key, derBytes.slice(data.start, data.end) as BufferSource));
    let b64 = ""; for (const byte of plain) b64 += String.fromCharCode(byte);
    const body = btoa(b64).replace(/(.{64})/g, "$1\n");
    return "-----BEGIN PRIVATE KEY-----\n" + body + "\n-----END PRIVATE KEY-----";
  } catch (e) {
    if (e instanceof Error && /不支持|请填写|不是/.test(e.message)) throw e;
    throw new Error("私钥口令不正确或加密私钥已损坏。");
  }
}

/**
 * 每账号固定一个「客户端画像」：不同账号用不同 OCI SDK 的 User-Agent，
 * 避免多账号请求头完全一致、一看就是同一工具批量发的。同一账号保持不变（真人也固定用一个客户端）。
 * opc-request-id 每请求随机 UUID，官方 SDK/CLI 本来就带。
 */
const CLIENT_PROFILES = [
  "Oracle-PythonSDK/2.148.0 (python 3.12.4; Linux x86_64)",
  "Oracle-JavaSDK/3.56.1 (Java/17.0.12; Linux amd64)",
  "Oracle-GoSDK/65.83.0 (go1.23.4; linux/amd64)",
  "Oracle-TypeScriptSDK/2.97.1 (Node.js/20.18.0; linux x64)",
  "Oracle-DotNetSDK/85.0.0 (.NET 8.0.11; Linux x64)",
  "oci-cli/3.48.0 (Python 3.12.4; Linux x86_64)",
  "Oracle-PythonSDK/2.135.0 (python 3.11.9; Windows 11 AMD64)",
  "Oracle-JavaSDK/3.44.0 (Java/21.0.4; Mac OS X aarch64)"
];
function clientHeaders(c: AccountConfig): Record<string, string> {
  let hash = 0;
  const seed = c.tenancyOCID + "/" + c.userOCID;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return {
    "user-agent": CLIENT_PROFILES[(c.clientProfileIdx ?? hash) % CLIENT_PROFILES.length]!,
    accept: "application/json",
    "opc-request-id": crypto.randomUUID()
  };
}
export async function signedRequest(c: AccountConfig, method: string, path: string, body?: string, service = "iaas", hostOverride?: string, timeoutMs?: number) {
  const deadline = timeoutMs ? Date.now() + timeoutMs : 0;
  const host = hostOverride || service + "." + c.region + (service === "identity" || service === "usageapi" || service === "email" || service === "limits" ? ".oci.oraclecloud.com" : ".oraclecloud.com");
  const date = new Date().toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers: Record<string, string> = { date };
  if (body !== undefined) {
    const bytes = te.encode(body);
    const digest = b64e(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    headers["content-type"] = "application/json";
    headers["x-content-sha256"] = digest;
    lines.push("content-type: application/json", "content-length: " + bytes.length, "x-content-sha256: " + digest);
  }
  const key = await signKey(c.privateKey);
  const signature = b64e(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, te.encode(lines.join("\n")))));
  const signed = body !== undefined ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint +
    '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + signature + '"';
  Object.assign(headers, clientHeaders(c));
  if (c.proxyUrl) {
    try {
      const remain = deadline ? Math.max(1, deadline - Date.now()) : 60000;
      const r = await proxyFetch(c.proxyUrl, host, path, method, headers, body !== undefined ? te.encode(body) : undefined, remain);
      return { response: r, text: r.text };
    } catch (e) {
      if (c.proxyForce) throw new Error("强制代理模式下拒绝请求：" + errText(e));
      await c.onProxyFail?.().catch(() => {});
      // 非强制：代理不可达回退直连（oci-start 允许直连回退）
    }
  }
  const remainMs = deadline ? deadline - Date.now() : 0;
  if (deadline && remainMs <= 0) throw new Error("请求超时");
  const response = await fetch("https://" + host + path, { method, headers, body, ...(deadline ? { signal: AbortSignal.timeout(remainMs) } : {}) });
  const text = await response.text();
  return { response, text };
}
export async function signedBinaryRequest(c: AccountConfig, method: string, path: string, body?: Uint8Array, service = "objectstorage", contentType = "application/octet-stream") {
  const host = service + "." + c.region + (service === "identity" || service === "usageapi" || service === "email" || service === "limits" ? ".oci.oraclecloud.com" : ".oraclecloud.com");
  const date = new Date().toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers: Record<string, string> = { date };
  if (body !== undefined) {
    const digest = b64e(new Uint8Array(await crypto.subtle.digest("SHA-256", body as unknown as BufferSource)));
    headers["content-type"] = contentType;
    headers["content-length"] = String(body.length);
    headers["x-content-sha256"] = digest;
    lines.push("content-type: " + contentType, "content-length: " + body.length, "x-content-sha256: " + digest);
  }
  const key = await crypto.subtle.importKey("pkcs8", pkcs8(c.privateKey) as unknown as BufferSource,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const signature = b64e(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, te.encode(lines.join("\n")))));
  const signed = body !== undefined ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint +
    '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + signature + '"';
  Object.assign(headers, clientHeaders(c));
  if (c.proxyUrl) {
    try {
      const r = await proxyFetch(c.proxyUrl, host, path, method, headers, body);
      return { response: r, bytes: r.bytes };
    } catch (e) {
      if (c.proxyForce) throw new Error("强制代理模式下拒绝请求：" + errText(e));
      await c.onProxyFail?.().catch(() => {});
    }
  }
  const response = await fetch("https://" + host + path, { method, headers, body: body as unknown as BodyInit });
  const bytes = new Uint8Array(await response.arrayBuffer());
  return { response, bytes };
}
/* ------------------------------------------------------------ 代理配置（参照 oci-start） */
type ProxyRow = { id: string; name: string | null; type: string; host: string; port: number; username: string | null; password_enc: string | null; available_status: number; force_proxy: number; created_at: number; updated_at: number };
async function proxyPassword(env: FeatureEnv, row: ProxyRow): Promise<string> {
  if (!row.password_enc) return "";
  try { const x = JSON.parse(row.password_enc); return await unseal(env, x.ciphertext, x.iv); } catch { return ""; }
}
async function proxyUrlOf(env: FeatureEnv, row: ProxyRow): Promise<string> {
  const pw = await proxyPassword(env, row);
  const auth = row.username ? encodeURIComponent(row.username) + (pw ? ":" + encodeURIComponent(pw) : "") + "@" : "";
  const host = row.host.includes(":") && !row.host.startsWith("[") ? "[" + row.host + "]" : row.host;
  return row.type.toLowerCase() + "://" + auth + host + ":" + row.port;
}
/** 旧版每账号 proxy_url 一次性迁移为代理记录+绑定（2026-12-23 改独立菜单）。 */
let legacyProxyMigrated = false;
async function migrateLegacyProxies(env: FeatureEnv) {
  if (legacyProxyMigrated) return;
  legacyProxyMigrated = true;
  const rows = (await env.DB.prepare("SELECT id,name,proxy_url FROM oci_accounts WHERE proxy_url IS NOT NULL AND proxy_url<>''").all<any>()).results || [];
  for (const r of rows) {
    try {
      let raw = String(r.proxy_url);
      try { const x = JSON.parse(raw); if (x.ciphertext) raw = await unseal(env, x.ciphertext, x.iv); } catch { /* 明文 */ }
      const u = parseProxyUrl(raw);
      const pid = hexid(), now = nowSec();
      const pwEnc = u.password ? JSON.stringify(await seal(env, decodeURIComponent(u.password))) : null;
      await env.DB.prepare("INSERT INTO proxy_records(id,name,type,host,port,username,password_enc,available_status,force_proxy,created_at,updated_at) VALUES(?,?,?,?,?,?,?,1,0,?,?)")
        .bind(pid, (r.name || "账号") + " 代理", u.protocol.replace(":", "").toUpperCase(), u.hostname, Number(u.port) || (u.protocol.startsWith("socks") ? 1080 : 80), u.username ? decodeURIComponent(u.username) : null, pwEnc, now, now).run();
      await env.DB.prepare("INSERT INTO proxy_bindings(account_id,proxy_id) VALUES(?,?) ON CONFLICT(account_id) DO UPDATE SET proxy_id=excluded.proxy_id").bind(r.id, pid).run();
      await env.DB.prepare("UPDATE oci_accounts SET proxy_url=NULL WHERE id=?").bind(r.id).run();
    } catch { /* 单条迁移失败保留原值，下次冷启动再试 */ legacyProxyMigrated = false; }
  }
}
/**
 * 代理选用（oci-start TenantProxyBinder）：绑定代理优先（强制或可用才用，
 * 非强制不可用则落全局池）；全局池强制代理优先，其次随机可用全局代理；都没有直连。
 */
async function selectProxy(env: FeatureEnv, accountId: string): Promise<{ url: string; force: boolean; id: string } | null> {
  await migrateLegacyProxies(env);
  const bound = await env.DB.prepare("SELECT p.* FROM proxy_bindings b JOIN proxy_records p ON p.id=b.proxy_id WHERE b.account_id=?").bind(accountId).first<ProxyRow>();
  const usable = (r: ProxyRow | null) => !!r && (r.force_proxy === 1 || r.available_status === 1);
  let row: ProxyRow | null = usable(bound) ? bound : null;
  if (!row) {
    row = await env.DB.prepare("SELECT p.* FROM proxy_records p WHERE p.force_proxy=1 AND NOT EXISTS (SELECT 1 FROM proxy_bindings b WHERE b.proxy_id=p.id) LIMIT 1").first<ProxyRow>()
      || await env.DB.prepare("SELECT p.* FROM proxy_records p WHERE p.available_status=1 AND NOT EXISTS (SELECT 1 FROM proxy_bindings b WHERE b.proxy_id=p.id) ORDER BY RANDOM() LIMIT 1").first<ProxyRow>();
  }
  if (!row) return null;
  return { url: await proxyUrlOf(env, row), force: row.force_proxy === 1, id: row.id };
}
async function proxyRows(env: FeatureEnv) {
  await migrateLegacyProxies(env);
  const rows = (await env.DB.prepare("SELECT * FROM proxy_records ORDER BY created_at").all<ProxyRow>()).results || [];
  const binds = (await env.DB.prepare("SELECT b.proxy_id,b.account_id,a.name AS account_name FROM proxy_bindings b LEFT JOIN oci_accounts a ON a.id=b.account_id").all<any>()).results || [];
  return rows.map((r) => ({
    id: r.id, name: r.name, type: r.type, host: r.host, port: r.port, username: r.username,
    hasPassword: !!r.password_enc, availableStatus: r.available_status, forceProxy: r.force_proxy,
    accountIds: binds.filter((b: any) => b.proxy_id === r.id).map((b: any) => b.account_id),
    accountNames: binds.filter((b: any) => b.proxy_id === r.id).map((b: any) => b.account_name || b.account_id),
    createdAt: r.created_at, updatedAt: r.updated_at
  }));
}
/** 前 8 个账号固定分配互不相同的客户端画像（最小未用序号），之后按哈希复用；分配后不变。 */
async function assignClientProfile(env: FeatureEnv, accountId: string): Promise<number> {
  try {
    const cur = await env.DB.prepare("SELECT profile_idx FROM client_profiles WHERE account_id=?").bind(accountId).first<any>();
    if (cur) return Number(cur.profile_idx);
    // 只统计现存账号占用的序号；单条 INSERT...SELECT 原子选最小未用序号，防并发撞号；满 8 个按哈希复用。
    await env.DB.prepare("DELETE FROM client_profiles WHERE account_id NOT IN (SELECT id FROM oci_accounts)").run();
    let h = 0; for (let i = 0; i < accountId.length; i++) h = (h * 31 + accountId.charCodeAt(i)) >>> 0;
    const idx = h % CLIENT_PROFILES.length;
    const nums = CLIENT_PROFILES.map((_, i) => `SELECT ${i} AS n`).join(" UNION ALL ");
    await env.DB.prepare(
      `INSERT INTO client_profiles(account_id,profile_idx)
       SELECT ?, COALESCE((SELECT MIN(n) FROM (${nums}) WHERE n NOT IN (SELECT cp.profile_idx FROM client_profiles cp JOIN oci_accounts a ON a.id=cp.account_id)), ?)
       WHERE NOT EXISTS (SELECT 1 FROM client_profiles WHERE account_id=?)`
    ).bind(accountId, idx, accountId).run();
    const again = await env.DB.prepare("SELECT profile_idx FROM client_profiles WHERE account_id=?").bind(accountId).first<any>();
    return again ? Number(again.profile_idx) : idx;
  } catch { return 0; }
}

/** 单账号测活：签名 GET 列实例，成功标有效、失败标失效并记原因。单测与一键测活共用。 */
async function testAccount(env: FeatureEnv, id: string, c: AccountConfig): Promise<{ ok: boolean; error?: string }> {
  const checkedAt = nowSec();
  try {
    const x = await signedRequest(c, "GET", "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=1", undefined, "iaas", undefined, 10000);
    if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 500));
  } catch (e) {
    const raw = errText(e);
    const message = /timeout|timed out|aborted/i.test(raw) ? "测活超时（10 秒）" : raw;
    await env.DB.prepare("UPDATE oci_accounts SET status='invalid',last_error=?,last_checked_at=?,updated_at=? WHERE id=?").bind(message.slice(0, 500), checkedAt, checkedAt, id).run();
    return { ok: false, error: message };
  }
  await env.DB.prepare("UPDATE oci_accounts SET status='valid',last_error=NULL,last_checked_at=?,updated_at=? WHERE id=?").bind(checkedAt, checkedAt, id).run();
  return { ok: true };
}
export async function readAccount(env: FeatureEnv, id: string): Promise<AccountConfig | null> {
  const r = await env.DB.prepare("SELECT * FROM oci_accounts WHERE id=?").bind(id).first<any>();
  if (!r) return null;
  const [sel, clientProfileIdx, privateKey] = await Promise.all([
    selectProxy(env, r.id).catch(() => null),
    assignClientProfile(env, r.id),
    unseal(env, r.private_key_ciphertext, r.private_key_iv, async (encoded) => {
      const x = JSON.parse(encoded) as { ciphertext: string; iv: string };
      await env.DB.prepare("UPDATE oci_accounts SET private_key_ciphertext=?,private_key_iv=?,updated_at=? WHERE id=?")
        .bind(x.ciphertext, x.iv, nowSec(), r.id).run();
    })
  ]);
  return {
    id: r.id, name: r.name, tenancyOCID: r.tenancy_ocid, userOCID: r.user_ocid,
    fingerprint: r.fingerprint, region: r.region, compartmentOCID: r.compartment_ocid,
    clientProfileIdx,
    ...(sel ? { proxyUrl: sel.url, proxyForce: sel.force, onProxyFail: async () => { await env.DB.prepare("UPDATE proxy_records SET available_status=0,updated_at=? WHERE id=?").bind(nowSec(), sel.id).run(); } } : {}),
    privateKey
  };
}
/**
 * IAM 写操作必须走租户主区域端点（用户/组/区间等是全局资源，主副本在主区域；
 * 非主区域写会被 OCI 拒绝）。读操作任意已订阅区域可读；可用域列表是区域资源，必须保持账号 region。
 */
export async function identityWriteAccount(env: FeatureEnv, c: AccountConfig): Promise<AccountConfig> {
  const m = await env.DB.prepare("SELECT home_region FROM oci_account_meta WHERE account_id=?").bind(c.id).first<{ home_region: string | null }>().catch(() => null);
  if (m?.home_region && m.home_region !== c.region) return { ...c, region: m.home_region };
  if (m?.home_region) return c;
  try {
    const subs = await listAll(c, "/20160918/tenancies/" + encodeURIComponent(c.tenancyOCID) + "/regionSubscriptions", "identity");
    const home = subs.find((r: any) => r.isHomeRegion)?.regionName;
    if (home && home !== c.region) return { ...c, region: home };
  } catch { /* 查不到主区域时回退账号 region，保持原行为 */ }
  return c;
}
async function legacyConfigKey(env: FeatureEnv) {
  const master = await crypto.subtle.importKey("raw", te.encode(env.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: te.encode("Ounerk-v1"), info: te.encode("OCI-private-config") }, master, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
}
async function migrateLegacyAccount(env: FeatureEnv) {
  const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM oci_accounts").first<any>();
  if (Number(count?.n || 0) > 0) return;
  const old = await env.DB.prepare("SELECT ciphertext,iv FROM app_config WHERE id=1").first<any>();
  if (!old) return;
  let plain: ArrayBuffer;
  try {
    plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(old.iv) }, await legacyConfigKey(env), b64d(old.ciphertext));
  } catch {
    if (!env.KEY_ENCRYPTION_SECRET_PREVIOUS || env.KEY_ENCRYPTION_SECRET_PREVIOUS === env.KEY_ENCRYPTION_SECRET) throw new Error("旧版 OCI 配置解密失败：当前密钥和备用旧密钥均无法解密。");
    try {
      const master = await crypto.subtle.importKey("raw", te.encode(env.KEY_ENCRYPTION_SECRET_PREVIOUS), "HKDF", false, ["deriveKey"]);
      const previousKey = await crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: te.encode("Ounerk-v1"), info: te.encode("OCI-private-config") }, master, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(old.iv) }, previousKey, b64d(old.ciphertext));
    } catch { throw new Error("旧版 OCI 配置解密失败：当前密钥和备用旧密钥均无法解密。"); }
  }
  const c = JSON.parse(td.decode(plain));
  const encrypted = await seal(env, c.privateKey);
  const id = hexid(), now = nowSec();
  await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, "默认 OCI 账号", c.tenancyOCID, c.userOCID, c.fingerprint, c.region, c.compartmentOCID, encrypted.ciphertext, encrypted.iv, "unknown", now, now).run();
}
async function accountRows(env: FeatureEnv) {
  const r = await env.DB.prepare("SELECT a.id,a.name,a.tenancy_ocid,a.user_ocid,a.fingerprint,a.region,a.compartment_ocid,(SELECT pb.proxy_id FROM proxy_bindings pb WHERE pb.account_id=a.id) AS proxy_id,(SELECT pr.name FROM proxy_bindings pb JOIN proxy_records pr ON pr.id=pb.proxy_id WHERE pb.account_id=a.id) AS proxy_name,a.plan_type,a.status,a.last_error,a.last_checked_at,a.created_at,a.updated_at,m.account_type,m.plan_raw,m.time_start AS plan_time_start,m.upgrade_state,m.home_region,m.subscription_plan_number,m.email_address,m.registration_address,m.checked_at AS plan_checked_at FROM oci_accounts a LEFT JOIN oci_account_meta m ON m.account_id=a.id ORDER BY (a.sort_order IS NULL), a.sort_order ASC, a.created_at ASC").all();
  return r.results || [];
}
export async function listAll(c: AccountConfig, path: string, service = "iaas") {
  let next = "";
  const out: any[] = [];
  for (let i = 0; i < 20; i++) {
    const sep = path.includes("?") ? "&" : "?";
    const x = await signedRequest(c, "GET", path + (next ? sep + "page=" + encodeURIComponent(next) : ""), undefined, service);
    if (!x.response.ok) throw new Error("OCI " + x.response.status + " [" + service + "." + c.region + " " + path + "]: " + x.text.slice(0, 700));
    const page = JSON.parse(x.text);
    out.push(...(Array.isArray(page) ? page : []));
    const h = x.response.headers.get("opc-next-page");
    if (!h) break;
    next = h;
    if (i === 19) throw new Error("OCI 列表超过 20 页仍有下一页，已停止以避免静默截断：" + path);
  }
  return out;
}
/* ------------------------------------------------------------ 开机：可用域选择与轮询 */
/** 全部可用域的特殊值：前端下拉与任务 payload 共用。 */
export const ALL_AVAILABILITY_DOMAINS = "__ALL__";
/** 显示用短名：去掉租户前缀（如 dCsL:US-SANJOSE-1-AD-1 → US-SANJOSE-1-AD-1）。 */
export const adShortName = (name: string) => String(name || "").split(":").pop() || String(name || "");
// 开机辅助查询缓存：可用域列表与子网所属可用域几乎不变，持久化到 D1（Workers isolate 经常冷启动，
// 纯内存缓存命中率低），命中后每轮抢机只发开机请求本身，不再附带查询调用，降低触发 429 的概率。
async function launchCacheGet(env: FeatureEnv, key: string): Promise<string | null> {
  try {
    const r = await env.DB.prepare("SELECT value,expires_at FROM launch_cache WHERE key=?").bind(key).first<any>();
    return r && Number(r.expires_at) > nowSec() ? String(r.value) : null;
  } catch { return null; }
}
async function launchCacheSet(env: FeatureEnv, key: string, value: string, ttlSec: number) {
  try {
    await env.DB.prepare("INSERT INTO launch_cache(key,value,expires_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,expires_at=excluded.expires_at")
      .bind(key, value, nowSec() + ttlSec).run();
  } catch { /* 缓存写失败不影响开机主流程 */ }
}
export async function listOrderedAds(env: FeatureEnv, c: AccountConfig): Promise<string[]> {
  const key = "ads:" + c.tenancyOCID + "|" + (c.region || "");
  const cached = await launchCacheGet(env, key);
  if (cached) { try { const v = JSON.parse(cached); if (Array.isArray(v) && v.length) return v; } catch { /* 坏缓存则重新拉取 */ } }
  const ads = await listAll(c, "/20160918/availabilityDomains?compartmentId=" + encodeURIComponent(c.tenancyOCID), "identity");
  const ordered = ads
    .filter((ad: any) => typeof ad.name === "string" && ad.name)
    .map((ad: any) => ad.name as string)
    .sort((a: string, b: string) => {
      const ai = Number((a.match(/-AD-(\d+)$/i) || [])[1] || 999);
      const bi = Number((b.match(/-AD-(\d+)$/i) || [])[1] || 999);
      return ai - bi || a.localeCompare(b);
    });
  if (ordered.length) await launchCacheSet(env, key, JSON.stringify(ordered), 24 * 3600);
  return ordered;
}
/** 按 payload 的可用域选择解析要尝试的 AD 列表：指定单个 AD 时只试该 AD；__ALL__ 或未指定（旧任务）时轮询全部。 */
export async function resolveLaunchAds(env: FeatureEnv, c: AccountConfig, requested?: string, subnetId?: string): Promise<string[]> {
  const all = await listOrderedAds(env, c);
  if (!all.length) throw new Error("OCI 未返回可用域列表，无法安全执行开机");
  const want = String(requested || "").trim();
  let ads: string[];
  if (!want || want === ALL_AVAILABILITY_DOMAINS) ads = all;
  else if (all.includes(want)) ads = [want];
  else throw new Error("可用域 " + adShortName(want) + " 不在当前区域的可用域列表中 [InvalidParameter]");
  // AD 专属子网只能在所属 AD 建实例：轮询时把尝试范围收窄到该 AD，避免拿它试其他 AD 得到非容量错误而误判失败。
  if (subnetId) {
    try {
      let subnetAd: string | null | undefined;
      const cachedAd = await launchCacheGet(env, "subnet-ad:" + subnetId);
      if (cachedAd !== null) subnetAd = cachedAd || null;
      else {
        const x = await signedRequest(c, "GET", "/20160918/subnets/" + encodeURIComponent(subnetId));
        if (x.response.ok) {
          const adVal: string | null = JSON.parse(x.text)?.availabilityDomain || null;
          subnetAd = adVal;
          await launchCacheSet(env, "subnet-ad:" + subnetId, adVal || "", 30 * 24 * 3600);
        }
      }
      if (subnetAd) {
        if (!ads.includes(subnetAd)) throw new Error("所选子网属于可用域 " + adShortName(subnetAd) + "，与所选可用域不一致 [InvalidParameter]");
        ads = [subnetAd];
      }
    } catch (e) { if (e instanceof Error && e.message.includes("所选子网属于可用域")) throw e; /* 子网查询失败时按原 AD 列表继续 */ }
  }
  return ads;
}
export function ociErrorDetail(x: { response: { status: number }; text: string }): string {
  let detail = x.text;
  try {
    const parsed = JSON.parse(x.text);
    detail = parsed.message ? parsed.message + " [" + (parsed.code || "OCI") + "]" : x.text;
  } catch { /* keep raw OCI response */ }
  return "OCI " + x.response.status + ": " + detail.slice(0, 500);
}
export const isCapacityError = (message: string) => /capacity|outofhost|insufficientcapacity|out of host/i.test(message);
export const FAULT_DOMAINS = ["FAULT-DOMAIN-1", "FAULT-DOMAIN-2", "FAULT-DOMAIN-3"];
export const fdShortName = (fd: string) => "故障域" + (fd.match(/(\d+)$/)?.[1] || fd);
/** Fisher-Yates 洗牌（crypto 随机）：让每轮抢机的可用域/故障域尝试顺序都不同，避免请求参数每轮一模一样。 */
export function shuffled<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  const rnd = new Uint32Array(a.length);
  crypto.getRandomValues(rnd);
  for (let i = a.length - 1; i > 0; i--) {
    const j = (rnd[i] ?? 0) % (i + 1);
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}
/** crypto 随机整数 [0, maxExclusive)。 */
export function randInt(maxExclusive: number): number {
  const r = new Uint32Array(1);
  crypto.getRandomValues(r);
  return (r[0] ?? 0) % Math.max(1, maxExclusive);
}
/** 随机后缀（实例名伪装：每轮请求的名字都不同）。 */
export function randSuffix(len = 4): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[randInt(chars.length)];
  return s;
}
/** 重试间隔输入：固定秒数（如 "90"）或区间（如 "69-99"，每轮随机取值）。非法返回 null。 */
export function parseIntervalSpec(raw: any): { min: number; max: number; spec: string } | null {
  const s = String(raw ?? "").trim().replace(/[～~–—－]/g, "-").replace(/\s+/g, "");
  const m = /^(\d{1,4})(?:-(\d{1,4}))?$/.exec(s);
  if (!m) return null;
  const min = Number(m[1]), max = m[2] != null ? Number(m[2]) : min;
  if (min < 30 || max > 3600 || min > max) return null;
  return { min, max, spec: min === max ? String(min) : min + "-" + max };
}
function taskIntervalRange(task: any): { min: number; max: number } | null {
  try {
    const r = parseIntervalSpec(JSON.parse(task?.payload_json || "{}").intervalRange);
    return r && r.max > r.min ? { min: r.min, max: r.max } : null;
  } catch { return null; }
}
/** 本轮使用的基础间隔：设了区间就在 [min,max] 内随机取整，否则用固定间隔。 */
export function pickTaskInterval(task: any): number {
  const r = taskIntervalRange(task);
  if (r) return r.min + randInt(r.max - r.min + 1);
  return Math.max(30, Number(task?.interval_sec) || 60);
}
export const isThrottledError = (message: string) => /TooManyRequests|\b429\b|rate[\s_-]?limit|throttl/i.test(message);
/**
 * 重试间隔（带随机抖动，避免请求节奏过于机械被限流识别）：
 * 容量不足与 OCI 限流 429 都归类为可重试、等下一周期 → 用户间隔 ±10%，429 不额外退避；
 * 其他失败 → 10–12 分钟。throttleStreak 仅用于日志与手动执行护栏，不影响间隔。
 */
export function retryDelaySec(kind: "capacity" | "throttled" | "other", interval: number, throttleStreak = 1, jitterRatio = 0.1, floorSec = 0, ceilSec = 0): number {
  if (kind === "capacity" || kind === "throttled") {
    const jitter = Math.round(interval * jitterRatio);
    // 抢机任务：结果固定落在 [floorSec, ceilSec]（110–130 秒），抖动只向上。
    if (floorSec > 0) {
      const base = Math.min(ceilSec || Infinity, Math.max(floorSec, interval));
      return Math.min(ceilSec || Infinity, base + randInt(Math.min(jitter, (ceilSec || base) - base) + 1));
    }
    return Math.max(30, interval - jitter + randInt(jitter * 2 + 1));
  }
  return 600 + randInt(121);
}
/**
 * 抢机自适应间隔（租户级，按 429 反馈调整）：
 * - 从「手动设置的间隔」开始，最低就是手动设置（不低于 30 秒）；
 * - 最近 5 轮里撞到 2 次 429 才加 LAUNCH_UP_STEP_SEC（1）秒，单次偶发不动，最高 LAUNCH_MAX_PACING_SEC（99）秒；
 * - 连续 LAUNCH_DOWN_AFTER（10）轮没有 429：减 LAUNCH_DOWN_STEP_SEC（1）秒，但不低于记住的 429 安全下限 floor（撞 429 时 floor 抬到当时有效间隔+1，每 55 轮无 429 才降 1 秒），最低回到手动设置；
 * - 有效间隔 = max(手动间隔, 学到的间隔)；手动设得比 99 更大时以手动为准。
 * 实测（SANJOSE-1，3.5 天 2426 轮）：实际间隔 ≥95 秒 649 轮 0 个 429；90–95 秒 111 轮 3 个；85–90 秒 77 轮 31 个。
 */
export const LAUNCH_MAX_PACING_SEC = 99;
export const LAUNCH_MIN_INTERVAL_SEC = 30;
export const LAUNCH_UP_STEP_SEC = 1;
export const LAUNCH_DOWN_STEP_SEC = 1;
export const LAUNCH_DOWN_AFTER = 10;
export interface LaunchPacingState { p: number; streak: number; floor?: number; clean?: number; hist?: string }
export const EMPTY_LAUNCH_PACING: LaunchPacingState = { p: 0, streak: 0, floor: 0, clean: 0, hist: "" };
/** 记住撞 429 的安全下限：下探不再越过 floor，避免每 6 轮探回危险区反复撞 429（实测 85–90 秒间隔 429 占 66%，≥95 秒为 0）。floor 上限 91 秒、每 55 轮无 429 才降 1 秒，缓慢适应 OCI 限流变化。 */
export function nextLaunchPacingState(st: LaunchPacingState, throttled: boolean, userInterval: number): LaunchPacingState {
  const user = Math.max(LAUNCH_MIN_INTERVAL_SEC, userInterval || 0);
  // 安全下限最低停靠 90 秒：下探到 90 就停（用户 2026-12-24 定；88 停靠一天实测 911 轮 27 次 429，实际间隔 ≤90 秒全撞、≥91 秒 0 次）。
  const minFloor = Math.max(user, 90);
  const floor0 = Math.max(minFloor, st.floor && st.floor > user ? st.floor : (st.p > user ? st.p : user));
  const hist = ((st.hist || "") + (throttled ? "1" : "0")).slice(-5);
  if (throttled) {
    // 最近 5 轮里撞到 2 次 429 才加 1 秒（下限同步抬 1 秒），单次偶发 429 不动间隔；加完清空窗口重新计数。
    if ((hist.match(/1/g) || []).length < 2) return { p: Math.max(st.p, minFloor), streak: 0, floor: floor0, clean: 0, hist };
    const eff = Math.max(st.p, minFloor);
    const floor = Math.min(91, Math.max(floor0, eff + LAUNCH_UP_STEP_SEC));
    return { p: Math.min(LAUNCH_MAX_PACING_SEC, eff + LAUNCH_UP_STEP_SEC), streak: 0, floor, clean: 0, hist: "" };
  }
  let floor = floor0;
  let clean = (st.clean || 0) + 1;
  if (clean >= 55 && floor > minFloor) { floor -= 1; clean = 0; }
  const streak = st.streak + 1;
  if (streak < LAUNCH_DOWN_AFTER) return { p: st.p, streak, floor, clean, hist };
  return { p: Math.max(minFloor, floor, st.p - LAUNCH_DOWN_STEP_SEC), streak: 0, floor, clean, hist };
}
export function effectiveLaunchInterval(userInterval: number, pacing: number): number {
  return Math.max(LAUNCH_MIN_INTERVAL_SEC, userInterval, Math.min(LAUNCH_MAX_PACING_SEC, pacing));
}
export function launchPacingTag(st: LaunchPacingState, userInterval: number): string {
  return "自适应间隔 " + effectiveLaunchInterval(userInterval, st.p) + " 秒";
}
const pacingKey = (c: AccountConfig) => "tenant:" + c.tenancyOCID + ":launch_pacing_v4";
async function launchPacingState(env: FeatureEnv, c: AccountConfig): Promise<LaunchPacingState> {
  try {
    const v = JSON.parse(await launchCacheGet(env, pacingKey(c)) || "null");
    if (v && Number.isFinite(v.p)) return { p: Math.min(LAUNCH_MAX_PACING_SEC, Math.max(0, v.p)), streak: Number(v.streak) || 0, floor: Number(v.floor) || 0, clean: Number(v.clean) || 0, hist: String(v.hist || "") };
  } catch { /* 坏缓存则从手动间隔重新开始 */ }
  return { ...EMPTY_LAUNCH_PACING };
}
async function launchPacingSec(env: FeatureEnv, c: AccountConfig): Promise<number> {
  return (await launchPacingState(env, c)).p;
}
async function updateLaunchPacing(env: FeatureEnv, c: AccountConfig, throttled: boolean, gapSec: number, userInterval: number) {
  const cur = await launchPacingState(env, c);
  const next = nextLaunchPacingState(cur, throttled, userInterval);
  await launchCacheSet(env, pacingKey(c), JSON.stringify(next), 24 * 3600);
}
/* ------------------------------------------------------------ 开机闸门与单次尝试 */
async function lastLaunchAt(env: FeatureEnv, c: AccountConfig): Promise<number> {
  return Number(await launchCacheGet(env, "tenant:" + c.tenancyOCID + ":last_launch_at") || 0);
}
/** 租户级开机闸门：距上次 LaunchInstance 不足 45 秒时返回还需等待的秒数（防多任务/手动触发叠加打爆限流额度；45 秒小于常见抢机间隔，避免正常轮次被顺延）。 */
async function launchGateWaitSec(env: FeatureEnv, c: AccountConfig): Promise<number> {
  const last = await lastLaunchAt(env, c);
  return last ? Math.max(0, 45 - (nowSec() - last)) : 0;
}
async function markLaunchSent(env: FeatureEnv, c: AccountConfig) {
  await launchCacheSet(env, "tenant:" + c.tenancyOCID + ":last_launch_at", String(nowSec()), 3600);
}
/** 抢机下次执行时间：从「本轮请求发出时刻」起算，而不是从日志写入/调度器醒来起算，去掉请求耗时和调度延迟造成的额外等待。 */
async function launchNextAt(env: FeatureEnv, c: AccountConfig | null, delaySec: number): Promise<number> {
  const now = nowSec();
  const sent = c ? await lastLaunchAt(env, c) : 0;
  const from = sent && now - sent < 30 ? sent : now;
  return Math.max(from + delaySec, now + 5);
}
function gatedError(waitSec: number) {
  const err = new Error("距上次开机请求不足 45 秒，请 " + waitSec + " 秒后再试");
  (err as any).gated = true;
  (err as any).retryAfterSec = waitSec + randInt(16);
  return err;
}
/** 单次开机尝试：成功返回实例；容量不足（含故障域不可用）返回标记；429 与其他错误抛出。 */
async function tryLaunchOnce(env: FeatureEnv, c: AccountConfig, p: any, fallbackName: string, adName: string, fd?: string, spec?: { ocpus: number; memoryInGBs: number }) {
  // 每轮请求伪装：实例名带随机后缀，避免每轮请求参数一模一样。
  const baseName = String(p.displayName || fallbackName);
  const body = await buildLaunchBody(env, c, { ...p, availabilityDomain: adName, faultDomain: fd, displayName: baseName.slice(0, 95) + "-" + randSuffix(), ...(spec ? { ocpus: spec.ocpus, memoryInGBs: spec.memoryInGBs } : {}) }, fallbackName);
  const prevSent = await lastLaunchAt(env, c);
  const x = await signedRequest(c, "POST", "/20160918/instances", JSON.stringify(body));
  const gapSec = prevSent ? Math.max(0, nowSec() - prevSent) : 0;
  await markLaunchSent(env, c);
  await updateLaunchPacing(env, c, x.response.status === 429, gapSec, Math.max(0, Number(p.__userIntervalSec) || 0));
  if (x.response.ok) return { ok: true as const, item: JSON.parse(x.text) };
  const message = adShortName(adName) + (fd ? "·" + fdShortName(fd) : "") + "：" + ociErrorDetail(x);
  // 429 限流：立即中止本轮（不再试剩余故障域/可用域火上浇油），归类为可重试、等下一周期。
  if (x.response.status === 429 || isThrottledError(message)) {
    const err = new Error(message);
    (err as any).throttled = true;
    throw err;
  }
  if (isCapacityError(message)) return { ok: false as const, message };
  // 故障域本身不可用（如该形状在该故障域无此配置）时按容量不足处理，跳过该故障域，不误判整轮失败。
  if (fd && /fault ?domain/i.test(message)) return { ok: false as const, message };
  throw new Error(message);
}
/** 依次尝试一组故障域：成功即停；容量类失败收集后换下一个；429 与其他错误由 attempt 抛出并中止本轮。 */
export async function attemptFdsSequentially<T>(fds: string[], attempt: (fd: string) => Promise<{ ok: true; value: T } | { ok: false; message: string }>) {
  const failures: { fd: string; message: string }[] = [];
  for (const fd of fds) {
    let r;
    // 中途抛错（429/其他）时把此前已失败故障域挂到错误上，供上层记录，避免日志看起来像从中间故障域开始。
    try { r = await attempt(fd); } catch (e) { (e as any).priorFdFailures = failures; throw e; }
    if (r.ok) return { ok: true as const, value: r.value, fd, priorFailures: failures };
    failures.push({ fd, message: r.message });
  }
  return { ok: false as const, failures };
}
/** 把同一可用域内逐故障域的容量失败压成一段日志：错误详情相同的连续故障域合并为「故障域1-3」。 */
export function compressFdCapacityFailures(adName: string, failures: { fd: string; message: string }[]): string {
  if (!failures.length) return "";
  if (failures.length === 1) return failures[0]!.message;
  const detailOf = (m: string) => m.split("：").slice(1).join("：") || m;
  const numOf = (fd: string) => Number(fd.match(/(\d+)$/)?.[1] || 0);
  const parts: string[] = [];
  let i = 0;
  while (i < failures.length) {
    let j = i;
    while (j + 1 < failures.length && numOf(failures[j + 1]!.fd) === numOf(failures[j]!.fd) + 1 && detailOf(failures[j + 1]!.message) === detailOf(failures[i]!.message)) j++;
    parts.push("故障域" + (j > i ? numOf(failures[i]!.fd) + "-" + numOf(failures[j]!.fd) : numOf(failures[i]!.fd)) + "：" + detailOf(failures[i]!.message));
    i = j + 1;
  }
  return adShortName(adName) + "·" + parts.join("；");
}
/** 容量失败的单行日志：逐可用域详情与重试秒数合并为一条，避免同一轮出现两条 warn。 */
export function composeCapacityRetryLog(details: string[], backoffSec: number): string {
  return details.join("；") + "，" + backoffSec + " 秒后自动重试";
}
/** 快速开机随机选一个故障域（租户开机限流额度约 1 个令牌，同轮连试多个故障域第二个请求即 429，故每次只试一个）。 */
export function pickRandomFaultDomain(): string {
  return shuffled(FAULT_DOMAINS)[0] as string;
}
/** 已有可用域容量不足后又触发限流时的汇总文案：保留容量详情供前端引导转抢机任务，同时说明剩余可用域因限流未试。 */
export function wrapThrottledAfterCapacity(capacityErrors: string[]): string {
  return capacityErrors.join("；") + "；随后触发 OCI 限流（429），剩余可用域未再尝试";
}
/**
 * 快速开机（即时开机）：可用域顺序随机洗牌，每个可用域只试一个随机故障域
 * （容量按故障域的宿主机池分配，但租户开机限流额度约 1 个令牌，同轮连试多个故障域第二个请求即 429，
 * 故每次点击只发少量请求；容量不足时换下一个可用域，全部容量不足时抛出容量错误供前端引导转抢机任务，
 * 抢机任务会按间隔持续探测各故障域）。
 */
export async function launchAcrossAds(env: FeatureEnv, c: AccountConfig, p: any, fallbackName: string, ads: string[], onCapacity?: (adName: string, message: string, index: number, total: number) => Promise<void>, opts?: { fdIndex?: number }) {
  const wait = await launchGateWaitSec(env, c);
  if (wait > 0) throw gatedError(wait);
  const capacityErrors: string[] = [];
  const orderedAds = ads.length > 1 ? shuffled(ads) : ads;
  // 故障域选择：payload 显式指定时只试该故障域；fdIndex 指定时按轮换试一个；否则每个可用域随机试一个。
  const fixedFd: string | undefined = p.faultDomain
    ? String(p.faultDomain)
    : opts?.fdIndex != null
      ? FAULT_DOMAINS[((opts.fdIndex % 3) + 3) % 3] as string
      : undefined;
  for (const [i, adName] of orderedAds.entries()) {
    const fd = fixedFd ?? pickRandomFaultDomain();
    let r;
    try {
      r = await tryLaunchOnce(env, c, p, fallbackName, adName, fd);
    } catch (e) {
      // 已有可用域容量不足后触发限流：保留容量详情（前端据此引导转抢机任务），并说明剩余可用域因限流未试。
      if ((e as any)?.throttled && capacityErrors.length) {
        const wrapped = new Error(wrapThrottledAfterCapacity(capacityErrors));
        (wrapped as any).throttled = true;
        throw wrapped;
      }
      throw e;
    }
    if (r.ok) return { item: r.item, adName, faultDomain: fd };
    capacityErrors.push(r.message);
    if (onCapacity) await onCapacity(adName, r.message, i, orderedAds.length);
  }
  const err = new Error(capacityErrors.join("；"));
  (err as any).capacity = true;
  // 每个可用域的容量错误已由 onCapacity 逐条写过日志时，标记避免上层再把同一详情重复记一遍
  if (onCapacity) (err as any).capacityDetailLogged = true;
  throw err;
}
/* ------------------------------------------------------------ 盲探轮换（不查容量报告） */
export interface LadderSpec { ocpus: number; memoryInGBs: number; omitConfig?: boolean }
/** 规格阶梯：目标规格起步，向下含 2C/12G、1C/6G（仅 Flex 且开关开启时；默认开启），盲探时逐轮轮换。非 Flex 固定规格：Micro 为 1C/1G，其余不传 shapeConfig。 */
export function buildSpecLadder(p: any): LadderSpec[] {
  const shape = String(p.shape || "");
  if (/E2\.1\.Micro$/i.test(shape)) return [{ ocpus: 1, memoryInGBs: 1 }];
  const target = { ocpus: Number(p.ocpus || 1), memoryInGBs: Number(p.memoryInGBs || Number(p.ocpus || 1) * 6) };
  if (!/\.Flex$/i.test(shape)) return [{ ...target, omitConfig: true }];
  if (p.specLadder === false) return [target];
  const steps = [{ ocpus: 4, memoryInGBs: 24 }, { ocpus: 2, memoryInGBs: 12 }, { ocpus: 1, memoryInGBs: 6 }]
    .filter((s) => s.ocpus <= target.ocpus && s.memoryInGBs <= target.memoryInGBs);
  const ladder = [target, ...steps.filter((s) => !(s.ocpus === target.ocpus && s.memoryInGBs === target.memoryInGBs))];
  return ladder.sort((a, b) => b.ocpus - a.ocpus || b.memoryInGBs - a.memoryInGBs);
}
/** 按 OS 名称/版本解析当前最新可用镜像（参照 oci-helper 每轮动态解析，避免任务存的镜像下线后一直失败）；失败返回 null 用原镜像。 */
export async function resolveFreshImage(env: FeatureEnv, c: AccountConfig, p: any): Promise<string | null> {
  const os = String(p.osName || "").trim();
  if (!os || !p.shape) return null;
  const ver = String(p.osVersion || "").trim();
  const key = "image:" + c.tenancyOCID + "|" + (c.region || "") + "|" + p.shape + "|" + os + "|" + ver;
  const cached = await launchCacheGet(env, key);
  if (cached) return cached;
  const q = new URLSearchParams({ compartmentId: c.compartmentOCID, shape: String(p.shape), operatingSystem: os, sortBy: "TIMECREATED", sortOrder: "DESC", limit: "20" });
  if (ver) q.set("operatingSystemVersion", ver);
  try {
    const x = await signedRequest(c, "GET", "/20160918/images?" + q.toString());
    if (!x.response.ok) return null;
    const items = JSON.parse(x.text);
    const list = Array.isArray(items) ? items : items?.items || [];
    const hit = list.find((i: any) => i?.lifecycleState === "AVAILABLE" && i?.id) || list.find((i: any) => i?.id);
    if (!hit?.id) return null;
    await launchCacheSet(env, key, String(hit.id), 6 * 3600);
    return String(hit.id);
  } catch { return null; }
}
/**
 * 盲探轮换选择：不查容量报告（报告只是查询时刻快照、不预留容量，实测报告无容量后
 * 约一分钟盲探即成功，查报告反而漏容量），每轮直接发一次开机请求。
 * 故障域按 1→2→3 逐轮轮换；规格阶梯开启时规格每轮交替（大→小→大…）。
 * 保证每个「故障域×规格」组合都会试到。payload 指定故障域时只试该域，规格仍轮换。
 */
export function blindRotation(attemptCount: number, ladder: LadderSpec[], fixedFd?: string) {
  const n = Math.max(1, ladder.length);
  const k = Math.max(0, Math.floor(attemptCount));
  // 故障域与规格每轮同时轮换：故障域 1→2→3→1…，规格 大→小→大…（k % n）。
  // 例（2C12G + 1C6G，共 2 档）：1:FD1/2C12G 2:FD2/1C6G 3:FD3/2C12G 4:FD1/1C6G 5:FD2/2C12G 6:FD3/1C6G，6 轮覆盖全部 6 种组合。
  // 档数是 3 的倍数时（如 4C24G→2C12G→1C6G），k % 3 与 k % n 会同步，只能试到 3 种组合，所以每走完一圈故障域把规格错开一位。
  const specIndex = fixedFd ? k % n : (n % 3 === 0 ? (k + Math.floor(k / 3)) % n : k % n);
  const faultDomain = fixedFd || (FAULT_DOMAINS[k % 3] as string);
  const picked = ladder[specIndex];
  const spec = picked && !picked.omitConfig ? { ocpus: picked.ocpus, memoryInGBs: picked.memoryInGBs } : undefined;
  return { faultDomain, spec, specUsed: specIndex > 0 ? spec : undefined };
}
/**
 * 抢机任务开机：每轮按盲探轮换向一个故障域发一次开机请求（多可用域时逐个可用域各试一次，
 * 容量不足换下一个可用域，429 立即中止本轮等下一周期）。重试间隔完全按任务设定走。
 */
export async function launchBlindRotation(env: FeatureEnv, c: AccountConfig, p: any, fallbackName: string, ads: string[], attemptCount: number, onCapacity?: (adName: string, message: string, index: number, total: number) => Promise<void>) {
  const wait = await launchGateWaitSec(env, c);
  if (wait > 0) throw gatedError(wait);
  const ladder = buildSpecLadder(p);
  const orderedAds = ads.length > 1 ? shuffled(ads) : ads;
  const rot = blindRotation(attemptCount, ladder, p.faultDomain ? String(p.faultDomain) : undefined);
  const capacityErrors: string[] = [];
  for (const [i, adName] of orderedAds.entries()) {
    let attempt;
    try {
      attempt = await attemptFdsSequentially([rot.faultDomain], async (fd) => {
        const r = await tryLaunchOnce(env, c, p, fallbackName, adName, fd, rot.spec);
        return r.ok ? { ok: true as const, value: r.item } : { ok: false as const, message: r.message };
      });
    } catch (e) {
      const prior = (e as any)?.priorFdFailures as { fd: string; message: string }[] | undefined;
      if (prior?.length && onCapacity) await onCapacity(adName, compressFdCapacityFailures(adName, prior), i, orderedAds.length);
      throw e;
    }
    if (attempt.ok) return { item: attempt.value, adName, faultDomain: attempt.fd, specUsed: rot.specUsed, priorCapacityFds: attempt.priorFailures.map((f) => f.fd) };
    const msg = compressFdCapacityFailures(adName, attempt.failures);
    capacityErrors.push(msg);
    if (onCapacity) await onCapacity(adName, msg, i, orderedAds.length);
  }
  const err = new Error(capacityErrors.join("；"));
  (err as any).capacity = true;
  if (onCapacity) (err as any).capacityDetailLogged = true;
  throw err;
}
export async function writeTaskLog(env: FeatureEnv, taskId: string | null, accountId: string | null, level: string, message: string, detail?: string) {
  await env.DB.prepare("INSERT INTO task_logs(task_id,account_id,level,message,detail,created_at) VALUES(?,?,?,?,?,?)")
    .bind(taskId, accountId, level, message, detail || null, nowSec()).run();
}
export async function secretGet(env: FeatureEnv, key: string) {
  const r = await env.DB.prepare("SELECT ciphertext,iv FROM system_secrets WHERE key=?").bind(key).first<any>();
  return r ? unseal(env, r.ciphertext, r.iv, async (encoded) => {
    const x = JSON.parse(encoded) as { ciphertext: string; iv: string };
    await env.DB.prepare("UPDATE system_secrets SET ciphertext=?,iv=?,updated_at=? WHERE key=?")
      .bind(x.ciphertext, x.iv, nowSec(), key).run();
  }) : null;
}
export async function secretPut(env: FeatureEnv, key: string, value: string) {
  const x = await seal(env, value);
  await env.DB.prepare("INSERT INTO system_secrets(key,ciphertext,iv,updated_at) VALUES(?,?,?,?) ON CONFLICT(key) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv,updated_at=excluded.updated_at")
    .bind(key, x.ciphertext, x.iv, nowSec()).run();
}
const b32chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function base32Encode(data: Uint8Array) {
  let bits = 0, value = 0, out = "";
  for (const byte of data) {
    value = (value << 8) | byte; bits += 8;
    while (bits >= 5) { out += b32chars[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += b32chars[(value << (5 - bits)) & 31];
  return out;
}
function base32Decode(text: string) {
  let bits = 0, value = 0; const out: number[] = [];
  for (const ch of text.toUpperCase().replace(/=|\s/g, "")) {
    const n = b32chars.indexOf(ch); if (n < 0) continue;
    value = (value << 5) | n; bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return Uint8Array.from(out);
}
async function totpCode(secret: string, at = Date.now()) {
  const key = await crypto.subtle.importKey("raw", base32Decode(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const counter = Math.floor(at / 30000);
  const msg = new Uint8Array(8);
  let n = counter;
  for (let i = 7; i >= 0; i--) { msg[i] = n & 255; n = Math.floor(n / 256); }
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
  const offset = mac[mac.length - 1]! & 15;
  const bin = ((mac[offset]! & 127) << 24) | ((mac[offset + 1]! & 255) << 16) | ((mac[offset + 2]! & 255) << 8) | (mac[offset + 3]! & 255);
  return String(bin % 1000000).padStart(6, "0");
}
export async function verifyTotp(env: FeatureEnv, code: string, pending = false) {
  const secret = await secretGet(env, pending ? "totp.pending" : "totp.active");
  if (!secret || !/^\d{6}$/.test(code)) return false;
  for (const offset of [-30000, 0, 30000]) if (await totpCode(secret, Date.now() + offset) === code) return true;
  return false;
}
export async function isTotpEnabled(env: FeatureEnv) {
  return !!(await secretGet(env, "totp.active"));
}
export async function notifyTelegram(env: FeatureEnv, text: string) {
  const token = await secretGet(env, "telegram.bot_token");
  const chat = await secretGet(env, "telegram.chat_id");
  if (!token || !chat) return false;
  const r = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true })
  });
  const d = await r.json().catch(() => ({})) as any;
  if (!r.ok || d.ok === false) throw new Error(d.description || "Telegram API " + r.status);
  return true;
}
const REGION_CITY: Record<string, string> = {
  "ap-tokyo-1": "东京", "ap-osaka-1": "大阪", "ap-seoul-1": "首尔", "ap-chuncheon-1": "春川", "ap-singapore-1": "新加坡", "ap-singapore-2": "新加坡",
  "ap-sydney-1": "悉尼", "ap-melbourne-1": "墨尔本", "ap-mumbai-1": "孟买", "ap-hyderabad-1": "海得拉巴", "ap-batam-1": "巴淡岛",
  "us-ashburn-1": "阿什本", "us-phoenix-1": "凤凰城", "us-sanjose-1": "圣何塞", "us-chicago-1": "芝加哥",
  "ca-toronto-1": "多伦多", "ca-montreal-1": "蒙特利尔",
  "eu-frankfurt-1": "法兰克福", "eu-zurich-1": "苏黎世", "eu-amsterdam-1": "阿姆斯特丹", "eu-marseille-1": "马赛", "eu-paris-1": "巴黎",
  "eu-milan-1": "米兰", "eu-stockholm-1": "斯德哥尔摩", "eu-madrid-1": "马德里", "uk-london-1": "伦敦", "uk-cardiff-1": "加的夫",
  "me-dubai-1": "迪拜", "me-abudhabi-1": "阿布扎比", "me-jeddah-1": "吉达", "il-jerusalem-1": "耶路撒冷",
  "sa-saopaulo-1": "圣保罗", "sa-vinhedo-1": "维涅杜", "sa-santiago-1": "圣地亚哥", "sa-bogota-1": "波哥大",
  "mx-queretaro-1": "克雷塔罗", "af-johannesburg-1": "约翰内斯堡"
};
export function regionCityLabel(region: string): string {
  const city = REGION_CITY[String(region || "").trim().toLowerCase()];
  return city ? city + " " + region : region;
}
/** 抢机成功通知文案：包含实例名、类型、区域、公网 IP、登录方式与任务进度。 */
export function buildLaunchSuccessNotice(o: {
  name: string; shape: string; ocpus?: number; memoryInGBs?: number; region: string;
  adName?: string; faultDomain?: string; ip?: string; password?: string; loginMethod?: string;
  accountName?: string; count: number; target: number;
}): string {
  const lines = [
    "🎉 Ounerk 抢机成功（" + o.count + "/" + o.target + (o.count >= o.target ? "，任务完成" : "") + "）",
    "实例：" + o.name,
    "类型：" + o.shape + (o.ocpus ? "（" + o.ocpus + " OCPU / " + (o.memoryInGBs || "-") + " GB）" : ""),
    "区域：" + regionCityLabel(o.region) + (o.adName ? " · " + adShortName(o.adName) : "") + (o.faultDomain ? " · " + fdShortName(o.faultDomain) : ""),
    "公网 IP：" + (o.ip || "获取中，稍后到面板实例页查看"),
  ];
  if (o.password) lines.push("登录：root 密码 " + o.password);
  else if (o.loginMethod === "ssh") lines.push("登录：SSH 密钥");
  if (o.accountName) lines.push("账号：" + o.accountName);
  return lines.join("\n");
}
export function errText(x: any) { return x instanceof Error ? x.message : String(x); }
export async function audit(env: FeatureEnv, action: string, id: string | null, detail: unknown) {
  await env.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)")
    .bind(action, id, JSON.stringify(detail ?? {}), nowSec()).run();
}
async function getInstanceVnic(c: AccountConfig, iid: string) {
  const p = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(iid));
  const a = p.find((x: any) => x.lifecycleState === "ATTACHED" && x.vnicId);
  if (!a) throw new Error("实例没有已附加的 VNIC");
  const v = await signedRequest(c, "GET", "/20160918/vnics/" + encodeURIComponent(a.vnicId));
  if (!v.response.ok) throw new Error("读取 VNIC 失败：" + v.response.status);
  return JSON.parse(v.text);
}
/** 开机成功后轮询实例公网 IP（VNIC 附加与 IP 分配需要几十秒），超时返回空串。 */
async function fetchInstancePublicIp(c: AccountConfig, instanceId: string, tries = 7, delayMs = 10000): Promise<string> {
  for (let i = 0; i < tries; i++) {
    try {
      const v = await getInstanceVnic(c, instanceId);
      const ip = (v.vnic || v).publicIp;
      if (ip) return ip;
    } catch { /* VNIC 尚未附加，继续等 */ }
    if (i < tries - 1) await sleepMs(delayMs);
  }
  return "";
}
function ipv4ToInt(ip: string): number | null {
  const p = ip.split(".");
  if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || Number(x) > 255)) return null;
  return p.reduce((n, x) => (n * 256 + Number(x)) >>> 0, 0);
}
function inCidrs(ip: string, cidrs?: string[]) {
  if (!cidrs || !cidrs.length) return true;
  const value = ipv4ToInt(ip);
  if (value === null) return false;
  return cidrs.some(c => {
    const [base, bitsRaw] = String(c).split("/");
    if (!base || !bitsRaw) return false;
    const n = ipv4ToInt(base!);
    const bits = Number(bitsRaw);
    if (n === null || !Number.isInteger(bits) || bits < 0 || bits > 32) return false;
    const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
    return (value & mask) >>> 0 === (n & mask) >>> 0;
  });
}
const sleepMs = (ms: number) => new Promise((r) => setTimeout(r, ms));
/**
 * 解析 OCI 官方 public_ip_ranges.json：regions[].cidrs[].cidr，只保留 tags 含 OCI 的网段
 * （OSN/OBJECT_STORAGE 是 Oracle 服务网段，不会分配给实例，选了永远刷不到），去重排序。
 */
export function parseOciCidrs(d: any, region?: string): { region: string; cidr: string }[] {
  const seen = new Set<string>();
  const items: { region: string; cidr: string }[] = [];
  for (const x of d?.regions || []) {
    if (region && x.region !== region) continue;
    for (const entry of x.cidrs ?? x.cidr ?? []) {
      const cidr = typeof entry === "string" ? entry : entry?.cidr;
      const tags: string[] = Array.isArray(entry?.tags) ? entry.tags : [];
      if (!cidr || (tags.length && !tags.includes("OCI"))) continue;
      const key = x.region + "|" + cidr;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ region: x.region, cidr });
    }
  }
  return items.sort((a, b) => a.cidr.localeCompare(b.cidr, undefined, { numeric: true }));
}
/** 查询私网 IP 当前绑定的公网 IP（无绑定时 OCI 返回 404）。 */
async function getPublicIpOfPrivateIp(c: AccountConfig, privateIpId: string) {
  const x = await signedRequest(c, "POST", "/20160918/publicIps/actions/getByPrivateIpId", JSON.stringify({ privateIpId }));
  if (x.response.status === 404) return null;
  if (!x.response.ok) throw new Error("查询当前公网 IP 失败：" + ociErrorDetail(x));
  return JSON.parse(x.text);
}
/**
 * 解除私网 IP 现有的公网 IP 并等待解除完成：临时 IP 删除、预留 IP 解绑（不删除）。
 * OCI 删除/解绑是异步的，不等解除完成就创建新 IP 会报 Conflict（already has a public IP assigned）。
 */
async function detachPublicIp(c: AccountConfig, privateIpId: string, keepId?: string) {
  let errors = 0;
  for (let i = 0; i < 20; i++) {
    let cur: any;
    try { cur = await getPublicIpOfPrivateIp(c, privateIpId); errors = 0; }
    catch (e) { if (++errors >= 3) throw e; await sleepMs(3000); continue; }
    if (!cur?.id || cur.id === keepId) return;
    if (String(cur.lifetime).toUpperCase() === "RESERVED") {
      await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(cur.id), JSON.stringify({ privateIpId: "" }));
    } else {
      await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(cur.id));
    }
    await sleepMs(3000);
  }
  const err = new Error("旧公网 IP 解除超时，请稍后重试");
  (err as any).retryAtInterval = true;
  throw err;
}
export async function changeIPv4(env: FeatureEnv, c: AccountConfig, iid: string, reservedId?: string, cidrs?: string[], opts?: { maxTries?: number }) {
  const v = await getInstanceVnic(c, iid);
  const vnic = v.vnic || v;
  const privs = await listAll(c, "/20160918/privateIps?vnicId=" + encodeURIComponent(vnic.id));
  const priv = privs.find((x: any) => x.isPrimary) || privs[0];
  if (!priv?.id) throw new Error("找不到 VNIC 私网 IP");
  if (reservedId) {
    const current = await signedRequest(c, "GET", "/20160918/publicIps/" + encodeURIComponent(reservedId));
    if (!current.response.ok) throw new Error("读取预留 IP 失败：" + current.text.slice(0, 400));
    const existing = JSON.parse(current.text), ip = existing.ipAddress || "";
    if (!inCidrs(ip, cidrs)) throw new Error("预留 IPv4 不在指定 CIDR 范围内，未执行绑定");
    if (existing.privateIpId === priv.id) return { ip, privateIpId: priv.id, attempts: 0 };
    await detachPublicIp(c, priv.id, reservedId);
    for (let i = 0; i < 5; i++) {
      const put = await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(reservedId), JSON.stringify({ privateIpId: priv.id }));
      if (put.response.ok) return { ip: JSON.parse(put.text).ipAddress || ip, privateIpId: priv.id, attempts: 1 };
      if (put.response.status !== 409) throw new Error("绑定预留 IP 失败：" + put.text.slice(0, 500));
      await sleepMs(3000);
      await detachPublicIp(c, priv.id, reservedId);
    }
    throw new Error("绑定预留 IP 失败：旧公网 IP 尚未解除完成，请稍后重试");
  }
  const maxTries = Math.max(1, opts?.maxTries ?? (cidrs?.length ? 2 : 1));
  let lastIp = "";
  for (let attempt = 1; attempt <= maxTries; attempt++) {
    await detachPublicIp(c, priv.id);
    let item: any = null;
    for (let createTry = 0; createTry < 5 && !item; createTry++) {
      const made = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
        compartmentId: c.compartmentOCID, lifetime: "EPHEMERAL", privateIpId: priv.id
      }));
      if (made.response.ok) { item = JSON.parse(made.text); break; }
      // 旧 IP 解除未完全生效时的竞态 Conflict：等几秒再试；限流同样稍等重试。
      if (made.response.status === 409 || made.response.status === 429) { await sleepMs(3000); continue; }
      const err = new Error("创建 IPv4 失败（旧 IP 已解除，实例当前可能无公网 IP，请重试更换 IPv4）：" + made.text.slice(0, 500));
      (err as any).retryAtInterval = true;
      throw err;
    }
    if (!item) {
      const err = new Error("创建 IPv4 多次冲突/限流，请稍后重试");
      (err as any).retryAtInterval = true;
      throw err;
    }
    lastIp = item.ipAddress || "";
    if (inCidrs(lastIp, cidrs)) return { ip: lastIp, publicIpId: item.id, privateIpId: priv.id, attempts: attempt };
    // 未命中目标 CIDR：下一轮循环会先解除这个 IP 再重新申请；最后一轮保留 IP，避免实例无公网 IP。
  }
  const err = new Error("已尝试 " + maxTries + " 次仍未刷到目标 CIDR，已保留当前 IP " + (lastIp || "无") + "，可稍后重试或用换 IP 任务持续刷");
  (err as any).retryAtInterval = true;
  throw err;
}
export async function changeIPv6(c: AccountConfig, iid: string, enable: boolean) {
  const v = await getInstanceVnic(c, iid);
  const vnic = v.vnic || v;
  const old = await listAll(c, "/20160918/ipv6?vnicId=" + encodeURIComponent(vnic.id));
  if (!enable) {
    for (const x of old) if (x.id) {
      const d = await signedRequest(c, "DELETE", "/20160918/ipv6/" + encodeURIComponent(x.id));
      if (!d.response.ok && d.response.status !== 404) throw new Error("删除 IPv6 失败：OCI " + d.response.status + ": " + d.text.slice(0, 400));
    }
    return { ipv6: [] };
  }
  if (old.length) return { ipv6: old };
  const made = await signedRequest(c, "POST", "/20160918/ipv6", JSON.stringify({ vnicId: vnic.id }));
  if (!made.response.ok) throw new Error("分配 IPv6 失败：" + made.text.slice(0, 500));
  return { ipv6: [JSON.parse(made.text)] };
}
/**
 * 清理实例已有的控制台连接并等待删除完成，返回被删连接 ID。
 * OCI 同一实例只能有一个控制台连接，残留连接未删完就创建会报 409 IncorrectState
 * （already exists or has not been terminated）；每次打开 VNC 都生成新密钥，旧连接也无法复用。
 */
export async function clearConsoleConnections(c: AccountConfig, instanceId: string): Promise<string[]> {
  const q = "/20160918/instanceConsoleConnections?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(instanceId);
  const list = async () => {
    const x = await signedRequest(c, "GET", q);
    if (!x.response.ok) throw new Error("查询控制台连接失败：OCI " + x.response.status + ": " + x.text.slice(0, 400));
    return (JSON.parse(x.text) as any[]).filter((i) => i.lifecycleState !== "DELETED");
  };
  const existing = await list();
  const deleted: string[] = [];
  for (const conn of existing) {
    const d = await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(conn.id));
    if (!d.response.ok && d.response.status !== 404) throw new Error("删除旧控制台连接失败：OCI " + d.response.status + ": " + d.text.slice(0, 400));
    deleted.push(conn.id);
  }
  for (let i = 0; i < 20 && deleted.length; i++) {
    await sleepMs(3000);
    const left = await list().catch(() => null);
    if (left && !left.length) return deleted;
  }
  if (deleted.length) throw new Error("旧控制台连接删除超时，请稍后重试，或在「VNC / 串行控制台」页手动删除已有连接");
  return deleted;
}
async function handleDns(env: FeatureEnv, req: Request, u: URL): Promise<Response | null> {
  const token = await secretGet(env, "cloudflare.api_token");
  if (u.pathname === "/api/dns/status" && req.method === "GET") return fjson({ configured: !!token });
  if (u.pathname === "/api/dns/test" && req.method === "POST") {
    // 测试连接：优先用请求里带的新 Token（保存前验证），否则用已保存的 Token；只读列 Zone，不修改任何记录。
    const b = await req.json().catch(() => ({})) as any;
    const useToken = (typeof b?.token === "string" && b.token.trim()) ? b.token.trim() : token;
    if (!useToken) return fjson({ error: "请先填写 Cloudflare API Token" }, 400);
    try {
      const r = await fetch("https://api.cloudflare.com/client/v4/zones?per_page=100&order=name", {
        headers: { authorization: "Bearer " + useToken, "content-type": "application/json" }
      });
      const d = await r.json().catch(() => ({})) as any;
      if (!r.ok || d.success === false) return fjson({ error: d.errors?.map((x: any) => x.message).join("; ") || ("Cloudflare API " + r.status) }, 400);
      const zones = (d.result || []).map((x: any) => ({ id: x.id, name: x.name, status: x.status }));
      return fjson({ ok: true, zoneCount: zones.length, zones });
    } catch (e) { return fjson({ error: errText(e) }, 400); }
  }
  if (!u.pathname.startsWith("/api/dns/")) return null;
  if (!token) return fjson({ error: "请先在系统设置中配置 Cloudflare API Token" }, 400);
  const cf = async (path: string, method = "GET", body?: unknown) => {
    const r = await fetch("https://api.cloudflare.com/client/v4" + path, {
      method, headers: { authorization: "Bearer " + token, "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    const d = await r.json().catch(() => ({})) as any;
    if (!r.ok || d.success === false) throw new Error(d.errors?.map((x: any) => x.message).join("; ") || "Cloudflare API " + r.status);
    return d;
  };
  try {
    if (u.pathname === "/api/dns/zones" && req.method === "GET") {
      const d = await cf("/zones?per_page=100&order=name");
      return fjson({ items: (d.result || []).map((x: any) => ({ id: x.id, name: x.name, status: x.status })) });
    }
    const m = u.pathname.match(/^\/api\/dns\/zones\/([^/]+)\/records(?:\/([^/]+))?$/);
    if (m) {
      const zid = encodeURIComponent(m[1]!), rid = m[2] ? encodeURIComponent(m[2]) : "";
      if (!rid && req.method === "GET") {
        const d = await cf("/zones/" + zid + "/dns_records?per_page=100");
        return fjson({ items: d.result || [] });
      }
      if (!rid && req.method === "POST") {
        const b = await req.json() as any;
        const d = await cf("/zones/" + zid + "/dns_records", "POST", b);
        return fjson({ item: d.result }, 201);
      }
      if (rid && req.method === "PUT") {
        const b = await req.json() as any;
        const d = await cf("/zones/" + zid + "/dns_records/" + rid, "PUT", b);
        return fjson({ item: d.result });
      }
      if (rid && req.method === "DELETE") {
        await cf("/zones/" + zid + "/dns_records/" + rid, "DELETE");
        return fjson({ ok: true });
      }
    }
  } catch (e) { return fjson({ error: errText(e) }, 400); }
  return fjson({ error: "DNS API 不存在" }, 404);
}

/** 账号表单直接设代理：newProxy 填了主机则新建并绑定，否则按 proxyId 绑定/解绑（空=不绑定，走全局共享）。 */
async function applyAccountProxy(env: FeatureEnv, accountId: string, b: any): Promise<{ error: string } | null> {
  if (b.newProxy && String(b.newProxy.host || "").trim()) {
    const saved = await saveProxy(env, null, { ...b.newProxy, accountIds: [accountId] });
    return "error" in saved ? saved : null;
  }
  if (b.proxyId !== undefined) {
    if (b.proxyId) {
      const exists = await env.DB.prepare("SELECT id FROM proxy_records WHERE id=?").bind(String(b.proxyId)).first();
      if (!exists) return { error: "所选代理不存在" };
      await env.DB.prepare("INSERT INTO proxy_bindings(account_id,proxy_id) VALUES(?,?) ON CONFLICT(account_id) DO UPDATE SET proxy_id=excluded.proxy_id").bind(accountId, String(b.proxyId)).run();
    } else {
      await env.DB.prepare("DELETE FROM proxy_bindings WHERE account_id=?").bind(accountId).run();
    }
  }
  return null;
}
/** 保存代理（新增/编辑）：密码 keep/replace/clear，绑定账号转移语义（一个账号只能绑一条代理），未绑=全局共享。 */
async function saveProxy(env: FeatureEnv, existing: ProxyRow | null, b: any): Promise<{ id: string } | { error: string }> {
  const type = String(b.type || "HTTP").toUpperCase();
  if (!["HTTP", "HTTPS", "SOCKS5", "SOCKS5H"].includes(type)) return { error: "代理类型只支持 HTTP / HTTPS / SOCKS5" };
  const host = String(b.host || "").trim();
  const port = Number(b.port);
  if (!host || /\s|\/|:\/\//.test(host)) return { error: "主机地址不正确（填 IP 或主机名，不含协议/端口/路径）" };
  if (!Number.isInteger(port) || port < 1 || port > 65535) return { error: "端口不正确" };
  const id = existing?.id || hexid();
  const now = nowSec();
  let passwordEnc = existing?.password_enc ?? null;
  if (b.passwordMode === "clear") passwordEnc = null;
  else if (b.passwordMode === "replace" || !existing) passwordEnc = b.password ? JSON.stringify(await seal(env, String(b.password))) : null;
  const values = [String(b.name || "").trim() || null, type, host, port, String(b.username || "").trim() || null, passwordEnc,
    b.availableStatus === 0 || b.availableStatus === "0" ? 0 : 1, b.forceProxy ? 1 : 0, now];
  if (existing) {
    await env.DB.prepare("UPDATE proxy_records SET name=?,type=?,host=?,port=?,username=?,password_enc=?,available_status=?,force_proxy=?,updated_at=? WHERE id=?")
      .bind(...values, id).run();
  } else {
    await env.DB.prepare("INSERT INTO proxy_records(id,name,type,host,port,username,password_enc,available_status,force_proxy,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, ...values.slice(0, 8), now, now).run();
  }
  if (Array.isArray(b.accountIds)) {
    await env.DB.prepare("DELETE FROM proxy_bindings WHERE proxy_id=?").bind(id).run();
    for (const accountId of b.accountIds) {
      await env.DB.prepare("INSERT INTO proxy_bindings(account_id,proxy_id) VALUES(?,?) ON CONFLICT(account_id) DO UPDATE SET proxy_id=excluded.proxy_id")
        .bind(String(accountId), id).run();
    }
  }
  return { id };
}

/** 备份里全部加密字段清单：导出检查与导入校验共用，避免漏验。 */
function backupEncryptedFields(b: any): { label: string; ciphertext: string; iv: string }[] {
  const out: { label: string; ciphertext: string; iv: string }[] = [];
  const add = (label: string, ciphertext: any, iv: any) => { if (ciphertext && iv) out.push({ label, ciphertext: String(ciphertext), iv: String(iv) }); };
  const addJson = (label: string, raw: any) => { try { const x = JSON.parse(String(raw)); add(label, x.ciphertext, x.iv); } catch { /* 明文旧值不验 */ } };
  for (const x of (b.accounts || [])) {
    add("账号「" + (x.name || x.id) + "」私钥", x.private_key_ciphertext, x.private_key_iv);
    add("账号「" + (x.name || x.id) + "」私钥口令", x.passphrase_ciphertext, x.passphrase_iv);
    if (x.proxy_url) addJson("账号「" + (x.name || x.id) + "」旧代理", x.proxy_url);
  }
  for (const x of (b.systemSecrets || [])) add("系统密钥 " + x.key, x.ciphertext, x.iv);
  for (const x of (b.proxies || [])) if (x.password_enc) addJson("代理「" + (x.name || x.host) + "」密码", x.password_enc);
  for (const x of (b.sshConnections || [])) {
    add("SSH「" + (x.name || x.host) + "」密码/私钥", x.secret_ciphertext, x.secret_iv);
    add("SSH「" + (x.name || x.host) + "」私钥口令", x.passphrase_ciphertext, x.passphrase_iv);
  }
  for (const x of (b.tasks || [])) {
    try { const pl = JSON.parse(x.payload_json || "{}"); if (pl.rootPasswordEnc) add("任务「" + (x.name || x.id) + "」root 密码", pl.rootPasswordEnc.ciphertext, pl.rootPasswordEnc.iv); } catch { /* payload 非 JSON 在导入校验处处理 */ }
  }
  return out;
}
/** 试解密备份全部加密字段，返回第一个失败的字段名，全部通过返回 null。 */
async function backupDecryptCheck(env: FeatureEnv, b: any): Promise<string | null> {
  for (const f of backupEncryptedFields(b)) {
    try { await unseal(env, f.ciphertext, f.iv); } catch { return f.label; }
  }
  return null;
}
/** 明文备份：把全部加密字段解成明文字段，恢复时用目标面板密钥重新加密，不依赖原密钥。 */
async function backupToPlain(env: FeatureEnv, b: any) {
  const dec = async (c: any, iv: any) => (c && iv) ? await unseal(env, c, iv) : null;
  const decJson = async (raw: any) => { try { const x = JSON.parse(String(raw)); return x.ciphertext ? await unseal(env, x.ciphertext, x.iv) : String(raw); } catch { return String(raw); } };
  for (const x of b.accounts) {
    x.private_key_plain = await dec(x.private_key_ciphertext, x.private_key_iv);
    x.passphrase_plain = await dec(x.passphrase_ciphertext, x.passphrase_iv);
    x.proxy_url_plain = x.proxy_url ? await decJson(x.proxy_url) : null;
    delete x.private_key_ciphertext; delete x.private_key_iv; delete x.passphrase_ciphertext; delete x.passphrase_iv; delete x.proxy_url;
  }
  for (const x of b.systemSecrets) { x.value_plain = await dec(x.ciphertext, x.iv); delete x.ciphertext; delete x.iv; }
  for (const x of b.proxies) { x.password_plain = x.password_enc ? await decJson(x.password_enc) : null; delete x.password_enc; }
  for (const x of b.sshConnections) {
    x.secret_plain = await dec(x.secret_ciphertext, x.secret_iv);
    x.passphrase_plain = await dec(x.passphrase_ciphertext, x.passphrase_iv);
    delete x.secret_ciphertext; delete x.secret_iv; delete x.passphrase_ciphertext; delete x.passphrase_iv;
  }
  for (const x of b.tasks) {
    try { const pl = JSON.parse(x.payload_json || "{}"); if (pl.rootPasswordEnc) { pl.rootPassword = await unseal(env, pl.rootPasswordEnc.ciphertext, pl.rootPasswordEnc.iv); delete pl.rootPasswordEnc; x.payload_json = JSON.stringify(pl); } } catch { /* 原样保留 */ }
  }
  b.format = "ounerk-backup-plain-v1";
  return b;
}
/** 明文备份导入：用当前面板密钥把明文字段重新加密成标准密文字段。 */
async function backupFromPlain(env: FeatureEnv, b: any) {
  const enc = async (v: any) => v ? await seal(env, String(v)) : null;
  for (const x of b.accounts) {
    const k = await enc(x.private_key_plain); x.private_key_ciphertext = k?.ciphertext; x.private_key_iv = k?.iv;
    const pp = await enc(x.passphrase_plain); x.passphrase_ciphertext = pp?.ciphertext || null; x.passphrase_iv = pp?.iv || null;
    const pu = await enc(x.proxy_url_plain); x.proxy_url = pu ? JSON.stringify(pu) : null;
    delete x.private_key_plain; delete x.passphrase_plain; delete x.proxy_url_plain;
  }
  for (const x of b.systemSecrets) { const v = await enc(x.value_plain); x.ciphertext = v?.ciphertext; x.iv = v?.iv; delete x.value_plain; }
  for (const x of b.proxies) { const v = await enc(x.password_plain); x.password_enc = v ? JSON.stringify(v) : null; delete x.password_plain; }
  for (const x of b.sshConnections) {
    const sec = await enc(x.secret_plain); x.secret_ciphertext = sec?.ciphertext || null; x.secret_iv = sec?.iv || null;
    const pp = await enc(x.passphrase_plain); x.passphrase_ciphertext = pp?.ciphertext || null; x.passphrase_iv = pp?.iv || null;
    delete x.secret_plain; delete x.passphrase_plain;
  }
  for (const x of b.tasks) {
    try { const pl = JSON.parse(x.payload_json || "{}"); if (pl.rootPassword) { pl.rootPasswordEnc = await seal(env, String(pl.rootPassword)); delete pl.rootPassword; x.payload_json = JSON.stringify(pl); } } catch { /* 原样保留 */ }
  }
  b.format = "ounerk-backup-v1";
  return b;
}

export async function handleOciFeatures(req: Request, env: FeatureEnv): Promise<Response | null> {
  const u = new URL(req.url);
  try {
    /* ---- 代理配置（参照 oci-start /vpnProxy） ---- */
    if (u.pathname === "/api/proxies" && req.method === "GET") return fjson({ items: await proxyRows(env) });
    if (u.pathname === "/api/proxies/test-all" && req.method === "POST") {
      const rows = await proxyRows(env);
      const results = [];
      for (const r of rows) {
        const row = await env.DB.prepare("SELECT * FROM proxy_records WHERE id=?").bind(r.id).first<ProxyRow>();
        const probe = await probeProxy(await proxyUrlOf(env, row!));
        await env.DB.prepare("UPDATE proxy_records SET available_status=?,updated_at=? WHERE id=?").bind(probe.connected ? 1 : 0, nowSec(), r.id).run();
        results.push({ id: r.id, connected: probe.connected, elapsedMs: probe.elapsedMs, error: probe.error || null });
      }
      return fjson({ total: results.length, successCount: results.filter((x) => x.connected).length, results });
    }
    if (u.pathname === "/api/proxies" && req.method === "POST") {
      const b = await req.json() as any;
      const saved = await saveProxy(env, null, b);
      if ("error" in saved) return fjson(saved, 400);
      await audit(env, "PROXY_CREATE", saved.id, { name: b.name, type: b.type, host: b.host });
      return fjson({ ok: true, id: saved.id }, 201);
    }
    const pm = u.pathname.match(/^\/api\/proxies\/([a-f0-9]+)(?:\/(test|password|force))?$/);
    if (pm) {
      const pid = pm[1]!, sub = pm[2] || "";
      const row = await env.DB.prepare("SELECT * FROM proxy_records WHERE id=?").bind(pid).first<ProxyRow>();
      if (!row) return fjson({ error: "代理不存在" }, 404);
      if (!sub && req.method === "PATCH") {
        const b = await req.json() as any;
        const saved = await saveProxy(env, row, b);
        if ("error" in saved) return fjson(saved, 400);
        await audit(env, "PROXY_UPDATE", pid, { name: b.name, type: b.type, host: b.host });
        return fjson({ ok: true });
      }
      if (!sub && req.method === "DELETE") {
        await env.DB.batch([
          env.DB.prepare("DELETE FROM proxy_bindings WHERE proxy_id=?").bind(pid),
          env.DB.prepare("DELETE FROM proxy_records WHERE id=?").bind(pid)
        ]);
        await audit(env, "PROXY_DELETE", pid, { host: row.host });
        return fjson({ ok: true });
      }
      if (sub === "test" && req.method === "POST") {
        const probe = await probeProxy(await proxyUrlOf(env, row));
        await env.DB.prepare("UPDATE proxy_records SET available_status=?,updated_at=? WHERE id=?").bind(probe.connected ? 1 : 0, nowSec(), pid).run();
        return fjson({ connected: probe.connected, elapsedMs: probe.elapsedMs, error: probe.error || null, availableStatus: probe.connected ? 1 : 0 });
      }
      if (sub === "password" && req.method === "GET") return fjson({ password: await proxyPassword(env, row) });
      if (sub === "force" && req.method === "POST") {
        const b = await req.json() as any;
        await env.DB.prepare("UPDATE proxy_records SET force_proxy=?,updated_at=? WHERE id=?").bind(b.forceProxy ? 1 : 0, nowSec(), pid).run();
        return fjson({ ok: true, forceProxy: b.forceProxy ? 1 : 0 });
      }
    }
    if (u.pathname === "/api/accounts" && req.method === "GET") { await migrateLegacyAccount(env); return fjson({ items: await accountRows(env) }); }
    if (u.pathname === "/api/accounts/test-all" && req.method === "POST") {
      await migrateLegacyAccount(env);
      const rows = (await env.DB.prepare("SELECT id,name FROM oci_accounts ORDER BY (sort_order IS NULL), sort_order ASC, created_at ASC").all<any>()).results || [];
      const results = [];
      for (const r of rows) {
        try {
          const c = await readAccount(env, r.id);
          if (!c) { results.push({ id: r.id, name: r.name, ok: false, error: "账号不存在" }); continue; }
          const t = await testAccount(env, r.id, c);
          results.push({ id: r.id, name: r.name, ok: t.ok, error: t.error || null });
        } catch (e) {
          const message = errText(e), checkedAt = nowSec();
          await env.DB.prepare("UPDATE oci_accounts SET status='invalid',last_error=?,last_checked_at=?,updated_at=? WHERE id=?").bind(message.slice(0, 500), checkedAt, checkedAt, r.id).run();
          results.push({ id: r.id, name: r.name, ok: false, error: message });
        }
      }
      await audit(env, "OCI_ACCOUNT_TEST_ALL", null, { total: results.length, valid: results.filter((x) => x.ok).length });
      return fjson({ total: results.length, validCount: results.filter((x) => x.ok).length, invalidCount: results.filter((x) => !x.ok).length, results });
    }
    if (u.pathname === "/api/accounts/order" && req.method === "POST") {
      const b = await req.json() as any;
      const ids = Array.isArray(b.ids) ? b.ids.map(String) : [];
      for (let i = 0; i < ids.length; i++) await env.DB.prepare("UPDATE oci_accounts SET sort_order=? WHERE id=?").bind(i, ids[i]).run();
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/accounts" && req.method === "POST") {
      const b = await req.json() as any;
      const name = String(b.name || "").trim();
      const region = String(b.region || "").trim();
      let privateKey = String(b.privateKey || "").trim();
      if (/BEGIN ENCRYPTED PRIVATE KEY/.test(privateKey)) {
        try { privateKey = await decryptEncryptedPkcs8(privateKey, String(b.passphrase || "")); }
        catch (e) { return fjson({ error: e instanceof Error ? e.message : "加密私钥解密失败。" }, 400); }
      }
      if (!name || !b.tenancyOCID || !b.userOCID || !b.fingerprint || !/^[a-z0-9-]+$/.test(region) || !privateKey.includes("-----BEGIN"))
        return fjson({ error: "账号名称、OCI OCID、Fingerprint、Region、Compartment 和 PEM 私钥必须完整填写" }, 400);
      try { await crypto.subtle.importKey("pkcs8", pkcs8(privateKey) as unknown as BufferSource, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]); }
      catch (e) { return fjson({ error: e instanceof Error ? e.message : "RSA 私钥解析失败，请检查 PEM 格式及密钥完整性。" }, 400); }
      const id = hexid();
      const encrypted = await seal(env, privateKey);
      const now = nowSec();
      await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, name, b.tenancyOCID, b.userOCID, b.fingerprint, region, b.compartmentOCID || b.tenancyOCID, encrypted.ciphertext, encrypted.iv, now, now).run();
      const proxyErr = await applyAccountProxy(env, id, b);
      if (proxyErr) return fjson({ error: "账号已创建，但代理设置失败：" + proxyErr.error, id }, 400);
      await audit(env, "OCI_ACCOUNT_CREATE", id, { name, region });
      return fjson({ ok: true, id }, 201);
    }
    const am = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)(?:\/(.*))?$/);
    if (am) {
      const id = am[1]!, action = am[2] || "";
      let c: AccountConfig | null = null, readErr = "";
      try { c = await readAccount(env, id); } catch (e) { readErr = errText(e); }
      if (!c && !readErr) return fjson({ error: "OCI 配置不存在" }, 404);
      if (!c && action === "test" && req.method === "POST") {
        const checkedAt = nowSec();
        await env.DB.prepare("UPDATE oci_accounts SET status='invalid',last_error=?,last_checked_at=?,updated_at=? WHERE id=?").bind(readErr.slice(0, 500), checkedAt, checkedAt, id).run();
        return fjson({ error: readErr }, 502);
      }
      if (!c && action && action !== "plan-type") return fjson({ error: readErr || "OCI 配置不存在" }, 502);
      c = c as AccountConfig;
      if (!action && req.method === "GET") {
        const rows = await accountRows(env);
        return fjson({ item: rows.find((x: any) => x.id === id) });
      }
      if (!action && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM oci_accounts WHERE id=?").bind(id).run();
        await env.DB.prepare("DELETE FROM client_profiles WHERE account_id=?").bind(id).run();
        await audit(env, "OCI_ACCOUNT_DELETE", id, {});
        return fjson({ ok: true });
      }
      if (!action && req.method === "PATCH") {
        const b = await req.json() as any;
        // 先解密验证私钥，成功才保存任何字段，避免口令错误时部分保存
        let sealedKey: { ciphertext: string; iv: string } | null = null;
        if (b.privateKey) {
          let pk = String(b.privateKey);
          if (/BEGIN ENCRYPTED PRIVATE KEY/.test(pk)) {
            try { pk = await decryptEncryptedPkcs8(pk, String(b.passphrase || "")); }
            catch (e) { return fjson({ error: e instanceof Error ? e.message : "加密私钥解密失败。" }, 400); }
          }
          try { await crypto.subtle.importKey("pkcs8", pkcs8(pk) as unknown as BufferSource, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]); }
          catch (e) { return fjson({ error: e instanceof Error ? e.message : "RSA 私钥解析失败，请检查 PEM 格式及密钥完整性。" }, 400); }
          sealedKey = await seal(env, pk);
        }
        await env.DB.prepare("UPDATE oci_accounts SET name=COALESCE(?,name),region=COALESCE(?,region),compartment_ocid=COALESCE(?,compartment_ocid),tenancy_ocid=COALESCE(?,tenancy_ocid),user_ocid=COALESCE(?,user_ocid),fingerprint=COALESCE(?,fingerprint),updated_at=? WHERE id=?")
          .bind(b.name || null, b.region || null, b.compartmentOCID || null, b.tenancyOCID || null, b.userOCID || null, b.fingerprint || null, nowSec(), id).run();
        if (sealedKey) {
          await env.DB.prepare("UPDATE oci_accounts SET private_key_ciphertext=?,private_key_iv=?,updated_at=? WHERE id=?")
            .bind(sealedKey.ciphertext, sealedKey.iv, nowSec(), id).run();
        }
        const proxyErr = await applyAccountProxy(env, id, b);
        if (proxyErr) return fjson(proxyErr, 400);
        await audit(env, "OCI_ACCOUNT_UPDATE", id, { name: b.name, region: b.region });
        return fjson({ ok: true });
      }
      if (action === "plan-type" && req.method === "POST") {
        const b = await req.json() as any;
        const plan = String(b.planType || "");
        if (!["free", "paid", "trial", "unknown"].includes(plan)) return fjson({ error: "套餐类型无效" }, 400);
        await env.DB.prepare("UPDATE oci_accounts SET plan_type=?,updated_at=? WHERE id=?").bind(plan, nowSec(), id).run();
        return fjson({ ok: true, planType: plan });
      }
      if (action === "compartments" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/compartments?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&accessLevel=ACCESSIBLE&compartmentIdInSubtree=true&limit=100", undefined, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "regions" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/tenancies/" + encodeURIComponent(c.tenancyOCID) + "/regionSubscriptions", undefined, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "batch-launch" && req.method === "POST") {
        const b = await req.json() as any;
        const count = Math.max(1, Math.min(20, Number(b.targetCount) || 1));
        if (!b.availabilityDomain || !b.shape || !b.imageId || !b.subnetId) return fjson({ error: "可用域、Shape、镜像和子网必填" }, 400);
        const taskId = hexid(), now = nowSec();
        const payload = { availabilityDomain: b.availabilityDomain, shape: b.shape, imageId: b.imageId, subnetId: b.subnetId, displayName: b.displayName, ocpus: b.ocpus, memoryInGBs: b.memoryInGBs, bootVolumeSizeInGBs: b.bootVolumeSizeInGBs, sshPublicKey: b.sshPublicKey, assignPublicIp: b.assignPublicIp, assignIpv6: b.assignIpv6, rootPassword: b.rootPassword };
        await sealLaunchPayload(env, payload);
        await env.DB.prepare("INSERT INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,interval_sec,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
          .bind(taskId, id, "launch", "running", "批量开机 " + count + " 台", JSON.stringify(payload), count, Math.max(30, Number(b.intervalSec) || 60), now, now, now).run();
        await writeTaskLog(env, taskId, id, "info", "批量开机任务已创建，目标数量 " + count);
        return fjson({ ok: true, taskId, targetCount: count }, 202);
      }
      if (action === "test" && req.method === "POST") {
        const t = await testAccount(env, id, c);
        if (!t.ok) return fjson({ error: t.error }, 502);
        return fjson({ ok: true, message: "OCI API 签名认证成功", checkedAt: nowSec() });
      }
      if (action === "detect-plan" && req.method === "POST") {
        try {
          const cur = await env.DB.prepare("SELECT plan_type FROM oci_accounts WHERE id=?").bind(id).first<{ plan_type: string | null }>();
          const info = await detectAndStore(env, id, c, cur?.plan_type ?? null);
          await audit(env, "OCI_ACCOUNT_DETECT_PLAN", id, { plan: info.planRaw, accountType: info.accountType });
          return fjson({ ok: true, ...info, planType: info.appliedPlan });
        } catch (e) { return fjson({ error: e instanceof Error ? e.message : "识别失败" }, 502); }
      }
      if (action === "instances" && req.method === "POST") {
        const b = await req.json() as any;
        if (!b.displayName) return fjson({ error: "实例名称必填" }, 400);
        try {
          // availabilityDomain 为 __ALL__ 时按顺序轮询全部可用域；指定单个 AD 时只试该 AD。
          const ads = await resolveLaunchAds(env, c, b.availabilityDomain, b.subnetId);
          const freshImage = await resolveFreshImage(env, c, b);
          const launched = await launchAcrossAds(env, c, freshImage ? { ...b, imageId: freshImage } : b, "Ounerk-instance", ads);
          await audit(env, "INSTANCE_CREATE", launched.item.id, { shape: b.shape, displayName: b.displayName, availabilityDomain: launched.adName });
          return fjson({ item: launched.item, availabilityDomain: launched.adName }, 202);
        } catch (e) { return fjson({ error: errText(e) }, 502); }
      }
      if (action === "instances" && req.method === "GET") {
        const items = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100");
        return fjson({ items });
      }
      if (action === "launch-options" && req.method === "GET") {
        const [ads, shapes, images, subnets] = await Promise.all([
          // Availability Domains are served by Identity, not Compute (iaas).
          listAll(c, "/20160918/availabilityDomains?compartmentId=" + encodeURIComponent(c.tenancyOCID), "identity"),
          listAll(c, "/20160918/shapes?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/images?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100"),
          listAll(c, "/20160918/subnets?compartmentId=" + encodeURIComponent(c.compartmentOCID))
        ]);
        return fjson({ availabilityDomains: ads, shapes, images, subnets });
      }
      if (action === "network" && req.method === "GET") {
        const [vcns, subnets, securityLists, vnicAttachments, reservedIps] = await Promise.all([
          listAll(c, "/20160918/vcns?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/subnets?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/securityLists?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID))
        ]);
        return fjson({ vcns, subnets, securityLists, vnicAttachments, publicIps: reservedIps });
      }
      if (action === "vcns" && req.method === "POST") {
        const b = await req.json() as any;
        if (!b.cidrBlock || !b.displayName) return fjson({ error: "VCN 名称和 CIDR 必填" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/vcns", JSON.stringify({
          compartmentId: c.compartmentOCID, displayName: b.displayName, cidrBlock: b.cidrBlock, dnsLabel: b.dnsLabel || undefined
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VCN_CREATE", JSON.parse(x.text).id, { cidrBlock: b.cidrBlock });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "subnets" && req.method === "POST") {
        const b = await req.json() as any;
        if (!b.vcnId || !b.cidrBlock || !b.displayName) return fjson({ error: "VCN、子网名称和 CIDR 必填" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/subnets", JSON.stringify({
          compartmentId: c.compartmentOCID, vcnId: b.vcnId, displayName: b.displayName, cidrBlock: b.cidrBlock,
          routeTableId: b.routeTableId, securityListIds: b.securityListIds || [], dhcpOptionsId: b.dhcpOptionsId,
          prohibitPublicIpOnVnic: b.prohibitPublicIpOnVnic === true
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "SUBNET_CREATE", JSON.parse(x.text).id, { cidrBlock: b.cidrBlock });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      const deleteNet = action.match(/^(vcns|subnets)\/(ocid1\.(?:vcn|subnet)\.[^/]+)$/);
      if (deleteNet && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "删除网络资源需要 confirm=true 二次确认" }, 400);
        const path = deleteNet[1] === "vcns" ? "/20160918/vcns/" : "/20160918/subnets/";
        const x = await signedRequest(c, "DELETE", path + encodeURIComponent(deleteNet[2]!));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, deleteNet[1] === "vcns" ? "VCN_DELETE" : "SUBNET_DELETE", deleteNet[2]!, {});
        return fjson({ ok: true }, 202);
      }
      if (action === "volumes" && req.method === "GET") {
        const [volumes, boots, attachments] = await Promise.all([
          listAll(c, "/20160918/volumes?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/bootVolumes?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/volumeAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID))
        ]);
        return fjson({ volumes, bootVolumes: boots, attachments });
      }
      if (action === "reserved-ip-cidrs" && req.method === "GET") {
        const ranges = await fetch("https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json", {
          headers: { accept: "application/json" }
        });
        if (!ranges.ok) return fjson({ error: "读取 OCI 官方公网网段失败：HTTP " + ranges.status }, 502);
        const data = await ranges.json() as any;
        const items = parseOciCidrs(data, c.region)
          .filter(x => x.cidr.includes("."))
          .map(x => ({ cidr: x.cidr }));
        if (!items.length) return fjson({ error: "OCI 官方网段列表中没有当前区域 " + c.region + " 的可用 IPv4 网段" }, 404);
        return fjson({ region: c.region, updatedAt: data.last_updated_timestamp || null, items });
      }
      if (action === "reserved-ips" && req.method === "GET") {
        return fjson({ items: await listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID)) });
      }
      if (action === "reserved-ips" && req.method === "POST") {
        const b = await req.json() as any;
        const targetCidr = String(b.targetCidr || "").trim();
        const displayName = String(b.displayName || "Ounerk-reserved").slice(0, 100);
        if (!targetCidr) {
          const x = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
            compartmentId: c.compartmentOCID, lifetime: "RESERVED", displayName
          }));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          const item = JSON.parse(x.text);
          await audit(env, "RESERVED_IP_CREATE", item.id, { ip: item.ipAddress });
          return fjson({ item, attempts: 1, matched: true }, 201);
        }
        const [base, bitsRaw] = targetCidr.split("/");
        const bits = Number(bitsRaw);
        if (ipv4ToInt(base || "") === null || !Number.isInteger(bits) || bits < 0 || bits > 32 || !/^\d{1,3}(\.\d{1,3}){3}\/\d{1,2}$/.test(targetCidr))
          return fjson({ error: "目标网段格式无效，请选择 OCI 提供的 IPv4 CIDR" }, 400);
        const maxAttempts = Math.max(1, Math.min(50, Math.floor(Number(b.maxAttempts) || 20)));
        let lastIp = "";
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
          const made = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
            compartmentId: c.compartmentOCID, lifetime: "RESERVED", displayName
          }));
          if (!made.response.ok) {
            if ((made.response.status === 409 || made.response.status === 429) && attempt < maxAttempts) {
              await sleepMs(3000);
              continue;
            }
            return fjson({ error: "OCI 创建预留 IP 失败（第 " + attempt + " 次）：" + made.response.status + " " + made.text.slice(0, 400) }, 502);
          }
          const item = JSON.parse(made.text);
          lastIp = String(item.ipAddress || "");
          if (inCidrs(lastIp, [targetCidr])) {
            await audit(env, "RESERVED_IP_CREATE", item.id, { ip: lastIp, targetCidr, attempts: attempt });
            return fjson({ item, targetCidr, attempts: attempt, matched: true }, 201);
          }
          // 只清理由本次请求刚创建、仍未绑定的 RESERVED IP；绝不触碰已有预留 IP。
          if (item.id && String(item.lifetime).toUpperCase() === "RESERVED" && !item.privateIpId) {
            const removed = await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(item.id));
            if (!removed.response.ok && removed.response.status !== 404) {
              return fjson({ error: "第 " + attempt + " 次分配到 " + lastIp + "（不在 " + targetCidr + "），但自动清理失败：" + removed.response.status + " " + removed.text.slice(0, 300) + "；请在预留 IP 列表确认并清理该 IP" }, 502);
            }
            await audit(env, "RESERVED_IP_CIDR_REJECT", item.id, { ip: lastIp, targetCidr, attempt, deleted: true });
          } else {
            return fjson({ error: "OCI 返回的 IP 状态异常，未自动删除以避免误删：" + lastIp }, 502);
          }
          if (attempt < maxAttempts) await sleepMs(1500);
        }
        return fjson({ error: "已尝试 " + maxAttempts + " 次，仍未分配到目标网段 " + targetCidr + "；不匹配的本次新建 IP 均已自动删除。最后一次分配：" + (lastIp || "未知") }, 409);
      }
      const rip = action.match(/^reserved-ips\/(ocid1\.publicip\.[^/]+)$/);
      if (rip && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "删除预留 IP 需要 confirm=true 二次确认" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(rip[1]!));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "RESERVED_IP_DELETE", rip[1]!, {});
        return fjson({ ok: true });
      }
      if (rip && req.method === "POST") {
        const b = await req.json() as any;
        if (!b.privateIpId) return fjson({ error: "缺少目标 privateIpId" }, 400);
        const x = await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(rip[1]!), JSON.stringify({ privateIpId: b.privateIpId }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "RESERVED_IP_ATTACH", rip[1]!, { privateIpId: b.privateIpId });
        return fjson({ item: JSON.parse(x.text) });
      }
      if (action === "volume-attachments" && req.method === "POST") {
        const b = await req.json() as any;
        if (!b.instanceId || !b.volumeId) return fjson({ error: "instanceId 和 volumeId 必填" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/volumeAttachments", JSON.stringify({
          instanceId: b.instanceId, volumeId: b.volumeId, type: b.type || "iscsi", displayName: b.displayName || "Ounerk-volume"
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        const item = JSON.parse(x.text); await audit(env, "VOLUME_ATTACH", item.id, { instanceId: b.instanceId, volumeId: b.volumeId });
        return fjson({ item }, 202);
      }
      if (action === "volume-attachments" && req.method === "DELETE") {
        const aid = u.searchParams.get("attachmentId") || "";
        if (!aid.startsWith("ocid1.volumeattachment.")) return fjson({ error: "volume attachment OCID 无效" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/volumeAttachments/" + encodeURIComponent(aid));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VOLUME_DETACH", aid, {});
        return fjson({ ok: true }, 202);
      }
      const vm = action.match(/^(volumes|boot-volumes)\/(ocid1\.(?:volume|bootvolume)\.[^/]+)$/);
      if (vm && req.method === "PATCH") {
        const b = await req.json() as any, boot = vm[1] === "boot-volumes";
        const path = boot ? "/20160918/bootVolumes/" : "/20160918/volumes/";
        const body: any = {};
        if (Number(b.sizeInGBs) > 0) body.sizeInGBs = Number(b.sizeInGBs);
        if (Number(b.vpusPerGB) >= 0) body.vpusPerGB = Number(b.vpusPerGB);
        if (!Object.keys(body).length) return fjson({ error: "请填写扩容容量或 VPU" }, 400);
        const x = await signedRequest(c, "PUT", path + encodeURIComponent(vm[2]!), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, boot ? "BOOT_VOLUME_UPDATE" : "VOLUME_UPDATE", vm[2]!, body);
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      if (vm && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "删除卷需要 confirm=true 二次确认" }, 400);
        const path = vm[1] === "boot-volumes" ? "/20160918/bootVolumes/" : "/20160918/volumes/";
        const x = await signedRequest(c, "DELETE", path + encodeURIComponent(vm[2]!));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, vm[1] === "boot-volumes" ? "BOOT_VOLUME_DELETE" : "VOLUME_DELETE", vm[2]!, {});
        return fjson({ ok: true }, 202);
      }
      const vnicRoute = action.match(/^instances\/(ocid1\.instance\.[^/]+)\/vnics(?:\/(ocid1\.vnicattachment\.[^/]+))?$/);
      if (vnicRoute && req.method === "GET" && !vnicRoute[2]) {
        const items = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(vnicRoute[1]!));
        return fjson({ items });
      }
      if (vnicRoute && req.method === "POST" && !vnicRoute[2]) {
        const b = await req.json() as any;
        if (!b.subnetId) return fjson({ error: "请先选择子网" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/vnicAttachments", JSON.stringify({
          instanceId: vnicRoute[1], createVnicDetails: { subnetId: b.subnetId, assignPublicIp: b.assignPublicIp !== false, displayName: b.displayName || "Ounerk-VNIC" }
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_ATTACH", vnicRoute[1]!, { subnetId: b.subnetId });
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      if (vnicRoute && req.method === "PATCH" && vnicRoute[2]) {
        const b = await req.json() as any;
        if (!b.vnicId) return fjson({ error: "修改 VNIC 需要 vnicId" }, 400);
        const body: any = {};
        if (b.displayName) body.displayName = b.displayName;
        if (b.hostnameLabel) body.hostnameLabel = b.hostnameLabel;
        if (b.skipSourceDestCheck !== undefined) body.skipSourceDestCheck = !!b.skipSourceDestCheck;
        const x = await signedRequest(c, "PUT", "/20160918/vnics/" + encodeURIComponent(b.vnicId), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_UPDATE", b.vnicId, body);
        return fjson({ item: JSON.parse(x.text) });
      }
      if (vnicRoute && req.method === "DELETE" && vnicRoute[2]) {
        const x = await signedRequest(c, "DELETE", "/20160918/vnicAttachments/" + encodeURIComponent(vnicRoute[2]!));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_DETACH", vnicRoute[2]!, {});
        return fjson({ ok: true }, 202);
      }
      const sec = action.match(/^security-lists\/(ocid1\.securitylist\.[^/]+)$/);
      if (sec && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/securityLists/" + encodeURIComponent(sec[1]!));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ item: JSON.parse(x.text) });
      }
      if (sec && req.method === "PATCH") {
        const b = await req.json() as any;
        const current = await signedRequest(c, "GET", "/20160918/securityLists/" + encodeURIComponent(sec[1]!));
        if (!current.response.ok) return fjson({ error: "读取安全列表失败：" + current.response.status }, 502);
        const old = JSON.parse(current.text);
        const body = {
          displayName: b.displayName || old.displayName,
          ingressSecurityRules: Array.isArray(b.ingressSecurityRules) ? b.ingressSecurityRules : old.ingressSecurityRules,
          egressSecurityRules: Array.isArray(b.egressSecurityRules) ? b.egressSecurityRules : old.egressSecurityRules
        };
        const x = await signedRequest(c, "PUT", "/20160918/securityLists/" + encodeURIComponent(sec[1]!), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "SECURITY_LIST_UPDATE", sec[1]!, { ingress: body.ingressSecurityRules.length, egress: body.egressSecurityRules.length });
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      const userRoute = action.match(/^iam\/users\/(ocid1\.user\.[^/]+)$/);
      if (userRoute && req.method === "PATCH") {
        const b = await req.json() as any;
        const x = await signedRequest(await identityWriteAccount(env, c), "PUT", "/20160918/users/" + encodeURIComponent(userRoute[1]!), JSON.stringify({
          email: b.email, description: b.description, freeformTags: b.freeformTags
        }), "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_UPDATE", userRoute[1]!, { emailChanged: !!b.email });
        return fjson({ item: JSON.parse(x.text) });
      }
      if (userRoute && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "删除 IAM 用户需要 confirm=true 二次确认" }, 400);
        const x = await signedRequest(await identityWriteAccount(env, c), "DELETE", "/20160918/users/" + encodeURIComponent(userRoute[1]!), undefined, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_DELETE", userRoute[1]!, {});
        return fjson({ ok: true }, 202);
      }
      const iid = action.match(/^instances\/(ocid1\.instance\.[^/]+)(?:\/(.*))?$/);
      if (iid) {
        const instanceId = decodeURIComponent(iid[1]!), sub = iid[2] || "";
        if (!sub && req.method === "GET") {
          const x = await signedRequest(c, "GET", "/20160918/instances/" + encodeURIComponent(instanceId));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          return fjson({ item: JSON.parse(x.text) });
        }
        if (sub === "ips" && req.method === "GET") {
          const vnic = await getInstanceVnic(c, instanceId), v = vnic.vnic || vnic;
          const [privateIps, publicIps, ipv6] = await Promise.all([
            listAll(c, "/20160918/privateIps?vnicId=" + encodeURIComponent(v.id)),
            listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID)),
            listAll(c, "/20160918/ipv6?vnicId=" + encodeURIComponent(v.id))
          ]);
          return fjson({ vnic: v, privateIps, publicIps: publicIps.filter((x: any) => privateIps.some((p: any) => p.id === x.privateIpId)), ipv6 });
        }
        if (sub === "rename" && req.method === "PATCH") {
          const b = await req.json() as any, name = String(b.displayName || "").trim();
          if (!name) return fjson({ error: "实例名称不能为空" }, 400);
          const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(instanceId), JSON.stringify({ displayName: name.slice(0, 100) }));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_RENAME", instanceId, { displayName: name });
          return fjson({ item: JSON.parse(x.text) });
        }
        if (sub === "action" && req.method === "POST") {
          const b = await req.json() as any;
          if (!["START", "STOP", "SOFTRESET", "RESET"].includes(b.action)) return fjson({ error: "不支持的实例操作" }, 400);
          const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(instanceId) + "?action=" + b.action, "");
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_" + b.action, instanceId, {});
          return fjson({ ok: true }, 202);
        }
        if (sub === "spec" && req.method === "PATCH") {
          const b = await req.json() as any;
          const body: any = {};
          if (b.shape) body.shape = b.shape;
          if (b.ocpus || b.memoryInGBs) body.shapeConfig = { ocpus: Number(b.ocpus), memoryInGBs: Number(b.memoryInGBs) };
          if (!Object.keys(body).length) return fjson({ error: "请填写目标 Shape 或 CPU/内存" }, 400);
          const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(instanceId), JSON.stringify(body));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_RESIZE", instanceId, body);
          return fjson({ ok: true, item: JSON.parse(x.text) }, 202);
        }
        if (sub === "terminate" && req.method === "POST") {
          const b = await req.json() as any;
          if (b.confirm !== true) return fjson({ error: "终止实例需要二次确认" }, 400);
          const preserve = b.preserveBootVolume !== false;
          const x = await signedRequest(c, "DELETE", "/20160918/instances/" + encodeURIComponent(instanceId) + "?preserveBootVolume=" + String(preserve));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_TERMINATE", instanceId, { preserveBootVolume: preserve });
          return fjson({ ok: true }, 202);
        }
        if (sub === "change-ip" && req.method === "POST") {
          const b = await req.json() as any;
          const r = await changeIPv4(env, c, instanceId, b.reservedIpId, b.cidrList, { maxTries: 2 });
          await audit(env, "INSTANCE_CHANGE_IPV4", instanceId, r);
          if (b.dnsRecord) {
            const token = await secretGet(env, "cloudflare.api_token");
            if (token) await syncDnsFromWorker(token, String(b.dnsRecord), r.ip, b.zoneId, !!b.proxied);
          }
          return fjson(r);
        }
        if (sub === "ipv6" && req.method === "POST") {
          const b = await req.json() as any;
          const r = await changeIPv6(c, instanceId, b.enabled !== false);
          await audit(env, "INSTANCE_IPV6", instanceId, { enabled: b.enabled !== false, count: r.ipv6.length });
          return fjson(r);
        }
      }
      if (action === "quotas" && req.method === "GET") {
        // 参照 oci-start：按服务查询，限额值 + 已用 / 可用（resourceAvailability），分页只对当前页逐条取可用量。
        const sp = u.searchParams;
        const service = (sp.get("service") || "compute").replace(/[^a-z0-9-]/gi, "");
        const page = Math.max(0, Math.floor(Number(sp.get("page")) || 0));
        const pageSize = [10, 20, 50].includes(Number(sp.get("pageSize"))) ? Number(sp.get("pageSize")) : 20;
        const tid = encodeURIComponent(c.tenancyOCID);
        const [defs, vals] = await Promise.all([
          listAll(c, "/20190729/limitDefinitions?compartmentId=" + tid + "&serviceName=" + service, "limits").catch(() => [] as any[]),
          listAll(c, "/20190729/limitValues?compartmentId=" + tid + "&serviceName=" + service, "limits")
        ]);
        const defMap = new Map(defs.map((d: any) => [d.name, d]));
        vals.sort((x: any, y: any) => String(x.name).localeCompare(String(y.name)) || String(x.availabilityDomain || "").localeCompare(String(y.availabilityDomain || "")));
        const slice = vals.slice(page * pageSize, page * pageSize + pageSize);
        const items: any[] = [];
        for (let i = 0; i < slice.length; i += 6) {
          items.push(...await Promise.all(slice.slice(i, i + 6).map(async (v: any) => {
            const total = Number(v.value ?? 0);
            const d: any = defMap.get(v.name) || {};
            let used: number | null = null, available: number | null = null;
            try {
              const q = "/20190729/services/" + encodeURIComponent(service) + "/limits/" + encodeURIComponent(v.name) + "/resourceAvailability?compartmentId=" + tid + (v.availabilityDomain ? "&availabilityDomain=" + encodeURIComponent(v.availabilityDomain) : "");
              const r = await signedRequest(c, "GET", q, undefined, "limits");
              if (r.response.ok) { const j = JSON.parse(r.text); used = j.used ?? null; available = j.available ?? (used != null ? Math.max(0, total - Number(used)) : null); }
            } catch { /* 个别限额不支持可用量查询，仅显示限额值 */ }
            return { name: v.name, description: d.description || "", scopeType: v.scopeType || d.scopeType || "", availabilityDomain: v.availabilityDomain || "", total, used, available };
          })));
        }
        return fjson({ service, region: c.region, page, pageSize, count: vals.length, hasNextPage: (page + 1) * pageSize < vals.length, items });
      }
      if (action === "tenant" && req.method === "GET") {
        const [tenant, regions, users] = await Promise.all([
          signedRequest(c, "GET", "/20160918/tenancies/" + encodeURIComponent(c.tenancyOCID), undefined, "identity"),
          signedRequest(c, "GET", "/20160918/tenancies/" + encodeURIComponent(c.tenancyOCID) + "/regionSubscriptions", undefined, "identity"),
          signedRequest(c, "GET", "/20160918/users?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&limit=100", undefined, "identity")
        ]);
        const errors = [tenant, regions, users].filter((x) => !x.response.ok)
          .map((x) => "OCI " + x.response.status + ": " + x.text.slice(0, 300));
        if (errors.length === 3) return fjson({ error: "租户信息加载失败：" + errors[0] }, 502);
        return fjson({
          tenancy: tenant.response.ok ? JSON.parse(tenant.text) : null,
          regions: regions.response.ok ? JSON.parse(regions.text) : [],
          users: users.response.ok ? JSON.parse(users.text) : [],
          errors
        });
      }
      if (action === "iam/users" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/users?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&limit=100", undefined, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "iam/users" && req.method === "POST") {
        const b = await req.json() as any;
        const name = String(b.name || "").trim(), email = String(b.email || "").trim();
        if (!name || !email) return fjson({ error: "用户名和邮箱必填" }, 400);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fjson({ error: "邮箱格式不正确" }, 400);
        const hc = await identityWriteAccount(env, c);
        const x = await signedRequest(hc, "POST", "/20160918/users", JSON.stringify({
          compartmentId: c.tenancyOCID, name, description: String(b.description || "").trim() || name, email
        }), "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        const item = JSON.parse(x.text);
        // 参照 oci-helper：勾选管理员时把新用户加入 Administrators 组（租户全部权限）。
        // 用户已创建成功后加组失败不回滚，返回 adminError 让前端明确提示，避免假成功。
        let admin = false, adminError: string | null = null;
        if (b.admin) {
          try {
            const g = await signedRequest(hc, "GET", "/20160918/groups?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&name=Administrators", undefined, "identity");
            const groups = g.response.ok ? JSON.parse(g.text) : [];
            const grp = (Array.isArray(groups) ? groups : []).find((v: any) => v.name === "Administrators");
            if (!grp) throw new Error("未找到 Administrators 组（OCI " + g.response.status + "）");
            const m = await signedRequest(hc, "POST", "/20160918/userGroupMemberships", JSON.stringify({ userId: item.id, groupId: grp.id }), "identity");
            if (!m.response.ok) throw new Error("OCI " + m.response.status + ": " + m.text.slice(0, 300));
            admin = true;
          } catch (e) { adminError = e instanceof Error ? e.message : String(e); }
        }
        await audit(env, "IAM_USER_CREATE", item.id || null, { name, email, admin, adminError });
        return fjson({ item, admin, adminError }, 201);
      }
      if (action === "serial-console" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/instanceConsoleConnections?compartmentId=" + encodeURIComponent(c.compartmentOCID), undefined);
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "serial-console" && req.method === "POST") {
        const b = await req.json() as any;
        if (!b.publicKey) return fjson({ error: "创建串行控制台连接需要 SSH 公钥" }, 400);
        // 先清理残留连接并等删除完成，否则 OCI 报 409 IncorrectState。
        await clearConsoleConnections(c, String(b.instanceId || ""));
        let x = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({
          instanceId: b.instanceId, publicKey: b.publicKey
        }));
        if (x.response.status === 409) {
          await clearConsoleConnections(c, String(b.instanceId || ""));
          x = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({
            instanceId: b.instanceId, publicKey: b.publicKey
          }));
        }
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "serial-console" && req.method === "DELETE") {
        const connectionId = u.searchParams.get("connectionId") || "";
        if (!connectionId) return fjson({ error: "缺少 connectionId" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(connectionId));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ ok: true });
      }
      return fjson({ error: "账号资源接口不存在" }, 404);
    }
    if (u.pathname === "/api/oci-cidrs" && req.method === "GET") {
      const region = u.searchParams.get("region") || "";
      try {
        const r = await fetch("https://docs.oracle.com/iaas/tools/public_ip_ranges.json", { cf: { cacheTtl: 3600, cacheEverything: true } } as any);
        if (!r.ok) return fjson({ error: "获取 OCI 官方 IP 段失败：" + r.status }, 502);
        const d = await r.json() as any;
        return fjson({ items: parseOciCidrs(d, region), updatedAt: d.last_updated_timestamp || "" });
      } catch (e) {
        return fjson({ error: "获取 OCI 官方 IP 段失败：" + errText(e) }, 502);
      }
    }
    if (u.pathname === "/api/monitoring/rules" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM monitoring_rules ORDER BY created_at DESC").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/monitoring/rules" && req.method === "POST") {
      const b = await req.json() as any;
      if (!await readAccount(env, String(b.accountId || ""))) return fjson({ error: "OCI Profile 不存在" }, 404);
      if (!["instance-health", "traffic-guard"].includes(b.ruleType)) return fjson({ error: "不支持的监控类型" }, 400);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO monitoring_rules(id,account_id,rule_type,enabled,threshold,action,settings_json,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)")
        .bind(id, b.accountId, b.ruleType, b.enabled === false ? 0 : 1, Number(b.threshold || 0), b.action || "notify", JSON.stringify(b.settings || {}), now, now).run();
      return fjson({ ok: true, id }, 201);
    }
    const mr = u.pathname.match(/^\/api\/monitoring\/rules\/([a-f0-9]+)$/);
    if (mr && req.method === "PATCH") {
      const b = await req.json() as any;
      await env.DB.prepare("UPDATE monitoring_rules SET enabled=COALESCE(?,enabled),threshold=COALESCE(?,threshold),action=COALESCE(?,action),settings_json=COALESCE(?,settings_json),updated_at=? WHERE id=?")
        .bind(b.enabled === undefined ? null : (b.enabled ? 1 : 0), b.threshold === undefined ? null : Number(b.threshold), b.action || null, b.settings === undefined ? null : JSON.stringify(b.settings), nowSec(), mr[1]!).run();
      return fjson({ ok: true });
    }
    if (mr && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM monitoring_rules WHERE id=?").bind(mr[1]!).run();
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/domains" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM domain_monitors ORDER BY domain").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/domains" && req.method === "POST") {
      const b = await req.json() as any, domain = String(b.domain || "").trim().toLowerCase();
      if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(domain)) return fjson({ error: "域名格式无效" }, 400);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO domain_monitors(id,domain,enabled,created_at,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(domain) DO UPDATE SET enabled=1,updated_at=excluded.updated_at")
        .bind(id, domain, 1, now, now).run();
      return fjson({ ok: true, id });
    }
    const dm = u.pathname.match(/^\/api\/domains\/([a-f0-9]+)$/);
    if (dm && req.method === "PATCH") {
      const b = await req.json() as any;
      await env.DB.prepare("UPDATE domain_monitors SET enabled=?,updated_at=? WHERE id=?").bind(b.enabled ? 1 : 0, nowSec(), dm[1]!).run();
      return fjson({ ok: true });
    }
    if (dm && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM domain_monitors WHERE id=?").bind(dm[1]!).run();
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/object-storage/namespace" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const x = await signedRequest(c, "GET", "/n/", undefined, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI Object Storage " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ namespace: x.text.replace(/"/g, "").trim() });
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const ns = u.searchParams.get("namespace") || "";
      if (!ns) return fjson({ error: "缺少 Object Storage namespace" }, 400);
      const x = await signedRequest(c, "GET", "/n/" + encodeURIComponent(ns) + "/b?compartmentId=" + encodeURIComponent(c.compartmentOCID), undefined, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ items: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "POST") {
      const b = await req.json() as any, c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      if (!b.namespace || !b.name) return fjson({ error: "namespace 和 Bucket 名称必填" }, 400);
      const x = await signedRequest(c, "POST", "/n/" + encodeURIComponent(b.namespace) + "/b", JSON.stringify({
        compartmentId: c.compartmentOCID, name: b.name, publicAccessType: b.publicAccessType || "NoPublicAccess",
        storageTier: b.storageTier || "Standard", versioning: b.versioning || "Disabled"
      }), "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await audit(env, "BUCKET_CREATE", b.name, { namespace: b.namespace });
      return fjson({ ok: true, item: x.text ? JSON.parse(x.text) : null }, 201);
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "DELETE") {
      if (u.searchParams.get("confirm") !== "true") return fjson({ error: "删除 Bucket 需要 confirm=true 二次确认" }, 400);
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "";
      if (!ns || !bucket) return fjson({ error: "缺少 namespace 或 bucket" }, 400);
      const x = await signedRequest(c, "DELETE", "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket), undefined, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await audit(env, "BUCKET_DELETE", bucket, { namespace: ns });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/object-storage/objects" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "";
      if (!ns || !bucket) return fjson({ error: "缺少 namespace 或 bucket" }, 400);
      const x = await signedRequest(c, "GET", "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o?limit=100", undefined, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ items: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "PUT") {
      const b = await req.json() as any, c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      if (!b.namespace || !b.bucket || !b.objectName || typeof b.dataBase64 !== "string") return fjson({ error: "namespace、bucket、objectName 和 dataBase64 必填" }, 400);
      const bytes = b64d(b.dataBase64);
      if (bytes.length > 4 * 1024 * 1024) return fjson({ error: "单次上传限制 4 MB，请分片上传大文件" }, 413);
      const path = "/n/" + encodeURIComponent(b.namespace) + "/b/" + encodeURIComponent(b.bucket) + "/o/" + encodeURIComponent(b.objectName);
      const x = await signedBinaryRequest(c, "PUT", path, bytes, "objectstorage", b.contentType || "application/octet-stream");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      await audit(env, "OBJECT_UPLOAD", String(b.objectName), { bucket: b.bucket, size: bytes.length });
      return fjson({ ok: true, size: bytes.length }, 201);
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "", name = u.searchParams.get("objectName") || "";
      if (!ns || !bucket || !name) return fjson({ error: "缺少 namespace、bucket 或 objectName" }, 400);
      const path = "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o/" + encodeURIComponent(name);
      const x = await signedBinaryRequest(c, "GET", path);
      if (x.bytes.length > 4 * 1024 * 1024) return fjson({ error: "单次下载限制 4 MB，请使用对象存储客户端下载大文件" }, 413);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      return fjson({ objectName: name, contentType: x.response.headers.get("content-type") || "application/octet-stream", dataBase64: b64e(x.bytes) });
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "DELETE") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile 不存在" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "", name = u.searchParams.get("objectName") || "";
      if (!ns || !bucket || !name) return fjson({ error: "缺少 namespace、bucket 或 objectName" }, 400);
      const path = "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o/" + encodeURIComponent(name);
      const x = await signedBinaryRequest(c, "DELETE", path);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      await audit(env, "OBJECT_DELETE", name, { bucket });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/system/totp" && req.method === "GET") {
      return fjson({ enabled: await isTotpEnabled(env), pending: !!(await secretGet(env, "totp.pending")) });
    }
    if (u.pathname === "/api/system/totp/generate" && req.method === "POST") {
      const secret = base32Encode(crypto.getRandomValues(new Uint8Array(20)));
      await secretPut(env, "totp.pending", secret);
      const uri = "otpauth://totp/Ounerk?secret=" + secret + "&issuer=Ounerk&algorithm=SHA1&digits=6&period=30";
      return fjson({ secret, otpauthUrl: uri });
    }
    if (u.pathname === "/api/system/totp/enable" && req.method === "POST") {
      const b = await req.json() as any;
      if (!await verifyTotp(env, String(b.code || ""), true)) return fjson({ error: "验证码不正确" }, 400);
      const secret = await secretGet(env, "totp.pending");
      if (!secret) return fjson({ error: "请先生成 TOTP 密钥" }, 400);
      await secretPut(env, "totp.active", secret);
      await env.DB.prepare("DELETE FROM system_secrets WHERE key='totp.pending'").run();
      return fjson({ ok: true, enabled: true });
    }
    if (u.pathname === "/api/system/totp/disable" && req.method === "POST") {
      const b = await req.json() as any;
      if (!await verifyTotp(env, String(b.code || ""))) return fjson({ error: "验证码不正确" }, 400);
      await env.DB.prepare("DELETE FROM system_secrets WHERE key IN ('totp.active','totp.pending')").run();
      return fjson({ ok: true, enabled: false });
    }
    if (u.pathname === "/api/system/secrets" && req.method === "GET") {
      const keys = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
      const items: any = {};
      for (const k of keys) items[k] = !!(await secretGet(env, k));
      return fjson({ items });
    }
    if (u.pathname === "/api/system/secrets" && req.method === "PUT") {
      const b = await req.json() as any;
      const allowed = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
      for (const k of allowed) if (typeof b[k] === "string" && b[k].trim()) await secretPut(env, k, b[k].trim());
      await audit(env, "SYSTEM_SECRET_UPDATE", null, { keys: allowed.filter(k => !!b[k]) });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/notifications/test" && req.method === "POST") {
      const sent = await notifyTelegram(env, "Ounerk 通知测试成功");
      if (!sent) return fjson({ error: "请先配置 Telegram Bot Token 和 Chat ID" }, 400);
      return fjson({ ok: true });
    }
    if (u.pathname.startsWith("/api/dns/")) return await handleDns(env, req, u);
    if (u.pathname === "/api/tasks" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT id,account_id,task_type,status,name,payload_json,target_count,success_count,attempt_count,interval_sec,next_run_at,last_message,last_error,created_at,updated_at FROM tasks ORDER BY created_at DESC LIMIT 200").all();
      // summary 为脱敏白名单：只暴露任务卡片需要的非敏感字段，绝不包含 rootPasswordEnc/rootPassword/sshPublicKey。
      const num = (v: any) => { const n = Number(v); return v == null || v === "" || !Number.isFinite(n) ? null : n; };
      const str = (v: any) => (typeof v === "string" && v ? v : null);
      const instanceNameOf = (name: any) => String(name || "").replace(/^(?:换 IP|调整规格)\s+/, "").trim() || null;
      const summarize = (task: any) => {
        let p: any = {};
        try { p = JSON.parse(task.payload_json || "{}"); } catch { return {}; }
        if (!p || typeof p !== "object") return {};
        if (task.task_type === "launch") {
          const loginMethod = p.rootPasswordEnc || p.rootPassword ? "root" : p.sshPublicKey ? "ssh" : null;
          return {
            shape: str(p.shape), ocpus: num(p.ocpus), memoryInGBs: num(p.memoryInGBs),
            bootVolumeSizeInGBs: num(p.bootVolumeSizeInGBs),
            availabilityDomain: str(p.availabilityDomain), // 全名（含租户前缀），前端用 adShort 显示短名
            loginMethod, displayName: str(p.displayName), specLadder: p.specLadder !== false && /\.Flex$/i.test(String(p.shape || ""))
          };
        }
        if (task.task_type === "change-ip") {
          return {
            instanceId: str(p.instanceId), instanceName: instanceNameOf(task.name),
            cidrList: Array.isArray(p.cidrList) ? p.cidrList.filter((x: any) => typeof x === "string").slice(0, 20) : [],
            hasReservedIp: !!p.reservedIpId, dnsRecord: str(p.dnsRecord), proxied: !!p.proxied
          };
        }
        if (task.task_type === "change-ipv6") {
          return { instanceId: str(p.instanceId), instanceName: instanceNameOf(task.name), enabled: p.enabled !== false };
        }
        if (task.task_type === "resize") {
          return {
            instanceId: str(p.instanceId), instanceName: instanceNameOf(task.name),
            shape: str(p.shape), ocpus: num(p.ocpus), memoryInGBs: num(p.memoryInGBs)
          };
        }
        return {};
      };
      const items = (r.results || []).map((task: any) => {
        const { payload_json, ...rest } = task;
        let intervalSpec: string | null = null;
        try { const r = parseIntervalSpec(JSON.parse(payload_json || "{}").intervalRange); if (r && r.max > r.min) intervalSpec = r.spec; } catch { /* ignore */ }
        return { ...rest, intervalSpec, summary: summarize(task) };
      });
      return fjson({ items });
    }
    if (u.pathname === "/api/tasks" && req.method === "POST") {
      const b = await req.json() as any;
      const id = hexid(), accountId = String(b.accountId || "");
      if (!await readAccount(env, accountId)) return fjson({ error: "OCI 配置不存在" }, 404);
      if (!["launch", "change-ip", "resize", "change-ipv6"].includes(b.taskType)) return fjson({ error: "不支持的任务类型" }, 400);
      const taskPayload = { ...(b.payload || {}) };
      if (taskPayload.dayGap && !/^(?:[0-9]|1[0-9]|2[0-3])-(?:[1-9]|1[0-9]|2[0-4])$/.test(String(taskPayload.dayGap))) return fjson({ error:"每日开机时段格式无效，应为 1-8 或留空" },400);
      let interval = Math.max(30, Math.min(3600, Number(b.intervalSec) || 60));
      if (b.intervalSpec != null && String(b.intervalSpec).trim() !== "") {
        const sp = parseIntervalSpec(b.intervalSpec);
        if (!sp) return fjson({ error: "重试间隔格式无效：请填固定秒数（如 90）或区间（如 69-99），最小 30 秒、最大 3600 秒" }, 400);
        interval = sp.min;
        if (sp.max > sp.min) taskPayload.intervalRange = sp.spec; else delete taskPayload.intervalRange;
      }
      const payload = JSON.stringify(await sealLaunchPayload(env, taskPayload));
      await env.DB.prepare("INSERT INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,interval_sec,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, accountId, b.taskType, "running", String(b.name || b.taskType), payload, Math.min(100, Math.max(1, Number(b.targetCount) || 1)), interval, nowSec(), nowSec(), nowSec()).run();
      await writeTaskLog(env, id, accountId, "info", "任务已创建");
      return fjson({ ok: true, id }, 201);
    }
    const tm = u.pathname.match(/^\/api\/tasks\/([a-f0-9]+)(?:\/(run))?$/);
    if (tm) {
      const id = tm[1];
      if (tm[2] === "run" && req.method === "POST") {
        // 限流护栏：限流恢复期内默认不立即执行（会延长限流），前端确认后带 force=true 才放行。
        const b = await req.json().catch(() => ({})) as any;
        const task = await env.DB.prepare("SELECT throttle_streak,next_run_at FROM tasks WHERE id=?").bind(id as string).first<any>();
        if (task && Number(task.throttle_streak || 0) > 0 && Number(task.next_run_at || 0) > nowSec() && !b.force) {
          return fjson({ ok: false, throttled: true, retryAfterSec: Number(task.next_run_at) - nowSec() });
        }
        await env.DB.prepare("UPDATE tasks SET next_run_at=?,status='running',updated_at=? WHERE id=?").bind(nowSec(), nowSec(), id).run();
        return fjson({ ok: true });
      }
      if (!tm[2] && req.method === "GET") {
        const task = await env.DB.prepare("SELECT id,account_id,task_type,status,name,payload_json,target_count,success_count,attempt_count,interval_sec,next_run_at,last_message,last_error,created_at,updated_at FROM tasks WHERE id=?").bind(id as string).first<any>();
        if (!task) return fjson({ error: "任务不存在" }, 404);
        let payload: any = {};
        try { payload = JSON.parse(task.payload_json || "{}"); } catch { /* 旧数据损坏时按空配置返回 */ }
        const hasRootPassword = !!payload.rootPasswordEnc;
        delete payload.rootPasswordEnc; delete payload.rootPassword;
        const { payload_json, ...rest } = task;
        return fjson({ item: { ...rest, payload, hasRootPassword } });
      }
      if (!tm[2] && req.method === "PATCH") {
        const b = await req.json() as any;
        const task = await env.DB.prepare("SELECT * FROM tasks WHERE id=?").bind(id as string).first<any>();
        if (!task) return fjson({ error: "任务不存在" }, 404);
        let payloadJson: string | null = null;
        let specInterval: number | null = null, rangeSpec = "", specTouched = false;
        if (b.intervalSpec != null && String(b.intervalSpec).trim() !== "") {
          const sp = parseIntervalSpec(b.intervalSpec);
          if (!sp) return fjson({ error: "重试间隔格式无效：请填固定秒数（如 90）或区间（如 69-99），最小 30 秒、最大 3600 秒" }, 400);
          specInterval = sp.min; rangeSpec = sp.max > sp.min ? sp.spec : ""; specTouched = true;
        }
        if ((b.payload && typeof b.payload === "object") || specTouched) {
          const bp: any = (b.payload && typeof b.payload === "object") ? b.payload : {};
          let old: any = {};
          try { old = JSON.parse(task.payload_json || "{}"); } catch { /* ignore */ }
          const merged: any = { ...old, ...bp };
          if (specTouched) { if (rangeSpec) merged.intervalRange = rangeSpec; else delete merged.intervalRange; }
          if (bp.clearRootPassword || (bp.sshPublicKey && !bp.rootPassword && !bp.keepRootPassword)) delete merged.rootPasswordEnc;
          if (bp.rootPassword) delete merged.sshPublicKey;
          delete merged.clearRootPassword; delete merged.keepRootPassword;
          if (merged.dayGap && !/^(?:[0-9]|1[0-9]|2[0-3])-(?:[1-9]|1[0-9]|2[0-4])$/.test(String(merged.dayGap))) return fjson({ error: "每日开机时段格式无效，应为 1-8 或留空" }, 400);
          payloadJson = JSON.stringify(await sealLaunchPayload(env, merged));
        }
        const targetCount = b.targetCount != null ? Math.min(100, Math.max(1, Number(b.targetCount) || 1)) : null;
        const reopen = task.status === "completed" && targetCount != null && targetCount > Number(task.success_count || 0);
        // 限流护栏：限流恢复期内编辑任务不再把执行时间拉到当前，保留原退避时间。
        const inThrottleRecovery = Number(task.throttle_streak || 0) > 0 && Number(task.next_run_at || 0) > nowSec();
        await env.DB.prepare("UPDATE tasks SET status=COALESCE(?,status),interval_sec=COALESCE(?,interval_sec),name=COALESCE(?,name),target_count=COALESCE(?,target_count),payload_json=COALESCE(?,payload_json),next_run_at=CASE WHEN ? IS NOT NULL AND COALESCE(?,status)='running' THEN ? ELSE next_run_at END,updated_at=? WHERE id=?")
          .bind(b.status || (reopen ? "running" : null), specInterval ?? (b.intervalSec ? Math.max(30, Math.min(3600, Number(b.intervalSec))) : null), b.name ? String(b.name) : null, targetCount, payloadJson, inThrottleRecovery ? null : payloadJson, b.status || (reopen ? "running" : null), nowSec(), nowSec(), id as string).run();
        if (payloadJson) await writeTaskLog(env, id as string, task.account_id, "info", "任务已编辑，下一轮按新配置执行");
        return fjson({ ok: true });
      }
      if (!tm[2] && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM tasks WHERE id=?").bind(id).run();
        return fjson({ ok: true });
      }
    }
    if (u.pathname === "/api/task-logs" && req.method === "GET") {
      const id = u.searchParams.get("taskId");
      const r = id
        ? await env.DB.prepare("SELECT * FROM task_logs WHERE task_id=? ORDER BY id DESC LIMIT 200").bind(id).all()
        : await env.DB.prepare("SELECT * FROM task_logs ORDER BY id DESC LIMIT 200").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/backup/export" && req.method === "GET") {
      await migrateLegacyAccount(env);
      await migrateLegacyProxies(env);
      const [accounts, system, rules, monitors, tasks, proxies, proxyBindings, clientProfiles, accountMeta, sshConnections] = await Promise.all([
        env.DB.prepare("SELECT * FROM oci_accounts").all(),
        env.DB.prepare("SELECT * FROM system_secrets").all(),
        env.DB.prepare("SELECT * FROM monitoring_rules").all(),
        env.DB.prepare("SELECT * FROM domain_monitors").all(),
        env.DB.prepare("SELECT * FROM tasks").all(),
        env.DB.prepare("SELECT * FROM proxy_records").all(),
        env.DB.prepare("SELECT * FROM proxy_bindings").all(),
        env.DB.prepare("SELECT * FROM client_profiles").all(),
        env.DB.prepare("SELECT * FROM oci_account_meta").all(),
        env.DB.prepare("SELECT * FROM ssh_connections").all()
      ]);
      const backup: any = { format: "ounerk-backup-v1", exportedAt: new Date().toISOString(), accounts: accounts.results || [], systemSecrets: system.results || [], monitoringRules: rules.results || [], domainMonitors: monitors.results || [], tasks: tasks.results || [], proxies: proxies.results || [], proxyBindings: proxyBindings.results || [], clientProfiles: clientProfiles.results || [], accountMeta: accountMeta.results || [], sshConnections: sshConnections.results || [] };
      const failed = await backupDecryptCheck(env, backup);
      if (failed) return fjson({ error: "备份检查失败：" + failed + "用当前 KEY_ENCRYPTION_SECRET 解不开，未导出。请先修复该项或核对密钥变量。" }, 400);
      if (u.searchParams.get("plain") === "1") await backupToPlain(env, backup);
      return fjson(backup);
    }
    if (u.pathname === "/api/backup/import" && req.method === "POST") {
      const b = await req.json() as any;
      if ((b.format !== "ounerk-backup-v1" && b.format !== "ounerk-backup-plain-v1") || !Array.isArray(b.accounts) || !Array.isArray(b.systemSecrets)) return fjson({ error: "备份文件格式不正确" }, 400);
      for (const k of ["monitoringRules", "domainMonitors", "tasks", "proxies", "proxyBindings", "clientProfiles", "accountMeta", "sshConnections"]) if (!Array.isArray(b[k])) b[k] = [];
      if (b.format === "ounerk-backup-plain-v1") await backupFromPlain(env, b);
      else {
        const failed = await backupDecryptCheck(env, b);
        if (failed) return fjson({ error: "密钥不匹配：" + failed + "用当前 KEY_ENCRYPTION_SECRET 解不开，未导入任何内容。请核对密钥变量，或改用明文备份恢复。" }, 400);
      }
      const arr = (v: any) => Array.isArray(v) ? v : [];
      const bad = (msg: string) => fjson({ error: "备份校验失败：" + msg + "，未导入任何内容" }, 400);
      const acctIds = new Set<string>();
      for (const x of b.accounts) {
        if (!x.id || !x.name || !x.tenancy_ocid || !x.user_ocid || !x.fingerprint || !x.region || !x.private_key_ciphertext || !x.private_key_iv) return bad("账号缺少必填字段");
        if (acctIds.has(x.id)) return bad("账号 id 重复");
        acctIds.add(x.id);
      }
      const existing = await env.DB.prepare("SELECT id FROM oci_accounts").all<any>();
      for (const r of (existing.results || [])) acctIds.add(r.id);
      const proxyIds = new Set<string>();
      for (const x of arr(b.proxies)) { if (!x.id || !x.host || x.port == null) return bad("代理缺少必填字段"); proxyIds.add(x.id); }
      const existingProxies = await env.DB.prepare("SELECT id FROM proxy_records").all<any>();
      for (const r of (existingProxies.results || [])) proxyIds.add(r.id);
      for (const x of b.systemSecrets) if (!x.key || !x.ciphertext || !x.iv) return bad("系统密钥缺少必填字段");
      for (const x of arr(b.monitoringRules)) if (!x.id || !acctIds.has(x.account_id) || !x.rule_type) return bad("监控规则引用了不存在的账号");
      for (const x of arr(b.domainMonitors)) if (!x.id || !x.domain) return bad("域名监控缺少必填字段");
      for (const x of arr(b.tasks)) if (!x.id || !acctIds.has(x.account_id) || !x.task_type || !x.name || !x.payload_json) return bad("任务引用了不存在的账号或缺少必填字段");
      for (const x of arr(b.proxyBindings)) if (!acctIds.has(x.account_id) || !proxyIds.has(x.proxy_id)) return bad("代理绑定引用了不存在的账号或代理");
      for (const x of arr(b.clientProfiles)) if (!acctIds.has(x.account_id) || x.profile_idx == null) return bad("客户端画像引用了不存在的账号");
      for (const x of arr(b.accountMeta)) if (!acctIds.has(x.account_id)) return bad("套餐信息引用了不存在的账号");
      for (const x of arr(b.sshConnections)) if (!x.id || !x.host) return bad("SSH 连接缺少必填字段");
      const stmts: any[] = [];
      for (const x of b.accounts)
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,passphrase_ciphertext,passphrase_iv,proxy_url,plan_type,regions_json,tenant_meta_json,status,last_error,last_checked_at,sort_order,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
          .bind(x.id,x.name,x.tenancy_ocid,x.user_ocid,x.fingerprint,x.region,x.compartment_ocid,x.private_key_ciphertext,x.private_key_iv,x.passphrase_ciphertext || null,x.passphrase_iv || null,x.proxy_url || null,x.plan_type || null,x.regions_json || null,x.tenant_meta_json || null,x.status || "unknown",x.last_error || null,x.last_checked_at || null,x.sort_order ?? null,x.created_at || nowSec(),nowSec()));
      for (const x of b.systemSecrets)
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO system_secrets(key,ciphertext,iv,updated_at) VALUES(?,?,?,?)").bind(x.key,x.ciphertext,x.iv,nowSec()));
      for (const x of arr(b.monitoringRules))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO monitoring_rules(id,account_id,rule_type,enabled,threshold,action,settings_json,last_triggered_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
          .bind(x.id,x.account_id,x.rule_type,0,x.threshold,x.action,x.settings_json || "{}",x.last_triggered_at,x.created_at || nowSec(),nowSec()));
      for (const x of arr(b.domainMonitors))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO domain_monitors(id,domain,enabled,last_checked_at,domain_expiry,certificate_expiry,notified_days_json,last_error,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
          .bind(x.id,x.domain,0,x.last_checked_at,x.domain_expiry,x.certificate_expiry,x.notified_days_json || "[]",x.last_error,x.created_at || nowSec(),nowSec()));
      for (const x of arr(b.tasks))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,success_count,attempt_count,interval_sec,next_run_at,locked_until,last_message,last_error,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
          .bind(x.id,x.account_id,x.task_type,x.status === 'running' ? 'paused' : x.status,x.name,x.payload_json,x.target_count,x.success_count,x.attempt_count,x.interval_sec,x.next_run_at,x.status === 'running' ? null : x.locked_until,x.last_message,x.last_error,x.created_at || nowSec(),nowSec()));
      for (const x of arr(b.proxies))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO proxy_records(id,name,type,host,port,username,password_enc,available_status,force_proxy,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
          .bind(x.id,x.name || null,x.type || "SOCKS5",x.host,x.port,x.username || null,x.password_enc || null,x.available_status ?? 1,x.force_proxy ?? 0,x.created_at || nowSec(),nowSec()));
      for (const x of arr(b.proxyBindings))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO proxy_bindings(account_id,proxy_id) VALUES(?,?)").bind(x.account_id,x.proxy_id));
      for (const x of arr(b.clientProfiles))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO client_profiles(account_id,profile_idx) VALUES(?,?)").bind(x.account_id,x.profile_idx));
      for (const x of arr(b.accountMeta))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO oci_account_meta(account_id,account_type,plan_raw,time_start,upgrade_state,home_region,subscription_plan_number,email_address,registration_address,checked_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
          .bind(x.account_id,x.account_type || null,x.plan_raw || null,x.time_start || null,x.upgrade_state || null,x.home_region || null,x.subscription_plan_number || null,x.email_address || null,x.registration_address || null,x.checked_at || nowSec()));
      for (const x of arr(b.sshConnections))
        stmts.push(env.DB.prepare("INSERT OR REPLACE INTO ssh_connections(id,name,host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,host_fingerprint,account_id,instance_id,sort_order,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
          .bind(x.id,x.name || x.host,x.host,x.port ?? 22,x.username || "",x.auth_type || "password",x.secret_ciphertext || null,x.secret_iv || null,x.passphrase_ciphertext || null,x.passphrase_iv || null,x.host_fingerprint || null,acctIds.has(x.account_id) ? x.account_id : null,x.instance_id || null,x.sort_order ?? 0,x.created_at || nowSec(),nowSec()));
      if (stmts.length) await env.DB.batch(stmts);
      await audit(env, "BACKUP_IMPORT", null, { accounts: b.accounts.length, secrets: b.systemSecrets.length });
      return fjson({ ok: true, importedAccounts: b.accounts.length });
    }
  } catch (e) {
    return fjson({ error: errText(e) }, 400);
  }
  return null;
}

async function syncDnsFromWorker(token: string, record: string, ip: string, zoneId?: string, proxied = false) {
  const base = "https://api.cloudflare.com/client/v4";
  let zid = zoneId;
  if (!zid) {
    const zones = await fetch(base + "/zones?per_page=100", { headers: { authorization: "Bearer " + token } });
    const zd = await zones.json() as any;
    const z = (zd.result || []).filter((x: any) => record === x.name || record.endsWith("." + x.name)).sort((a: any,b: any) => b.name.length-a.name.length)[0];
    if (!z) throw new Error("找不到域名所属 Cloudflare Zone");
    zid = z.id;
  }
  const type = ip.includes(":") ? "AAAA" : "A";
  const headers = { authorization: "Bearer " + token, "content-type": "application/json" };
  const query = await fetch(base + "/zones/" + zid + "/dns_records?type=" + type + "&name=" + encodeURIComponent(record), { headers });
  const qd = await query.json() as any;
  const old = qd.result?.[0];
  const body = { type, name: record, content: ip, ttl: 1, proxied };
  const r = await fetch(base + "/zones/" + zid + "/dns_records" + (old ? "/" + old.id : ""), {
    method: old ? "PUT" : "POST", headers, body: JSON.stringify(body)
  });
  const d = await r.json() as any;
  if (!r.ok || d.success === false) throw new Error(d.errors?.[0]?.message || "Cloudflare DNS 更新失败");
  return d.result;
}

async function checkDomainMonitors(env: FeatureEnv) {
  const due = await env.DB.prepare("SELECT * FROM domain_monitors WHERE enabled=1 AND (last_checked_at IS NULL OR last_checked_at<?) LIMIT 20")
    .bind(nowSec() - 86400).all<any>();
  for (const d of due.results || []) {
    try {
      const rdap = await fetch("https://rdap.org/domain/" + encodeURIComponent(d.domain), { headers: { accept: "application/rdap+json, application/json" } });
      let domainExpiry = "";
      if (rdap.ok) {
        const data = await rdap.json() as any;
        const event = (data.events || []).find((x: any) => /expiration/i.test(x.eventAction || ""));
        if (event?.eventDate) domainExpiry = event.eventDate;
      }
      let certificateExpiry = "";
      const cert = await fetch("https://crt.sh/?q=%25." + encodeURIComponent(d.domain) + "&output=json");
      if (cert.ok) {
        const rows = await cert.json() as any[];
        const dates = rows.map(x => x.not_after).filter(Boolean).sort();
        certificateExpiry = dates[0] || "";
      }
      const notified = new Set<number>(JSON.parse(d.notified_days_json || "[]"));
      const dueDates = [30, 14, 7, 1, 0];
      for (const [label, value] of [["域名", domainExpiry], ["SSL 证书", certificateExpiry]] as string[][]) {
        if (!value) continue;
        const days = Math.ceil((new Date(value).getTime() - Date.now()) / 86400000);
        for (const n of dueDates) {
          const key = (label === "域名" ? 100 : 200) + n;
          if (days <= n && days >= 0 && !notified.has(key)) {
            await notifyTelegram(env, "Ounerk 到期提醒：" + d.domain + " 的" + label + "将在 " + days + " 天后到期。");
            notified.add(key);
          }
        }
      }
      await env.DB.prepare("UPDATE domain_monitors SET last_checked_at=?,domain_expiry=?,certificate_expiry=?,notified_days_json=?,last_error=NULL,updated_at=? WHERE id=?")
        .bind(nowSec(), domainExpiry || null, certificateExpiry || null, JSON.stringify([...notified]), nowSec(), d.id).run();
    } catch (e) {
      await env.DB.prepare("UPDATE domain_monitors SET last_checked_at=?,last_error=?,updated_at=? WHERE id=?")
        .bind(nowSec(), errText(e), nowSec(), d.id).run();
    }
  }
}
async function runMonitoringRules(env: FeatureEnv) {
  const rules = await env.DB.prepare("SELECT * FROM monitoring_rules WHERE enabled=1 AND (last_triggered_at IS NULL OR last_triggered_at<?)").bind(nowSec()-300).all<any>();
  for (const rule of rules.results || []) {
    try {
      const c = await readAccount(env, rule.account_id);
      if (!c) continue;
      const settings = JSON.parse(rule.settings_json || "{}");
      if (rule.rule_type === "instance-health") {
        const instances = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID));
        const previous = settings.states || {};
        const next: Record<string, string> = {};
        for (const inst of instances) {
          const id = inst.id, state = String(inst.lifecycleState || "");
          next[id] = state;
          if (previous[id] === "RUNNING" && state !== "RUNNING") {
            await notifyTelegram(env, "Ounerk 实例停机提醒：" + (inst.displayName || id) + " 当前状态 " + state).catch(() => false);
            if (rule.action === "restart" && state === "STOPPED") {
              const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(id) + "?action=START", "{}");
              await writeTaskLog(env, null, rule.account_id, x.response.ok ? "success" : "error", "停机保活 " + id + "：" + x.response.status);
            }
          }
        }
        await env.DB.prepare("UPDATE monitoring_rules SET settings_json=?,last_triggered_at=?,updated_at=? WHERE id=?")
          .bind(JSON.stringify({ ...settings, states: next }), nowSec(), nowSec(), rule.id).run();
      } else if (rule.rule_type === "traffic-guard" && Number(rule.threshold) > 0) {
        // 只统计出站（OCI 仅对出站计费）；一次 groupBy(resourceId) 查询覆盖全部网卡，避免子请求超限
        const total = await monthOutboundBytes(c).catch(() => 0);
        const gb = total / 1e9;
        if (gb >= Number(rule.threshold)) {
          if (rule.action === "shutdown") {
            const instances = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID));
            let stopped = 0, failed = 0;
            for (const inst of instances.filter((x: any) => x.lifecycleState === "RUNNING")) {
              const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(inst.id) + "?action=STOP");
              if (x.response.ok) stopped++; else failed++;
            }
            await notifyTelegram(env, "Ounerk 流量守护：账号 " + c.name + " 本月出站流量约 " + gb.toFixed(1) + " GB，已停止 " + stopped + " 台实例" + (failed ? "，" + failed + " 台停止失败（规则保持启用，下轮重试）" : "") + "。").catch(() => false);
            if (!failed) await env.DB.prepare("UPDATE monitoring_rules SET enabled=0,last_triggered_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), rule.id).run();
          } else {
            await notifyTelegram(env, "Ounerk 流量提醒：账号 " + c.name + " 本月出站流量约 " + gb.toFixed(1) + " GB，已达到阈值 " + rule.threshold + " GB。").catch(() => false);
          }
        }
      }
      await env.DB.prepare("UPDATE monitoring_rules SET last_triggered_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), rule.id).run();
    } catch (e) {
      await writeTaskLog(env, null, rule.account_id, "error", "监控任务失败：" + errText(e));
    }
  }
}
export async function scheduledOciTasks(env: FeatureEnv) {
  const due = await env.DB.prepare("SELECT id,account_id,task_type,payload_json,attempt_count,interval_sec,target_count,success_count,throttle_streak,next_run_at FROM tasks WHERE status='running' AND next_run_at<=? AND (locked_until IS NULL OR locked_until<?) ORDER BY next_run_at LIMIT 5")
    .bind(nowSec(), nowSec()).all<any>();
  for (const task of due.results || []) {
    try {
      const schedule = JSON.parse(task.payload_json || "{}").dayGap;
      const match = typeof schedule === "string" ? /^(\d{1,2})-(\d{1,2})$/.exec(schedule) : null;
      if (match) {
        const startHour = Number(match[1]), endHour = Number(match[2]);
        const now = new Date();
        const hour = now.getUTCHours() + now.getUTCMinutes()/60;
        if (hour < startHour || hour >= endHour) {
          const next = new Date(now);
          if (hour >= endHour) next.setUTCDate(next.getUTCDate()+1);
          next.setUTCHours(startHour,0,0,0);
          await env.DB.prepare("UPDATE tasks SET next_run_at=?,updated_at=? WHERE id=?")
            .bind(Math.floor(next.getTime()/1000), nowSec(), task.id).run();
          continue;
        }
      }
    } catch { /* malformed legacy schedule is ignored */ }
    const lock = await env.DB.prepare("UPDATE tasks SET locked_until=?,updated_at=? WHERE id=? AND (locked_until IS NULL OR locked_until<?)")
      .bind(nowSec()+110, nowSec(), task.id, nowSec()).run();
    if (!lock.meta.changes) continue;
    // 容量详情先收集、轮次结束时与重试秒数合并成一条日志，避免同一轮两条 warn。
    const capacityDetails: string[] = [];
    try {
      const c = await readAccount(env, task.account_id);
      if (!c) throw new Error("OCI 账号配置不存在");
      const p = JSON.parse(task.payload_json || "{}");
      let result: any = null;
      let launchMeta: any = null;
      if (task.task_type === "launch") {
        // 尊重任务的可用域选择：指定单个 AD 时只试该 AD；__ALL__（或旧任务未指定）时按 AD 顺序轮询全部可用域。
        const ads = await resolveLaunchAds(env, c, p.availabilityDomain, p.subnetId);
        // 镜像动态解析：任务存了 OS 信息时用当前最新可用镜像，避免镜像下线后一直失败。
        const freshImage = await resolveFreshImage(env, c, p);
        const launchPayload = { ...p, ...(freshImage ? { imageId: freshImage } : {}), __userIntervalSec: Number(task.interval_sec || 0) };
        // 盲探轮换：不查容量报告，每轮按故障域1→2→3（规格阶梯开启时规格一并轮换）直接发开机请求。
        const launched = await launchBlindRotation(env, c, launchPayload, "Ounerk-" + task.id.slice(0, 6), ads, Number(task.attempt_count || 0), async (_adName, message) => {
          capacityDetails.push(message);
        });
        result = launched.item;
        launchMeta = launched;
        await writeTaskLog(env, task.id, task.account_id, "info", adShortName(launched.adName) + (launched.faultDomain ? "·" + fdShortName(launched.faultDomain) : "") + " 开机请求成功" + (launched.priorCapacityFds?.length ? "（" + launched.priorCapacityFds.map((f: string) => fdShortName(f)).join("、") + "容量不足后改试成功）" : "") + (launched.specUsed ? "（规格阶梯抢到 " + launched.specUsed.ocpus + "C/" + launched.specUsed.memoryInGBs + "G，可用配置升降升到目标规格）" : ""));
      } else if (task.task_type === "change-ip") {
        result = await changeIPv4(env, c, p.instanceId, p.reservedIpId, p.cidrList, { maxTries: 3 });
        if (p.dnsRecord) {
          const token = await secretGet(env, "cloudflare.api_token");
          if (token) await syncDnsFromWorker(token, p.dnsRecord, result.ip, p.zoneId, !!p.proxied);
        }
      } else if (task.task_type === "change-ipv6") {
        result = await changeIPv6(c, p.instanceId, p.enabled !== false);
      } else if (task.task_type === "resize") {
        const body: any = {};
        if (p.shape) body.shape = p.shape;
        if (p.ocpus || p.memoryInGBs) body.shapeConfig = { ocpus: Number(p.ocpus), memoryInGBs: Number(p.memoryInGBs) };
        const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(p.instanceId), JSON.stringify(body));
      if (!x.response.ok) {
        let detail = x.text;
        try { const parsed = JSON.parse(x.text); detail = parsed.message ? parsed.message + " [" + (parsed.code || "OCI") + "]" : x.text; } catch { /* keep raw OCI response */ }
        throw new Error("OCI " + x.response.status + ": " + detail.slice(0, 500));
      }
        result = JSON.parse(x.text);
      }
      const count = Number(task.success_count || 0) + 1;
      await writeTaskLog(env, task.id, task.account_id, "success", "任务执行成功", JSON.stringify(result));
      if (task.task_type === "launch") {
        // 通知包含 IP/密码/区域/类型：公网 IP 需等 VNIC 附加后轮询获取（最多约 60 秒）。
        const ip = result?.id ? await fetchInstancePublicIp(c, result.id).catch(() => "") : "";
        let password = "";
        try { password = p.rootPassword || (p.rootPasswordEnc ? await unseal(env, p.rootPasswordEnc.ciphertext, p.rootPasswordEnc.iv) : ""); } catch { /* 解密失败则不带密码 */ }
        await notifyTelegram(env, buildLaunchSuccessNotice({
          name: result?.displayName || "", shape: result?.shape || p.shape || "",
          ocpus: result?.shapeConfig?.ocpus || launchMeta?.specUsed?.ocpus || p.ocpus,
          memoryInGBs: result?.shapeConfig?.memoryInGBs || launchMeta?.specUsed?.memoryInGBs || p.memoryInGBs,
          region: c.region, adName: launchMeta?.adName, faultDomain: launchMeta?.faultDomain,
          ip, password, loginMethod: password ? "root" : p.sshPublicKey ? "ssh" : "",
          accountName: c.name, count, target: Number(task.target_count || 1)
        })).catch(() => false);
      }
      if (task.task_type === "change-ip" && result?.ip) await notifyTelegram(env, "Ounerk 换 IP 成功：" + result.ip).catch(() => false);
      if (count >= Number(task.target_count || 1)) {
        await env.DB.prepare("UPDATE tasks SET status='completed',success_count=?,last_message=?,last_error=NULL,throttle_streak=0,locked_until=NULL,updated_at=? WHERE id=?")
          .bind(count, "任务完成", nowSec(), task.id).run();
        // 抢机成功通知已包含进度与任务完成，不再重复发一条完成通知。
        if (task.task_type !== "launch") await notifyTelegram(env, "Ounerk 任务完成：" + task.task_type + "（" + task.id + "）").catch(() => false);
      } else {
        // 固定速率排程：下次执行 = 本轮计划时间 + 间隔，不随执行耗时漂移。
        const pacing = task.task_type === "launch" ? await launchPacingSec(env, c) : 0;
        const baseSuccess = pickTaskInterval(task);
        const effSuccess = task.task_type === "launch" ? effectiveLaunchInterval(baseSuccess, pacing) : Math.max(baseSuccess, pacing);
        let nextAt = Math.max(nowSec() + 15, Number(task.next_run_at || nowSec()) + effSuccess);
        if (task.task_type === "launch") nextAt = await launchNextAt(env, c, effSuccess); // 从请求发出时刻起算
        await env.DB.prepare("UPDATE tasks SET success_count=?,attempt_count=attempt_count+1,next_run_at=?,locked_until=NULL,last_message=?,last_error=NULL,throttle_streak=0,updated_at=? WHERE id=?")
          .bind(count, nextAt, "本轮成功", nowSec(), task.id).run();
      }
    } catch (e) {
      // 开机闸门顺延不算一次尝试：只推迟下次执行，不增加尝试次数、不动限流计数。
      if ((e as any)?.gated) {
        const wait = Number((e as any).retryAfterSec || 60);
        await writeTaskLog(env, task.id, task.account_id, "info", "开机闸门：距上次开机请求不足 45 秒，本轮顺延 " + wait + " 秒");
        await env.DB.prepare("UPDATE tasks SET next_run_at=?,locked_until=NULL,updated_at=? WHERE id=?").bind(nowSec() + wait, nowSec(), task.id).run();
        continue;
      }
      const message = errText(e);
      const capacity = !!(e as any)?.capacity || /capacity|outofhost|insufficientcapacity|out of host|容量不足|无容量/i.test(message);
      const throttled = !!(e as any)?.throttled || isThrottledError(message);
      // 429 轮次根本没探到容量：不计尝试次数、不推进故障域/规格轮换，下一轮重试同一组合。
      const attempts = Number(task.attempt_count || 0) + (throttled && task.task_type === "launch" ? 0 : 1);
      let interval = pickTaskInterval(task);
      const hasRange = !!taskIntervalRange(task);
      let pacingActive = false;
      let pacingTag = "";
      if (task.task_type === "launch" && (capacity || throttled)) {
        const acct = await readAccount(env, task.account_id).catch(() => null);
        if (acct) { const pst = await launchPacingState(env, acct); pacingTag = launchPacingTag(pst, interval); pacingActive = pst.p > interval; interval = effectiveLaunchInterval(interval, pst.p); }
      }
      const permanent = /NotAuthorized|NotAuthenticated|InvalidParameter|LimitExceeded|QuotaExceeded|InvalidKey|CannotParse|\b400\b.*Invalid/i.test(message) && !capacity && !throttled;
      // 容量不足与 429 都按有效间隔抖动重试；自适应间隔生效时抖动收窄到 ±5%，
      // 避免 ±10% 抖出过早的轮次白撞限流（仿真：探容量约 24.1 次/时，优于 ±10% 的 23.2）。
      // 其他失败 10–12 分钟；换 IP 未命中 CIDR 等标记 retryAtInterval 的失败也按任务间隔重试。
      const streak = throttled ? Number(task.throttle_streak || 0) + 1 : 0;
      const isLaunchRetry = task.task_type === "launch" && (capacity || throttled);
      const backoff = retryDelaySec(capacity || (e as any)?.retryAtInterval ? "capacity" : throttled ? "throttled" : "other", interval, streak, hasRange ? 0 : isLaunchRetry || pacingActive ? 0.02 : 0.1, isLaunchRetry ? LAUNCH_MIN_INTERVAL_SEC : 0, isLaunchRetry ? Math.max(LAUNCH_MAX_PACING_SEC, interval) : 0);
      // 容量详情与重试秒数合并成一条日志；限流/其他错误若此前已有故障域容量失败，前置详情保留上下文。任务 last_error 仍保留完整详情。
      const logMessage = capacity && capacityDetails.length
        ? composeCapacityRetryLog(capacityDetails, backoff)
        : capacity && (e as any)?.capacityDetailLogged
          ? "本轮尝试的可用域均容量不足，" + backoff + " 秒后自动重试"
          : (capacityDetails.length ? capacityDetails.join("；") + "；" : "") + message + (throttled ? "，" + backoff + " 秒后自动重试" + (streak > 1 ? "（连续限流第 " + streak + " 次）" : "") : "");
      // 日志级别：容量不足 warn；429 按用户要求记 error（便于在日志里醒目排查限流）；其他失败 error。
      await writeTaskLog(env, task.id, task.account_id, capacity ? "warn" : "error", logMessage + (pacingTag ? "（" + pacingTag + "）" : ""));
      // 固定速率排程：下次执行 = 本轮计划时间 + 本轮间隔，不随执行耗时漂移。
      let nextAt = Math.max(nowSec() + 15, Number(task.next_run_at || nowSec()) + backoff);
      // 抢机：固定速率排程在调度延迟后会出现「追赶轮次」（实际间隔仅 80–90 秒 → 429），这里保证距本轮请求至少 backoff 秒。
      if (isLaunchRetry) nextAt = await launchNextAt(env, await readAccount(env, task.account_id).catch(() => null), backoff);
      await env.DB.prepare("UPDATE tasks SET status=?,attempt_count=?,next_run_at=?,locked_until=NULL,last_error=?,last_message=?,throttle_streak=?,updated_at=? WHERE id=?")
        .bind(permanent ? "failed" : "running", attempts, nextAt, message, capacity ? "容量不足，稍后自动重试" : throttled ? "OCI 限流（429），" + backoff + " 秒后重试" : "执行失败，" + backoff + " 秒后重试", streak, nowSec(), task.id).run();
      if (permanent) await notifyTelegram(env, "Ounerk 任务失败：" + message).catch(() => false);
    }
  }
  await runMonitoringRules(env).catch(() => false);
  await checkDomainMonitors(env).catch(() => false);
}
