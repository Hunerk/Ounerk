var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/oci-features.ts
var te = new TextEncoder();
var td = new TextDecoder();
var fjson = /* @__PURE__ */ __name((v, status = 200) => new Response(JSON.stringify(v), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
}), "fjson");
var b64e = /* @__PURE__ */ __name((v) => {
  let s = "";
  for (const n of v) s += String.fromCharCode(n);
  return btoa(s);
}, "b64e");
var b64d = /* @__PURE__ */ __name((v) => Uint8Array.from(atob(v), (c) => c.charCodeAt(0)), "b64d");
var hexid = /* @__PURE__ */ __name((n = 16) => {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, (x) => x.toString(16).padStart(2, "0")).join("");
}, "hexid");
var nowSec = /* @__PURE__ */ __name(() => Math.floor(Date.now() / 1e3), "nowSec");
async function fkey(env) {
  const master = await crypto.subtle.importKey("raw", te.encode(env.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({
    name: "HKDF",
    hash: "SHA-256",
    salt: te.encode("Ounerk-v1"),
    info: te.encode("OCI-feature-store")
  }, master, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
__name(fkey, "fkey");
async function seal(env, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await fkey(env), te.encode(value));
  return { ciphertext: b64e(new Uint8Array(data)), iv: b64e(iv) };
}
__name(seal, "seal");
async function unseal(env, ciphertext, iv) {
  const data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, await fkey(env), b64d(ciphertext));
  return td.decode(data);
}
__name(unseal, "unseal");
function derLen(n) {
  if (n < 128) return [n];
  const a = [];
  while (n > 0) {
    a.unshift(n & 255);
    n >>= 8;
  }
  return [128 | a.length, ...a];
}
__name(derLen, "derLen");
function der(tag, body) {
  const h = Uint8Array.from([tag, ...derLen(body.length)]);
  const o = new Uint8Array(h.length + body.length);
  o.set(h);
  o.set(body, h.length);
  return o;
}
__name(der, "der");
function cat(parts) {
  const o = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let i = 0;
  for (const p of parts) {
    o.set(p, i);
    i += p.length;
  }
  return o;
}
__name(cat, "cat");
function pkcs8(pem2) {
  const label = (pem2.match(/-----BEGIN ([^-]+)-----/) || [])[1] || "";
  const raw = b64d(pem2.replace(/-----BEGIN [^-]+-----|-----END [^-]+-----|\s/g, ""));
  if (label === "RSA PRIVATE KEY") {
    const oid = Uint8Array.from([6, 9, 42, 134, 72, 134, 247, 13, 1, 1, 1, 5, 0]);
    return der(48, cat([Uint8Array.from([2, 1, 0]), der(48, oid), der(4, raw)]));
  }
  return raw;
}
__name(pkcs8, "pkcs8");
async function signedRequest(c, method, path, body, service = "iaas") {
  const host = service + "." + c.region + (service === "usageapi" || service === "email" ? ".oci.oraclecloud.com" : ".oraclecloud.com");
  const date = (/* @__PURE__ */ new Date()).toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers = { date };
  if (body !== void 0) {
    const bytes = te.encode(body);
    const digest = b64e(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    headers["content-type"] = "application/json";
    headers["x-content-sha256"] = digest;
    lines.push("content-type: application/json", "content-length: " + bytes.length, "x-content-sha256: " + digest);
  }
  const key2 = await crypto.subtle.importKey(
    "pkcs8",
    pkcs8(c.privateKey),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = b64e(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key2, te.encode(lines.join("\n")))));
  const signed = body !== void 0 ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint + '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + signature + '"';
  const response = await fetch("https://" + host + path, { method, headers, body });
  const text = await response.text();
  return { response, text };
}
__name(signedRequest, "signedRequest");
async function signedBinaryRequest(c, method, path, body, service = "objectstorage", contentType = "application/octet-stream") {
  const host = service + "." + c.region + (service === "usageapi" || service === "email" ? ".oci.oraclecloud.com" : ".oraclecloud.com");
  const date = (/* @__PURE__ */ new Date()).toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers = { date };
  if (body !== void 0) {
    const digest = b64e(new Uint8Array(await crypto.subtle.digest("SHA-256", body)));
    headers["content-type"] = contentType;
    headers["content-length"] = String(body.length);
    headers["x-content-sha256"] = digest;
    lines.push("content-type: " + contentType, "content-length: " + body.length, "x-content-sha256: " + digest);
  }
  const key2 = await crypto.subtle.importKey(
    "pkcs8",
    pkcs8(c.privateKey),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = b64e(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key2, te.encode(lines.join("\n")))));
  const signed = body !== void 0 ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint + '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + signature + '"';
  const response = await fetch("https://" + host + path, { method, headers, body });
  const bytes = new Uint8Array(await response.arrayBuffer());
  return { response, bytes };
}
__name(signedBinaryRequest, "signedBinaryRequest");
async function readAccount(env, id) {
  const r = await env.DB.prepare("SELECT * FROM oci_accounts WHERE id=?").bind(id).first();
  if (!r) return null;
  return {
    id: r.id,
    name: r.name,
    tenancyOCID: r.tenancy_ocid,
    userOCID: r.user_ocid,
    fingerprint: r.fingerprint,
    region: r.region,
    compartmentOCID: r.compartment_ocid,
    privateKey: await unseal(env, r.private_key_ciphertext, r.private_key_iv)
  };
}
__name(readAccount, "readAccount");
async function migrateLegacyAccount(env) {
  const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM oci_accounts").first();
  if (Number(count?.n || 0) > 0) return;
  const old = await env.DB.prepare("SELECT ciphertext,iv FROM app_config WHERE id=1").first();
  if (!old) return;
  const master = await crypto.subtle.importKey("raw", te.encode(env.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  const legacyKey = await crypto.subtle.deriveKey({
    name: "HKDF",
    hash: "SHA-256",
    salt: te.encode("Ounerk-v1"),
    info: te.encode("OCI-private-config")
  }, master, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(old.iv) }, legacyKey, b64d(old.ciphertext));
  const c = JSON.parse(td.decode(plain));
  const encrypted = await seal(env, c.privateKey);
  const id = hexid(), now = nowSec();
  await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)").bind(id, "\u9ED8\u8BA4 OCI \u8D26\u53F7", c.tenancyOCID, c.userOCID, c.fingerprint, c.region, c.compartmentOCID, encrypted.ciphertext, encrypted.iv, "unknown", now, now).run();
}
__name(migrateLegacyAccount, "migrateLegacyAccount");
async function accountRows(env) {
  const r = await env.DB.prepare("SELECT id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,status,last_error,last_checked_at,created_at,updated_at FROM oci_accounts ORDER BY updated_at DESC").all();
  return r.results || [];
}
__name(accountRows, "accountRows");
async function listAll(c, path, service = "iaas") {
  let next = "";
  const out = [];
  for (let i = 0; i < 20; i++) {
    const sep = path.includes("?") ? "&" : "?";
    const x = await signedRequest(c, "GET", path + (next ? sep + "page=" + encodeURIComponent(next) : ""), void 0, service);
    if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 700));
    const page2 = JSON.parse(x.text);
    out.push(...Array.isArray(page2) ? page2 : []);
    const h = x.response.headers.get("opc-next-page");
    if (!h) break;
    next = h;
  }
  return out;
}
__name(listAll, "listAll");
async function writeTaskLog(env, taskId, accountId, level, message, detail) {
  await env.DB.prepare("INSERT INTO task_logs(task_id,account_id,level,message,detail,created_at) VALUES(?,?,?,?,?,?)").bind(taskId, accountId, level, message, detail || null, nowSec()).run();
}
__name(writeTaskLog, "writeTaskLog");
async function secretGet(env, key2) {
  const r = await env.DB.prepare("SELECT ciphertext,iv FROM system_secrets WHERE key=?").bind(key2).first();
  return r ? unseal(env, r.ciphertext, r.iv) : null;
}
__name(secretGet, "secretGet");
async function secretPut(env, key2, value) {
  const x = await seal(env, value);
  await env.DB.prepare("INSERT INTO system_secrets(key,ciphertext,iv,updated_at) VALUES(?,?,?,?) ON CONFLICT(key) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv,updated_at=excluded.updated_at").bind(key2, x.ciphertext, x.iv, nowSec()).run();
}
__name(secretPut, "secretPut");
var b32chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function base32Encode(data) {
  let bits = 0, value = 0, out = "";
  for (const byte of data) {
    value = value << 8 | byte;
    bits += 8;
    while (bits >= 5) {
      out += b32chars[value >>> bits - 5 & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += b32chars[value << 5 - bits & 31];
  return out;
}
__name(base32Encode, "base32Encode");
function base32Decode(text) {
  let bits = 0, value = 0;
  const out = [];
  for (const ch of text.toUpperCase().replace(/=|\s/g, "")) {
    const n = b32chars.indexOf(ch);
    if (n < 0) continue;
    value = value << 5 | n;
    bits += 5;
    if (bits >= 8) {
      out.push(value >>> bits - 8 & 255);
      bits -= 8;
    }
  }
  return Uint8Array.from(out);
}
__name(base32Decode, "base32Decode");
async function totpCode(secret, at = Date.now()) {
  const key2 = await crypto.subtle.importKey("raw", base32Decode(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const counter = Math.floor(at / 3e4);
  const msg = new Uint8Array(8);
  let n = counter;
  for (let i = 7; i >= 0; i--) {
    msg[i] = n & 255;
    n = Math.floor(n / 256);
  }
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key2, msg));
  const offset = mac[mac.length - 1] & 15;
  const bin = (mac[offset] & 127) << 24 | (mac[offset + 1] & 255) << 16 | (mac[offset + 2] & 255) << 8 | mac[offset + 3] & 255;
  return String(bin % 1e6).padStart(6, "0");
}
__name(totpCode, "totpCode");
async function verifyTotp(env, code, pending = false) {
  const secret = await secretGet(env, pending ? "totp.pending" : "totp.active");
  if (!secret || !/^\d{6}$/.test(code)) return false;
  for (const offset of [-3e4, 0, 3e4]) if (await totpCode(secret, Date.now() + offset) === code) return true;
  return false;
}
__name(verifyTotp, "verifyTotp");
async function isTotpEnabled(env) {
  return !!await secretGet(env, "totp.active");
}
__name(isTotpEnabled, "isTotpEnabled");
async function notifyTelegram(env, text) {
  const token2 = await secretGet(env, "telegram.bot_token");
  const chat = await secretGet(env, "telegram.chat_id");
  if (!token2 || !chat) return false;
  const r = await fetch("https://api.telegram.org/bot" + token2 + "/sendMessage", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.ok === false) throw new Error(d.description || "Telegram API " + r.status);
  return true;
}
__name(notifyTelegram, "notifyTelegram");
function errText(x) {
  return x instanceof Error ? x.message : String(x);
}
__name(errText, "errText");
async function audit(env, action, id, detail) {
  await env.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind(action, id, JSON.stringify(detail ?? {}), nowSec()).run();
}
__name(audit, "audit");
async function getInstanceVnic(c, iid) {
  const p = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(iid));
  const a = p.find((x) => x.lifecycleState === "ATTACHED" && x.vnicId);
  if (!a) throw new Error("\u5B9E\u4F8B\u6CA1\u6709\u5DF2\u9644\u52A0\u7684 VNIC");
  const v = await signedRequest(c, "GET", "/20160918/vnics/" + encodeURIComponent(a.vnicId));
  if (!v.response.ok) throw new Error("\u8BFB\u53D6 VNIC \u5931\u8D25\uFF1A" + v.response.status);
  return JSON.parse(v.text);
}
__name(getInstanceVnic, "getInstanceVnic");
function ipv4ToInt(ip) {
  const p = ip.split(".");
  if (p.length !== 4 || p.some((x) => !/^\d{1,3}$/.test(x) || Number(x) > 255)) return null;
  return p.reduce((n, x) => n * 256 + Number(x) >>> 0, 0);
}
__name(ipv4ToInt, "ipv4ToInt");
function inCidrs(ip, cidrs) {
  if (!cidrs || !cidrs.length) return true;
  const value = ipv4ToInt(ip);
  if (value === null) return false;
  return cidrs.some((c) => {
    const [base, bitsRaw] = String(c).split("/");
    if (!base || !bitsRaw) return false;
    const n = ipv4ToInt(base);
    const bits = Number(bitsRaw);
    if (n === null || !Number.isInteger(bits) || bits < 0 || bits > 32) return false;
    const mask = bits === 0 ? 0 : 4294967295 << 32 - bits >>> 0;
    return (value & mask) >>> 0 === (n & mask) >>> 0;
  });
}
__name(inCidrs, "inCidrs");
async function changeIPv4(env, c, iid, reservedId, cidrs) {
  const v = await getInstanceVnic(c, iid);
  const vnic = v.vnic || v;
  const privs = await listAll(c, "/20160918/privateIps?vnicId=" + encodeURIComponent(vnic.id));
  const priv = privs.find((x) => x.isPrimary) || privs[0];
  if (!priv?.id) throw new Error("\u627E\u4E0D\u5230 VNIC \u79C1\u7F51 IP");
  if (reservedId) {
    const current = await signedRequest(c, "GET", "/20160918/publicIps/" + encodeURIComponent(reservedId));
    if (!current.response.ok) throw new Error("\u8BFB\u53D6\u9884\u7559 IP \u5931\u8D25\uFF1A" + current.text.slice(0, 400));
    const existing = JSON.parse(current.text), ip = existing.ipAddress || "";
    if (!inCidrs(ip, cidrs)) throw new Error("\u9884\u7559 IPv4 \u4E0D\u5728\u6307\u5B9A CIDR \u8303\u56F4\u5185\uFF0C\u672A\u6267\u884C\u7ED1\u5B9A");
    const put = await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(reservedId), JSON.stringify({ privateIpId: priv.id }));
    if (!put.response.ok) throw new Error("\u7ED1\u5B9A\u9884\u7559 IP \u5931\u8D25\uFF1A" + put.text.slice(0, 500));
    return { ip, privateIpId: priv.id };
  }
  const old = await listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID));
  for (const ip of old) {
    if (ip.privateIpId === priv.id && String(ip.lifetime).toUpperCase() === "EPHEMERAL" && ip.id) {
      await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(ip.id));
    }
  }
  const made = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
    compartmentId: c.compartmentOCID,
    lifetime: "EPHEMERAL",
    privateIpId: priv.id
  }));
  if (!made.response.ok) throw new Error("\u521B\u5EFA IPv4 \u5931\u8D25\uFF1A" + made.text.slice(0, 500));
  const item = JSON.parse(made.text);
  if (!inCidrs(item.ipAddress || "", cidrs)) {
    if (item.id) await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(item.id));
    throw new Error("\u65B0\u5206\u914D IPv4 \u4E0D\u5728\u6307\u5B9A CIDR \u8303\u56F4\u5185\uFF0C\u7A0D\u540E\u91CD\u8BD5");
  }
  return { ip: item.ipAddress || "", publicIpId: item.id, privateIpId: priv.id };
}
__name(changeIPv4, "changeIPv4");
async function changeIPv6(c, iid, enable) {
  const v = await getInstanceVnic(c, iid);
  const vnic = v.vnic || v;
  const old = await listAll(c, "/20160918/ipv6s?vnicId=" + encodeURIComponent(vnic.id));
  if (!enable) {
    for (const x of old) if (x.id) await signedRequest(c, "DELETE", "/20160918/ipv6s/" + encodeURIComponent(x.id));
    return { ipv6: [] };
  }
  if (old.length) return { ipv6: old };
  const made = await signedRequest(c, "POST", "/20160918/ipv6s", JSON.stringify({ vnicId: vnic.id }));
  if (!made.response.ok) throw new Error("\u5206\u914D IPv6 \u5931\u8D25\uFF1A" + made.text.slice(0, 500));
  return { ipv6: [JSON.parse(made.text)] };
}
__name(changeIPv6, "changeIPv6");
async function handleDns(env, req, u) {
  const token2 = await secretGet(env, "cloudflare.api_token");
  if (u.pathname === "/api/dns/status" && req.method === "GET") return fjson({ configured: !!token2 });
  if (!u.pathname.startsWith("/api/dns/")) return null;
  if (!token2) return fjson({ error: "\u8BF7\u5148\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u914D\u7F6E Cloudflare API Token" }, 400);
  const cf = /* @__PURE__ */ __name(async (path, method = "GET", body) => {
    const r = await fetch("https://api.cloudflare.com/client/v4" + path, {
      method,
      headers: { authorization: "Bearer " + token2, "content-type": "application/json" },
      body: body === void 0 ? void 0 : JSON.stringify(body)
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.success === false) throw new Error(d.errors?.map((x) => x.message).join("; ") || "Cloudflare API " + r.status);
    return d;
  }, "cf");
  try {
    if (u.pathname === "/api/dns/zones" && req.method === "GET") {
      const d = await cf("/zones?per_page=100&order=name");
      return fjson({ items: (d.result || []).map((x) => ({ id: x.id, name: x.name, status: x.status })) });
    }
    const m = u.pathname.match(/^\/api\/dns\/zones\/([^/]+)\/records(?:\/([^/]+))?$/);
    if (m) {
      const zid = encodeURIComponent(m[1]), rid = m[2] ? encodeURIComponent(m[2]) : "";
      if (!rid && req.method === "GET") {
        const d = await cf("/zones/" + zid + "/dns_records?per_page=100");
        return fjson({ items: d.result || [] });
      }
      if (!rid && req.method === "POST") {
        const b = await req.json();
        const d = await cf("/zones/" + zid + "/dns_records", "POST", b);
        return fjson({ item: d.result }, 201);
      }
      if (rid && req.method === "PUT") {
        const b = await req.json();
        const d = await cf("/zones/" + zid + "/dns_records/" + rid, "PUT", b);
        return fjson({ item: d.result });
      }
      if (rid && req.method === "DELETE") {
        await cf("/zones/" + zid + "/dns_records/" + rid, "DELETE");
        return fjson({ ok: true });
      }
    }
  } catch (e) {
    return fjson({ error: errText(e) }, 400);
  }
  return fjson({ error: "DNS API \u4E0D\u5B58\u5728" }, 404);
}
__name(handleDns, "handleDns");
async function handleOciFeatures(req, env) {
  const u = new URL(req.url);
  try {
    if (u.pathname === "/api/accounts" && req.method === "GET") {
      await migrateLegacyAccount(env);
      return fjson({ items: await accountRows(env) });
    }
    if (u.pathname === "/api/accounts" && req.method === "POST") {
      const b = await req.json();
      const name = String(b.name || "").trim();
      const region = String(b.region || "").trim();
      const privateKey = String(b.privateKey || "").trim();
      if (!name || !b.tenancyOCID || !b.userOCID || !b.fingerprint || !b.compartmentOCID || !/^[a-z0-9-]+$/.test(region) || !privateKey.includes("-----BEGIN"))
        return fjson({ error: "\u8D26\u53F7\u540D\u79F0\u3001OCI OCID\u3001Fingerprint\u3001Region\u3001Compartment \u548C PEM \u79C1\u94A5\u5FC5\u987B\u5B8C\u6574\u586B\u5199" }, 400);
      try {
        await crypto.subtle.importKey("pkcs8", pkcs8(privateKey), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
      } catch {
        return fjson({ error: "OCI \u79C1\u94A5\u65E0\u6CD5\u89E3\u6790\uFF0C\u8BF7\u4F7F\u7528\u672A\u52A0\u5BC6 PKCS#8 \u6216 RSA PEM" }, 400);
      }
      const id = hexid();
      const encrypted = await seal(env, privateKey);
      const now = nowSec();
      await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(id, name, b.tenancyOCID, b.userOCID, b.fingerprint, region, b.compartmentOCID, encrypted.ciphertext, encrypted.iv, now, now).run();
      await audit(env, "OCI_ACCOUNT_CREATE", id, { name, region });
      return fjson({ ok: true, id }, 201);
    }
    const am = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)(?:\/(.*))?$/);
    if (am) {
      const id = am[1], action = am[2] || "";
      const c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI \u914D\u7F6E\u4E0D\u5B58\u5728" }, 404);
      if (!action && req.method === "GET") {
        const rows = await accountRows(env);
        return fjson({ item: rows.find((x) => x.id === id) });
      }
      if (!action && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM oci_accounts WHERE id=?").bind(id).run();
        await audit(env, "OCI_ACCOUNT_DELETE", id, {});
        return fjson({ ok: true });
      }
      if (!action && req.method === "PATCH") {
        const b = await req.json();
        await env.DB.prepare("UPDATE oci_accounts SET name=COALESCE(?,name),region=COALESCE(?,region),compartment_ocid=COALESCE(?,compartment_ocid),updated_at=? WHERE id=?").bind(b.name || null, b.region || null, b.compartmentOCID || null, nowSec(), id).run();
        if (b.privateKey) {
          const x = await seal(env, String(b.privateKey));
          await env.DB.prepare("UPDATE oci_accounts SET private_key_ciphertext=?,private_key_iv=?,updated_at=? WHERE id=?").bind(x.ciphertext, x.iv, nowSec(), id).run();
        }
        await audit(env, "OCI_ACCOUNT_UPDATE", id, { name: b.name, region: b.region });
        return fjson({ ok: true });
      }
      if (action === "plan-type" && req.method === "POST") {
        const b = await req.json();
        const plan = String(b.planType || "");
        if (!["free", "paid", "trial", "unknown"].includes(plan)) return fjson({ error: "\u5957\u9910\u7C7B\u578B\u65E0\u6548" }, 400);
        await env.DB.prepare("UPDATE oci_accounts SET plan_type=?,updated_at=? WHERE id=?").bind(plan, nowSec(), id).run();
        return fjson({ ok: true, planType: plan });
      }
      if (action === "compartments" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/compartments?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&accessLevel=ACCESSIBLE&compartmentIdInSubtree=true&limit=100", void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "regions" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/regionSubscriptions?tenancyId=" + encodeURIComponent(c.tenancyOCID), void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "batch-launch" && req.method === "POST") {
        const b = await req.json();
        const count = Math.max(1, Math.min(20, Number(b.targetCount) || 1));
        if (!b.availabilityDomain || !b.shape || !b.imageId || !b.subnetId) return fjson({ error: "\u53EF\u7528\u57DF\u3001Shape\u3001\u955C\u50CF\u548C\u5B50\u7F51\u5FC5\u586B" }, 400);
        const taskId = hexid(), now = nowSec();
        const payload = { availabilityDomain: b.availabilityDomain, shape: b.shape, imageId: b.imageId, subnetId: b.subnetId, displayName: b.displayName, ocpus: b.ocpus, memoryInGBs: b.memoryInGBs, bootVolumeSizeInGBs: b.bootVolumeSizeInGBs, sshPublicKey: b.sshPublicKey, assignPublicIp: b.assignPublicIp };
        await env.DB.prepare("INSERT INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,interval_sec,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(taskId, id, "launch", "running", "\u6279\u91CF\u5F00\u673A " + count + " \u53F0", JSON.stringify(payload), count, Math.max(30, Number(b.intervalSec) || 60), now, now, now).run();
        await writeTaskLog(env, taskId, id, "info", "\u6279\u91CF\u5F00\u673A\u4EFB\u52A1\u5DF2\u521B\u5EFA\uFF0C\u76EE\u6807\u6570\u91CF " + count);
        return fjson({ ok: true, taskId, targetCount: count }, 202);
      }
      if (action === "test" && req.method === "POST") {
        const x = await signedRequest(c, "GET", "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=1");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await env.DB.prepare("UPDATE oci_accounts SET status='valid',last_error=NULL,last_checked_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), id).run();
        return fjson({ ok: true, message: "OCI API \u7B7E\u540D\u8BA4\u8BC1\u6210\u529F" });
      }
      if (action === "instances" && req.method === "POST") {
        const b = await req.json();
        if (!b.availabilityDomain || !b.shape || !b.imageId || !b.subnetId || !b.displayName) return fjson({ error: "\u53EF\u7528\u57DF\u3001Shape\u3001\u955C\u50CF\u3001\u5B50\u7F51\u548C\u540D\u79F0\u5FC5\u586B" }, 400);
        const ocpus = Number(b.ocpus || 1), memory = Number(b.memoryInGBs || 6), boot = Number(b.bootVolumeSizeInGBs || 50);
        if (ocpus <= 0 || ocpus > 128 || memory < 1 || memory > 2048 || boot < 50 || boot > 32768) return fjson({ error: "CPU\u3001\u5185\u5B58\u6216\u542F\u52A8\u5377\u5BB9\u91CF\u8D85\u51FA\u8303\u56F4" }, 400);
        const body = {
          availabilityDomain: b.availabilityDomain,
          compartmentId: c.compartmentOCID,
          displayName: String(b.displayName).slice(0, 100),
          shape: b.shape,
          shapeConfig: { ocpus, memoryInGBs: memory },
          sourceDetails: { sourceType: "image", imageId: b.imageId, bootVolumeSizeInGBs: boot },
          createVnicDetails: { subnetId: b.subnetId, assignPublicIp: b.assignPublicIp !== false }
        };
        if (b.sshPublicKey) body.metadata = { ssh_authorized_keys: String(b.sshPublicKey).trim() };
        const x = await signedRequest(c, "POST", "/20160918/instances", JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 700) }, 502);
        const item = JSON.parse(x.text);
        await audit(env, "INSTANCE_CREATE", item.id, { shape: b.shape, displayName: b.displayName });
        return fjson({ item }, 202);
      }
      if (action === "instances" && req.method === "GET") {
        const items = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100");
        return fjson({ items });
      }
      if (action === "launch-options" && req.method === "GET") {
        const [ads, shapes, images, subnets] = await Promise.all([
          listAll(c, "/20160918/availabilityDomains?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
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
        const b = await req.json();
        if (!b.cidrBlock || !b.displayName) return fjson({ error: "VCN \u540D\u79F0\u548C CIDR \u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/vcns", JSON.stringify({
          compartmentId: c.compartmentOCID,
          displayName: b.displayName,
          cidrBlock: b.cidrBlock,
          dnsLabel: b.dnsLabel || void 0
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VCN_CREATE", JSON.parse(x.text).id, { cidrBlock: b.cidrBlock });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "subnets" && req.method === "POST") {
        const b = await req.json();
        if (!b.vcnId || !b.cidrBlock || !b.displayName) return fjson({ error: "VCN\u3001\u5B50\u7F51\u540D\u79F0\u548C CIDR \u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/subnets", JSON.stringify({
          compartmentId: c.compartmentOCID,
          vcnId: b.vcnId,
          displayName: b.displayName,
          cidrBlock: b.cidrBlock,
          routeTableId: b.routeTableId,
          securityListIds: b.securityListIds || [],
          dhcpOptionsId: b.dhcpOptionsId,
          prohibitPublicIpOnVnic: b.prohibitPublicIpOnVnic === true
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "SUBNET_CREATE", JSON.parse(x.text).id, { cidrBlock: b.cidrBlock });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      const deleteNet = action.match(/^(vcns|subnets)\/(ocid1\.(?:vcn|subnet)\.[^/]+)$/);
      if (deleteNet && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664\u7F51\u7EDC\u8D44\u6E90\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const path = deleteNet[1] === "vcns" ? "/20160918/vcns/" : "/20160918/subnets/";
        const x = await signedRequest(c, "DELETE", path + encodeURIComponent(deleteNet[2]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, deleteNet[1] === "vcns" ? "VCN_DELETE" : "SUBNET_DELETE", deleteNet[2], {});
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
      if (action === "reserved-ips" && req.method === "GET") {
        return fjson({ items: await listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID)) });
      }
      if (action === "reserved-ips" && req.method === "POST") {
        const b = await req.json();
        const x = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
          compartmentId: c.compartmentOCID,
          lifetime: "RESERVED",
          displayName: String(b.displayName || "Ounerk-reserved")
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        const item = JSON.parse(x.text);
        await audit(env, "RESERVED_IP_CREATE", item.id, { ip: item.ipAddress });
        return fjson({ item }, 201);
      }
      const rip = action.match(/^reserved-ips\/(ocid1\.publicip\.[^/]+)$/);
      if (rip && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664\u9884\u7559 IP \u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(rip[1]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "RESERVED_IP_DELETE", rip[1], {});
        return fjson({ ok: true });
      }
      if (rip && req.method === "POST") {
        const b = await req.json();
        if (!b.privateIpId) return fjson({ error: "\u7F3A\u5C11\u76EE\u6807 privateIpId" }, 400);
        const x = await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(rip[1]), JSON.stringify({ privateIpId: b.privateIpId }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "RESERVED_IP_ATTACH", rip[1], { privateIpId: b.privateIpId });
        return fjson({ item: JSON.parse(x.text) });
      }
      if (action === "volume-attachments" && req.method === "POST") {
        const b = await req.json();
        if (!b.instanceId || !b.volumeId) return fjson({ error: "instanceId \u548C volumeId \u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/volumeAttachments", JSON.stringify({
          instanceId: b.instanceId,
          volumeId: b.volumeId,
          type: b.type || "iscsi",
          displayName: b.displayName || "Ounerk-volume"
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        const item = JSON.parse(x.text);
        await audit(env, "VOLUME_ATTACH", item.id, { instanceId: b.instanceId, volumeId: b.volumeId });
        return fjson({ item }, 202);
      }
      if (action === "volume-attachments" && req.method === "DELETE") {
        const aid = u.searchParams.get("attachmentId") || "";
        if (!aid.startsWith("ocid1.volumeattachment.")) return fjson({ error: "volume attachment OCID \u65E0\u6548" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/volumeAttachments/" + encodeURIComponent(aid));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VOLUME_DETACH", aid, {});
        return fjson({ ok: true }, 202);
      }
      const vm = action.match(/^(volumes|boot-volumes)\/(ocid1\.(?:volume|bootvolume)\.[^/]+)$/);
      if (vm && req.method === "PATCH") {
        const b = await req.json(), boot = vm[1] === "boot-volumes";
        const path = boot ? "/20160918/bootVolumes/" : "/20160918/volumes/";
        const body = {};
        if (Number(b.sizeInGBs) > 0) body.sizeInGBs = Number(b.sizeInGBs);
        if (Number(b.vpusPerGB) >= 0) body.vpusPerGB = Number(b.vpusPerGB);
        if (!Object.keys(body).length) return fjson({ error: "\u8BF7\u586B\u5199\u6269\u5BB9\u5BB9\u91CF\u6216 VPU" }, 400);
        const x = await signedRequest(c, "PUT", path + encodeURIComponent(vm[2]), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, boot ? "BOOT_VOLUME_UPDATE" : "VOLUME_UPDATE", vm[2], body);
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      if (vm && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664\u5377\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const path = vm[1] === "boot-volumes" ? "/20160918/bootVolumes/" : "/20160918/volumes/";
        const x = await signedRequest(c, "DELETE", path + encodeURIComponent(vm[2]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, vm[1] === "boot-volumes" ? "BOOT_VOLUME_DELETE" : "VOLUME_DELETE", vm[2], {});
        return fjson({ ok: true }, 202);
      }
      const vnicRoute = action.match(/^instances\/(ocid1\.instance\.[^/]+)\/vnics(?:\/(ocid1\.vnicattachment\.[^/]+))?$/);
      if (vnicRoute && req.method === "GET" && !vnicRoute[2]) {
        const items = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(vnicRoute[1]));
        return fjson({ items });
      }
      if (vnicRoute && req.method === "POST" && !vnicRoute[2]) {
        const b = await req.json();
        if (!b.subnetId) return fjson({ error: "\u8BF7\u5148\u9009\u62E9\u5B50\u7F51" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/vnicAttachments", JSON.stringify({
          instanceId: vnicRoute[1],
          createVnicDetails: { subnetId: b.subnetId, assignPublicIp: b.assignPublicIp !== false, displayName: b.displayName || "Ounerk-VNIC" }
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_ATTACH", vnicRoute[1], { subnetId: b.subnetId });
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      if (vnicRoute && req.method === "PATCH" && vnicRoute[2]) {
        const b = await req.json();
        if (!b.vnicId) return fjson({ error: "\u4FEE\u6539 VNIC \u9700\u8981 vnicId" }, 400);
        const body = {};
        if (b.displayName) body.displayName = b.displayName;
        if (b.hostnameLabel) body.hostnameLabel = b.hostnameLabel;
        if (b.skipSourceDestCheck !== void 0) body.skipSourceDestCheck = !!b.skipSourceDestCheck;
        const x = await signedRequest(c, "PUT", "/20160918/vnics/" + encodeURIComponent(b.vnicId), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_UPDATE", b.vnicId, body);
        return fjson({ item: JSON.parse(x.text) });
      }
      if (vnicRoute && req.method === "DELETE" && vnicRoute[2]) {
        const x = await signedRequest(c, "DELETE", "/20160918/vnicAttachments/" + encodeURIComponent(vnicRoute[2]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_DETACH", vnicRoute[2], {});
        return fjson({ ok: true }, 202);
      }
      const sec = action.match(/^security-lists\/(ocid1\.securitylist\.[^/]+)$/);
      if (sec && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/securityLists/" + encodeURIComponent(sec[1]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ item: JSON.parse(x.text) });
      }
      if (sec && req.method === "PATCH") {
        const b = await req.json();
        const current = await signedRequest(c, "GET", "/20160918/securityLists/" + encodeURIComponent(sec[1]));
        if (!current.response.ok) return fjson({ error: "\u8BFB\u53D6\u5B89\u5168\u5217\u8868\u5931\u8D25\uFF1A" + current.response.status }, 502);
        const old = JSON.parse(current.text);
        const body = {
          displayName: b.displayName || old.displayName,
          ingressSecurityRules: Array.isArray(b.ingressSecurityRules) ? b.ingressSecurityRules : old.ingressSecurityRules,
          egressSecurityRules: Array.isArray(b.egressSecurityRules) ? b.egressSecurityRules : old.egressSecurityRules
        };
        const x = await signedRequest(c, "PUT", "/20160918/securityLists/" + encodeURIComponent(sec[1]), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "SECURITY_LIST_UPDATE", sec[1], { ingress: body.ingressSecurityRules.length, egress: body.egressSecurityRules.length });
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      const userRoute = action.match(/^iam\/users\/(ocid1\.user\.[^/]+)$/);
      if (userRoute && req.method === "PATCH") {
        const b = await req.json();
        const x = await signedRequest(c, "PUT", "/20160918/users/" + encodeURIComponent(userRoute[1]), JSON.stringify({
          email: b.email,
          description: b.description,
          freeformTags: b.freeformTags
        }), "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_UPDATE", userRoute[1], { emailChanged: !!b.email });
        return fjson({ item: JSON.parse(x.text) });
      }
      if (userRoute && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664 IAM \u7528\u6237\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/users/" + encodeURIComponent(userRoute[1]), void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_DELETE", userRoute[1], {});
        return fjson({ ok: true }, 202);
      }
      const iid = action.match(/^instances\/(ocid1\.instance\.[^/]+)(?:\/(.*))?$/);
      if (iid) {
        const instanceId = decodeURIComponent(iid[1]), sub = iid[2] || "";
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
            listAll(c, "/20160918/ipv6s?vnicId=" + encodeURIComponent(v.id))
          ]);
          return fjson({ vnic: v, privateIps, publicIps: publicIps.filter((x) => privateIps.some((p) => p.id === x.privateIpId)), ipv6 });
        }
        if (sub === "rename" && req.method === "PATCH") {
          const b = await req.json(), name = String(b.displayName || "").trim();
          if (!name) return fjson({ error: "\u5B9E\u4F8B\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A" }, 400);
          const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(instanceId), JSON.stringify({ displayName: name.slice(0, 100) }));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_RENAME", instanceId, { displayName: name });
          return fjson({ item: JSON.parse(x.text) });
        }
        if (sub === "action" && req.method === "POST") {
          const b = await req.json();
          if (!["START", "STOP", "SOFTRESET", "RESET"].includes(b.action)) return fjson({ error: "\u4E0D\u652F\u6301\u7684\u5B9E\u4F8B\u64CD\u4F5C" }, 400);
          const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(instanceId) + "?action=" + b.action, "{}");
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_" + b.action, instanceId, {});
          return fjson({ ok: true }, 202);
        }
        if (sub === "spec" && req.method === "PATCH") {
          const b = await req.json();
          const body = {};
          if (b.shape) body.shape = b.shape;
          if (b.ocpus || b.memoryInGBs) body.shapeConfig = { ocpus: Number(b.ocpus), memoryInGBs: Number(b.memoryInGBs) };
          if (!Object.keys(body).length) return fjson({ error: "\u8BF7\u586B\u5199\u76EE\u6807 Shape \u6216 CPU/\u5185\u5B58" }, 400);
          const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(instanceId), JSON.stringify(body));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_RESIZE", instanceId, body);
          return fjson({ ok: true, item: JSON.parse(x.text) }, 202);
        }
        if (sub === "terminate" && req.method === "POST") {
          const b = await req.json();
          if (b.confirm !== true) return fjson({ error: "\u7EC8\u6B62\u5B9E\u4F8B\u9700\u8981\u4E8C\u6B21\u786E\u8BA4" }, 400);
          const preserve = b.preserveBootVolume !== false;
          const x = await signedRequest(c, "DELETE", "/20160918/instances/" + encodeURIComponent(instanceId) + "?preserveBootVolume=" + String(preserve));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_TERMINATE", instanceId, { preserveBootVolume: preserve });
          return fjson({ ok: true }, 202);
        }
        if (sub === "change-ip" && req.method === "POST") {
          const b = await req.json();
          const r = await changeIPv4(env, c, instanceId, b.reservedIpId, b.cidrList);
          await audit(env, "INSTANCE_CHANGE_IPV4", instanceId, r);
          if (b.dnsRecord) {
            const token2 = await secretGet(env, "cloudflare.api_token");
            if (token2) await syncDnsFromWorker(token2, String(b.dnsRecord), r.ip, b.zoneId, !!b.proxied);
          }
          return fjson(r);
        }
        if (sub === "ipv6" && req.method === "POST") {
          const b = await req.json();
          const r = await changeIPv6(c, instanceId, b.enabled !== false);
          await audit(env, "INSTANCE_IPV6", instanceId, { enabled: b.enabled !== false, count: r.ipv6.length });
          return fjson(r);
        }
      }
      if (action === "quotas" && req.method === "GET") {
        const services = await listAll(c, "/20181025/services?compartmentId=" + encodeURIComponent(c.tenancyOCID), "limits").catch(() => []);
        const result = [];
        for (const s of services.slice(0, 12)) {
          const service = encodeURIComponent(s.name || "");
          const [defs, vals] = await Promise.all([
            listAll(c, "/20181025/limitDefinitions?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&serviceName=" + service, "limits").catch(() => []),
            listAll(c, "/20181025/limitValues?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&serviceName=" + service, "limits").catch(() => [])
          ]);
          const map = new Map(defs.map((d) => [d.name, d]));
          for (const v of vals) result.push({ service: s.name, name: v.name, description: map.get(v.name)?.description || "", value: v.value, availabilityDomain: v.availabilityDomain || "" });
        }
        return fjson({ items: result, services });
      }
      if (action === "tenant" && req.method === "GET") {
        const [tenant, regions, users] = await Promise.all([
          signedRequest(c, "GET", "/20160918/tenancies/" + encodeURIComponent(c.tenancyOCID), void 0, "identity"),
          signedRequest(c, "GET", "/20160918/regionSubscriptions?tenancyId=" + encodeURIComponent(c.tenancyOCID), void 0, "identity"),
          signedRequest(c, "GET", "/20160918/users?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&limit=100", void 0, "identity")
        ]);
        return fjson({
          tenancy: tenant.response.ok ? JSON.parse(tenant.text) : null,
          regions: regions.response.ok ? JSON.parse(regions.text) : [],
          users: users.response.ok ? JSON.parse(users.text) : []
        });
      }
      if (action === "iam/users" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/users?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&limit=100", void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "iam/users" && req.method === "POST") {
        const b = await req.json();
        if (!b.name || !b.email) return fjson({ error: "\u7528\u6237\u540D\u548C\u90AE\u7BB1\u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/users", JSON.stringify({
          compartmentId: c.tenancyOCID,
          name: b.name,
          description: b.description || b.name,
          email: b.email
        }), "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_CREATE", null, { name: b.name, email: b.email });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "serial-console" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/instanceConsoleConnections?compartmentId=" + encodeURIComponent(c.compartmentOCID), void 0);
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "serial-console" && req.method === "POST") {
        const b = await req.json();
        if (!b.publicKey) return fjson({ error: "\u521B\u5EFA\u4E32\u884C\u63A7\u5236\u53F0\u8FDE\u63A5\u9700\u8981 SSH \u516C\u94A5" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({
          compartmentId: c.compartmentOCID,
          instanceId: b.instanceId,
          publicKey: b.publicKey
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "serial-console" && req.method === "DELETE") {
        const connectionId = u.searchParams.get("connectionId") || "";
        if (!connectionId) return fjson({ error: "\u7F3A\u5C11 connectionId" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(connectionId));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ ok: true });
      }
      return fjson({ error: "\u8D26\u53F7\u8D44\u6E90\u63A5\u53E3\u4E0D\u5B58\u5728" }, 404);
    }
    if (u.pathname === "/api/oci-cidrs" && req.method === "GET") {
      const region = u.searchParams.get("region") || "";
      const r = await fetch("https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json", { cf: { cacheTtl: 3600, cacheEverything: true } });
      if (!r.ok) return fjson({ error: "\u83B7\u53D6 OCI \u5B98\u65B9 IP \u6BB5\u5931\u8D25\uFF1A" + r.status }, 502);
      const d = await r.json();
      const items = (d.regions || []).filter((x) => !region || x.region === region).flatMap((x) => (x.cidr ?? []).map((cidr) => ({ region: x.region, cidr: typeof cidr === "string" ? cidr : cidr.cidr })));
      return fjson({ items });
    }
    if (u.pathname === "/api/monitoring/rules" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM monitoring_rules ORDER BY created_at DESC").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/monitoring/rules" && req.method === "POST") {
      const b = await req.json();
      if (!await readAccount(env, String(b.accountId || ""))) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!["instance-health", "traffic-guard"].includes(b.ruleType)) return fjson({ error: "\u4E0D\u652F\u6301\u7684\u76D1\u63A7\u7C7B\u578B" }, 400);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO monitoring_rules(id,account_id,rule_type,enabled,threshold,action,settings_json,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(id, b.accountId, b.ruleType, b.enabled === false ? 0 : 1, Number(b.threshold || 0), b.action || "notify", JSON.stringify(b.settings || {}), now, now).run();
      return fjson({ ok: true, id }, 201);
    }
    const mr = u.pathname.match(/^\/api\/monitoring\/rules\/([a-f0-9]+)$/);
    if (mr && req.method === "PATCH") {
      const b = await req.json();
      await env.DB.prepare("UPDATE monitoring_rules SET enabled=COALESCE(?,enabled),threshold=COALESCE(?,threshold),action=COALESCE(?,action),settings_json=COALESCE(?,settings_json),updated_at=? WHERE id=?").bind(b.enabled === void 0 ? null : b.enabled ? 1 : 0, b.threshold === void 0 ? null : Number(b.threshold), b.action || null, b.settings === void 0 ? null : JSON.stringify(b.settings), nowSec(), mr[1]).run();
      return fjson({ ok: true });
    }
    if (mr && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM monitoring_rules WHERE id=?").bind(mr[1]).run();
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/domains" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM domain_monitors ORDER BY domain").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/domains" && req.method === "POST") {
      const b = await req.json(), domain = String(b.domain || "").trim().toLowerCase();
      if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(domain)) return fjson({ error: "\u57DF\u540D\u683C\u5F0F\u65E0\u6548" }, 400);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO domain_monitors(id,domain,enabled,created_at,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(domain) DO UPDATE SET enabled=1,updated_at=excluded.updated_at").bind(id, domain, 1, now, now).run();
      return fjson({ ok: true, id });
    }
    const dm = u.pathname.match(/^\/api\/domains\/([a-f0-9]+)$/);
    if (dm && req.method === "PATCH") {
      const b = await req.json();
      await env.DB.prepare("UPDATE domain_monitors SET enabled=?,updated_at=? WHERE id=?").bind(b.enabled ? 1 : 0, nowSec(), dm[1]).run();
      return fjson({ ok: true });
    }
    if (dm && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM domain_monitors WHERE id=?").bind(dm[1]).run();
      return fjson({ ok: true });
    }
    const traffic = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/traffic$/);
    if (traffic && req.method === "POST") {
      const c = await readAccount(env, traffic[1]);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const b = await req.json(), start = new Date(b.start || Date.now() - 7 * 864e5), end = new Date(b.end || Date.now());
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return fjson({ error: "\u65F6\u95F4\u8303\u56F4\u65E0\u6548" }, 400);
      const attachments = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID));
      const vnicIds = attachments.map((x) => x.vnicId).filter(Boolean);
      const rows = [];
      for (const vnicId of vnicIds.slice(0, 100)) {
        const queries = ["VnicFromNetworkBytes", "VnicToNetworkBytes"];
        const values = [];
        for (const metric of queries) {
          const query = metric + '[1h]{resourceId = "' + vnicId + '"}.sum()';
          const x = await signedRequest(c, "POST", "/20180401/metrics/actions/summarizeMetricsData", JSON.stringify({
            compartmentId: c.compartmentOCID,
            summarizeMetricsDataDetails: { namespace: "oci_vcn", query, startTime: start.toISOString(), endTime: end.toISOString() }
          }), "monitoring");
          if (!x.response.ok) throw new Error("OCI Monitoring " + x.response.status + ": " + x.text.slice(0, 400));
          const points = JSON.parse(x.text);
          values.push((points || []).reduce((sum, item) => sum + (item.aggregatedDatapoints || []).reduce((a, p) => a + Number(p.value || 0), 0), 0));
        }
        rows.push({ vnicId, inboundBytes: values[0] || 0, outboundBytes: values[1] || 0, totalBytes: (values[0] || 0) + (values[1] || 0) });
      }
      return fjson({ start: start.toISOString(), end: end.toISOString(), items: rows, totalBytes: rows.reduce((a, x) => a + x.totalBytes, 0) });
    }
    const cost = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/cost$/);
    if (cost && req.method === "POST") {
      const c = await readAccount(env, cost[1]);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const b = await req.json();
      const start = /* @__PURE__ */ new Date(b.startDate + "T00:00:00Z"), end = /* @__PURE__ */ new Date(b.endDate + "T00:00:00Z");
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return fjson({ error: "\u65E5\u671F\u8303\u56F4\u65E0\u6548" }, 400);
      end.setUTCDate(end.getUTCDate() + 1);
      const body = { tenantId: c.tenancyOCID, timeUsageStarted: start.toISOString(), timeUsageEnded: end.toISOString(), granularity: b.granularity || "DAILY", queryType: "COST", groupBy: ["service", "skuName"], isAggregateByTime: false };
      const x = await signedRequest(c, "POST", "/20200107/usage", JSON.stringify(body), "usageapi");
      if (!x.response.ok) return fjson({ error: "OCI Usage " + x.response.status + ": " + x.text.slice(0, 700) }, 502);
      return fjson({ result: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/namespace" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const x = await signedRequest(c, "GET", "/n/", void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI Object Storage " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ namespace: x.text.replace(/"/g, "").trim() });
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "";
      if (!ns) return fjson({ error: "\u7F3A\u5C11 Object Storage namespace" }, 400);
      const x = await signedRequest(c, "GET", "/n/" + encodeURIComponent(ns) + "/b?compartmentId=" + encodeURIComponent(c.compartmentOCID), void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ items: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "POST") {
      const b = await req.json(), c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!b.namespace || !b.name) return fjson({ error: "namespace \u548C Bucket \u540D\u79F0\u5FC5\u586B" }, 400);
      const x = await signedRequest(c, "POST", "/n/" + encodeURIComponent(b.namespace) + "/b", JSON.stringify({
        compartmentId: c.compartmentOCID,
        name: b.name,
        publicAccessType: b.publicAccessType || "NoPublicAccess",
        storageTier: b.storageTier || "Standard",
        versioning: b.versioning || "Disabled"
      }), "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await audit(env, "BUCKET_CREATE", b.name, { namespace: b.namespace });
      return fjson({ ok: true, item: x.text ? JSON.parse(x.text) : null }, 201);
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "DELETE") {
      if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664 Bucket \u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "";
      if (!ns || !bucket) return fjson({ error: "\u7F3A\u5C11 namespace \u6216 bucket" }, 400);
      const x = await signedRequest(c, "DELETE", "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket), void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await audit(env, "BUCKET_DELETE", bucket, { namespace: ns });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/object-storage/objects" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "";
      if (!ns || !bucket) return fjson({ error: "\u7F3A\u5C11 namespace \u6216 bucket" }, 400);
      const x = await signedRequest(c, "GET", "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o?limit=100", void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ items: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "PUT") {
      const b = await req.json(), c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!b.namespace || !b.bucket || !b.objectName || typeof b.dataBase64 !== "string") return fjson({ error: "namespace\u3001bucket\u3001objectName \u548C dataBase64 \u5FC5\u586B" }, 400);
      const bytes = b64d(b.dataBase64);
      if (bytes.length > 4 * 1024 * 1024) return fjson({ error: "\u5355\u6B21\u4E0A\u4F20\u9650\u5236 4 MB\uFF0C\u8BF7\u5206\u7247\u4E0A\u4F20\u5927\u6587\u4EF6" }, 413);
      const path = "/n/" + encodeURIComponent(b.namespace) + "/b/" + encodeURIComponent(b.bucket) + "/o/" + encodeURIComponent(b.objectName);
      const x = await signedBinaryRequest(c, "PUT", path, bytes, "objectstorage", b.contentType || "application/octet-stream");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      await audit(env, "OBJECT_UPLOAD", String(b.objectName), { bucket: b.bucket, size: bytes.length });
      return fjson({ ok: true, size: bytes.length }, 201);
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "", name = u.searchParams.get("objectName") || "";
      if (!ns || !bucket || !name) return fjson({ error: "\u7F3A\u5C11 namespace\u3001bucket \u6216 objectName" }, 400);
      const path = "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o/" + encodeURIComponent(name);
      const x = await signedBinaryRequest(c, "GET", path);
      if (x.bytes.length > 4 * 1024 * 1024) return fjson({ error: "\u5355\u6B21\u4E0B\u8F7D\u9650\u5236 4 MB\uFF0C\u8BF7\u4F7F\u7528\u5BF9\u8C61\u5B58\u50A8\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5927\u6587\u4EF6" }, 413);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      return fjson({ objectName: name, contentType: x.response.headers.get("content-type") || "application/octet-stream", dataBase64: b64e(x.bytes) });
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "DELETE") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "", name = u.searchParams.get("objectName") || "";
      if (!ns || !bucket || !name) return fjson({ error: "\u7F3A\u5C11 namespace\u3001bucket \u6216 objectName" }, 400);
      const path = "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o/" + encodeURIComponent(name);
      const x = await signedBinaryRequest(c, "DELETE", path);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      await audit(env, "OBJECT_DELETE", name, { bucket });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/system/totp" && req.method === "GET") {
      return fjson({ enabled: await isTotpEnabled(env), pending: !!await secretGet(env, "totp.pending") });
    }
    if (u.pathname === "/api/system/totp/generate" && req.method === "POST") {
      const secret = base32Encode(crypto.getRandomValues(new Uint8Array(20)));
      await secretPut(env, "totp.pending", secret);
      const uri = "otpauth://totp/Ounerk?secret=" + secret + "&issuer=Ounerk&algorithm=SHA1&digits=6&period=30";
      return fjson({ secret, otpauthUrl: uri });
    }
    if (u.pathname === "/api/system/totp/enable" && req.method === "POST") {
      const b = await req.json();
      if (!await verifyTotp(env, String(b.code || ""), true)) return fjson({ error: "\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" }, 400);
      const secret = await secretGet(env, "totp.pending");
      if (!secret) return fjson({ error: "\u8BF7\u5148\u751F\u6210 TOTP \u5BC6\u94A5" }, 400);
      await secretPut(env, "totp.active", secret);
      await env.DB.prepare("DELETE FROM system_secrets WHERE key='totp.pending'").run();
      return fjson({ ok: true, enabled: true });
    }
    if (u.pathname === "/api/system/totp/disable" && req.method === "POST") {
      const b = await req.json();
      if (!await verifyTotp(env, String(b.code || ""))) return fjson({ error: "\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" }, 400);
      await env.DB.prepare("DELETE FROM system_secrets WHERE key IN ('totp.active','totp.pending')").run();
      return fjson({ ok: true, enabled: false });
    }
    if (u.pathname === "/api/system/secrets" && req.method === "GET") {
      const keys = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
      const items = {};
      for (const k of keys) items[k] = !!await secretGet(env, k);
      return fjson({ items });
    }
    if (u.pathname === "/api/system/secrets" && req.method === "PUT") {
      const b = await req.json();
      const allowed = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
      for (const k of allowed) if (typeof b[k] === "string" && b[k].trim()) await secretPut(env, k, b[k].trim());
      await audit(env, "SYSTEM_SECRET_UPDATE", null, { keys: allowed.filter((k) => !!b[k]) });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/notifications/test" && req.method === "POST") {
      const sent = await notifyTelegram(env, "Ounerk \u901A\u77E5\u6D4B\u8BD5\u6210\u529F");
      if (!sent) return fjson({ error: "\u8BF7\u5148\u914D\u7F6E Telegram Bot Token \u548C Chat ID" }, 400);
      return fjson({ ok: true });
    }
    if (u.pathname.startsWith("/api/dns/")) return await handleDns(env, req, u);
    if (u.pathname === "/api/tasks" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT id,account_id,task_type,status,name,target_count,success_count,attempt_count,interval_sec,next_run_at,last_message,last_error,created_at,updated_at FROM tasks ORDER BY created_at DESC LIMIT 200").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/tasks" && req.method === "POST") {
      const b = await req.json();
      const id = hexid(), accountId = String(b.accountId || "");
      if (!await readAccount(env, accountId)) return fjson({ error: "OCI \u914D\u7F6E\u4E0D\u5B58\u5728" }, 404);
      if (!["launch", "change-ip", "resize", "change-ipv6"].includes(b.taskType)) return fjson({ error: "\u4E0D\u652F\u6301\u7684\u4EFB\u52A1\u7C7B\u578B" }, 400);
      const payload = JSON.stringify(b.payload || {});
      const interval = Math.max(30, Math.min(3600, Number(b.intervalSec) || 60));
      await env.DB.prepare("INSERT INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,interval_sec,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(id, accountId, b.taskType, "running", String(b.name || b.taskType), payload, Math.min(20, Math.max(1, Number(b.targetCount) || 1)), interval, nowSec(), nowSec(), nowSec()).run();
      await writeTaskLog(env, id, accountId, "info", "\u4EFB\u52A1\u5DF2\u521B\u5EFA");
      return fjson({ ok: true, id }, 201);
    }
    const tm = u.pathname.match(/^\/api\/tasks\/([a-f0-9]+)(?:\/(run))?$/);
    if (tm) {
      const id = tm[1];
      if (tm[2] === "run" && req.method === "POST") {
        await env.DB.prepare("UPDATE tasks SET next_run_at=?,status='running',updated_at=? WHERE id=?").bind(nowSec(), nowSec(), id).run();
        return fjson({ ok: true });
      }
      if (!tm[2] && req.method === "PATCH") {
        const b = await req.json();
        await env.DB.prepare("UPDATE tasks SET status=COALESCE(?,status),interval_sec=COALESCE(?,interval_sec),updated_at=? WHERE id=?").bind(b.status || null, b.intervalSec ? Math.max(30, Number(b.intervalSec)) : null, nowSec(), id).run();
        return fjson({ ok: true });
      }
      if (!tm[2] && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM tasks WHERE id=?").bind(id).run();
        return fjson({ ok: true });
      }
    }
    if (u.pathname === "/api/task-logs" && req.method === "GET") {
      const id = u.searchParams.get("taskId");
      const r = id ? await env.DB.prepare("SELECT * FROM task_logs WHERE task_id=? ORDER BY id DESC LIMIT 200").bind(id).all() : await env.DB.prepare("SELECT * FROM task_logs ORDER BY id DESC LIMIT 200").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/backup/export" && req.method === "GET") {
      const [accounts, system, rules, monitors, tasks, logs, auditRows] = await Promise.all([
        env.DB.prepare("SELECT * FROM oci_accounts").all(),
        env.DB.prepare("SELECT * FROM system_secrets").all(),
        env.DB.prepare("SELECT * FROM monitoring_rules").all(),
        env.DB.prepare("SELECT * FROM domain_monitors").all(),
        env.DB.prepare("SELECT * FROM tasks").all(),
        env.DB.prepare("SELECT * FROM task_logs ORDER BY id DESC LIMIT 1000").all(),
        env.DB.prepare("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 2000").all()
      ]);
      return fjson({ format: "ounerk-backup-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), accounts: accounts.results || [], systemSecrets: system.results || [], monitoringRules: rules.results || [], domainMonitors: monitors.results || [], tasks: tasks.results || [], taskLogs: logs.results || [], auditLogs: auditRows.results || [] });
    }
    if (u.pathname === "/api/backup/import" && req.method === "POST") {
      const b = await req.json();
      if (b.format !== "ounerk-backup-v1" || !Array.isArray(b.accounts) || !Array.isArray(b.systemSecrets)) return fjson({ error: "\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u4E0D\u6B63\u786E" }, 400);
      for (const x of b.accounts) {
        if (!x.id || !x.private_key_ciphertext || !x.private_key_iv) continue;
        await env.DB.prepare("INSERT OR REPLACE INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.name, x.tenancy_ocid, x.user_ocid, x.fingerprint, x.region, x.compartment_ocid, x.private_key_ciphertext, x.private_key_iv, x.status || "unknown", x.created_at || nowSec(), nowSec()).run();
      }
      for (const x of b.systemSecrets) if (x.key && x.ciphertext && x.iv)
        await env.DB.prepare("INSERT OR REPLACE INTO system_secrets(key,ciphertext,iv,updated_at) VALUES(?,?,?,?)").bind(x.key, x.ciphertext, x.iv, nowSec()).run();
      for (const x of b.monitoringRules || []) if (x.id && x.account_id)
        await env.DB.prepare("INSERT OR REPLACE INTO monitoring_rules(id,account_id,rule_type,enabled,threshold,action,settings_json,last_triggered_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.account_id, x.rule_type, x.enabled, x.threshold, x.action, x.settings_json || "{}", x.last_triggered_at, x.created_at || nowSec(), nowSec()).run();
      for (const x of b.domainMonitors || []) if (x.id && x.domain)
        await env.DB.prepare("INSERT OR REPLACE INTO domain_monitors(id,domain,enabled,last_checked_at,domain_expiry,certificate_expiry,notified_days_json,last_error,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.domain, x.enabled, x.last_checked_at, x.domain_expiry, x.certificate_expiry, x.notified_days_json || "[]", x.last_error, x.created_at || nowSec(), nowSec()).run();
      for (const x of b.tasks || []) if (x.id && x.account_id && x.payload_json)
        await env.DB.prepare("INSERT OR REPLACE INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,success_count,attempt_count,interval_sec,next_run_at,locked_until,last_message,last_error,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.account_id, x.task_type, x.status, x.name, x.payload_json, x.target_count, x.success_count, x.attempt_count, x.interval_sec, x.next_run_at, x.locked_until, x.last_message, x.last_error, x.created_at || nowSec(), nowSec()).run();
      for (const x of b.taskLogs || []) if (x.task_id && x.level && x.message)
        await env.DB.prepare("INSERT OR IGNORE INTO task_logs(id,task_id,account_id,level,message,detail,created_at) VALUES(?,?,?,?,?,?,?)").bind(x.id, x.task_id, x.account_id, x.level, x.message, x.detail, x.created_at || nowSec()).run();
      for (const x of b.auditLogs || []) if (x.action)
        await env.DB.prepare("INSERT OR IGNORE INTO audit_logs(id,action,resource_id,detail,created_at) VALUES(?,?,?,?,?)").bind(x.id, x.action, x.resource_id, x.detail, x.created_at || nowSec()).run();
      await audit(env, "BACKUP_IMPORT", null, { accounts: b.accounts.length, secrets: b.systemSecrets.length });
      return fjson({ ok: true, importedAccounts: b.accounts.length });
    }
  } catch (e) {
    return fjson({ error: errText(e) }, 400);
  }
  return null;
}
__name(handleOciFeatures, "handleOciFeatures");
async function syncDnsFromWorker(token2, record, ip, zoneId, proxied = false) {
  const base = "https://api.cloudflare.com/client/v4";
  let zid = zoneId;
  if (!zid) {
    const zones = await fetch(base + "/zones?per_page=100", { headers: { authorization: "Bearer " + token2 } });
    const zd = await zones.json();
    const z = (zd.result || []).filter((x) => record === x.name || record.endsWith("." + x.name)).sort((a, b) => b.name.length - a.name.length)[0];
    if (!z) throw new Error("\u627E\u4E0D\u5230\u57DF\u540D\u6240\u5C5E Cloudflare Zone");
    zid = z.id;
  }
  const type = ip.includes(":") ? "AAAA" : "A";
  const headers = { authorization: "Bearer " + token2, "content-type": "application/json" };
  const query = await fetch(base + "/zones/" + zid + "/dns_records?type=" + type + "&name=" + encodeURIComponent(record), { headers });
  const qd = await query.json();
  const old = qd.result?.[0];
  const body = { type, name: record, content: ip, ttl: 1, proxied };
  const r = await fetch(base + "/zones/" + zid + "/dns_records" + (old ? "/" + old.id : ""), {
    method: old ? "PUT" : "POST",
    headers,
    body: JSON.stringify(body)
  });
  const d = await r.json();
  if (!r.ok || d.success === false) throw new Error(d.errors?.[0]?.message || "Cloudflare DNS \u66F4\u65B0\u5931\u8D25");
  return d.result;
}
__name(syncDnsFromWorker, "syncDnsFromWorker");
async function checkDomainMonitors(env) {
  const due = await env.DB.prepare("SELECT * FROM domain_monitors WHERE enabled=1 AND (last_checked_at IS NULL OR last_checked_at<?) LIMIT 20").bind(nowSec() - 86400).all();
  for (const d of due.results || []) {
    try {
      const rdap = await fetch("https://rdap.org/domain/" + encodeURIComponent(d.domain), { headers: { accept: "application/rdap+json, application/json" } });
      let domainExpiry = "";
      if (rdap.ok) {
        const data = await rdap.json();
        const event = (data.events || []).find((x) => /expiration/i.test(x.eventAction || ""));
        if (event?.eventDate) domainExpiry = event.eventDate;
      }
      let certificateExpiry = "";
      const cert = await fetch("https://crt.sh/?q=%25." + encodeURIComponent(d.domain) + "&output=json");
      if (cert.ok) {
        const rows = await cert.json();
        const dates = rows.map((x) => x.not_after).filter(Boolean).sort();
        certificateExpiry = dates[0] || "";
      }
      const notified = new Set(JSON.parse(d.notified_days_json || "[]"));
      const dueDates = [30, 14, 7, 1, 0];
      for (const [label, value] of [["\u57DF\u540D", domainExpiry], ["SSL \u8BC1\u4E66", certificateExpiry]]) {
        if (!value) continue;
        const days = Math.ceil((new Date(value).getTime() - Date.now()) / 864e5);
        for (const n of dueDates) {
          const key2 = (label === "\u57DF\u540D" ? 100 : 200) + n;
          if (days <= n && days >= 0 && !notified.has(key2)) {
            await notifyTelegram(env, "Ounerk \u5230\u671F\u63D0\u9192\uFF1A" + d.domain + " \u7684" + label + "\u5C06\u5728 " + days + " \u5929\u540E\u5230\u671F\u3002");
            notified.add(key2);
          }
        }
      }
      await env.DB.prepare("UPDATE domain_monitors SET last_checked_at=?,domain_expiry=?,certificate_expiry=?,notified_days_json=?,last_error=NULL,updated_at=? WHERE id=?").bind(nowSec(), domainExpiry || null, certificateExpiry || null, JSON.stringify([...notified]), nowSec(), d.id).run();
    } catch (e) {
      await env.DB.prepare("UPDATE domain_monitors SET last_checked_at=?,last_error=?,updated_at=? WHERE id=?").bind(nowSec(), errText(e), nowSec(), d.id).run();
    }
  }
}
__name(checkDomainMonitors, "checkDomainMonitors");
async function runMonitoringRules(env) {
  const rules = await env.DB.prepare("SELECT * FROM monitoring_rules WHERE enabled=1 AND (last_triggered_at IS NULL OR last_triggered_at<?)").bind(nowSec() - 300).all();
  for (const rule of rules.results || []) {
    try {
      const c = await readAccount(env, rule.account_id);
      if (!c) continue;
      const settings = JSON.parse(rule.settings_json || "{}");
      if (rule.rule_type === "instance-health") {
        const instances = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID));
        const previous = settings.states || {};
        const next = {};
        for (const inst of instances) {
          const id = inst.id, state = String(inst.lifecycleState || "");
          next[id] = state;
          if (previous[id] === "RUNNING" && state !== "RUNNING") {
            await notifyTelegram(env, "Ounerk \u5B9E\u4F8B\u505C\u673A\u63D0\u9192\uFF1A" + (inst.displayName || id) + " \u5F53\u524D\u72B6\u6001 " + state).catch(() => false);
            if (rule.action === "restart" && state === "STOPPED") {
              const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(id) + "?action=START", "{}");
              await writeTaskLog(env, null, rule.account_id, x.response.ok ? "success" : "error", "\u505C\u673A\u4FDD\u6D3B " + id + "\uFF1A" + x.response.status);
            }
          }
        }
        await env.DB.prepare("UPDATE monitoring_rules SET settings_json=?,last_triggered_at=?,updated_at=? WHERE id=?").bind(JSON.stringify({ ...settings, states: next }), nowSec(), nowSec(), rule.id).run();
      } else if (rule.rule_type === "traffic-guard" && Number(rule.threshold) > 0) {
        const attachments = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID));
        const start = new Date(Date.UTC((/* @__PURE__ */ new Date()).getUTCFullYear(), (/* @__PURE__ */ new Date()).getUTCMonth(), 1));
        const end = /* @__PURE__ */ new Date();
        let total = 0;
        for (const a of attachments.slice(0, 80)) {
          if (!a.vnicId) continue;
          for (const metric of ["VnicFromNetworkBytes", "VnicToNetworkBytes"]) {
            const query = metric + '[1d]{resourceId = "' + a.vnicId + '"}.sum()';
            const x = await signedRequest(c, "POST", "/20180401/metrics/actions/summarizeMetricsData", JSON.stringify({
              compartmentId: c.compartmentOCID,
              summarizeMetricsDataDetails: { namespace: "oci_vcn", query, startTime: start.toISOString(), endTime: end.toISOString() }
            }), "monitoring");
            if (x.response.ok) {
              const rows = JSON.parse(x.text);
              total += (rows || []).reduce((n, row) => n + (row.aggregatedDatapoints || []).reduce((a2, p) => a2 + Number(p.value || 0), 0), 0);
            }
          }
        }
        const gb = total / 1e9;
        if (gb >= Number(rule.threshold)) {
          if (rule.action === "shutdown") {
            const instances = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID));
            for (const inst of instances.filter((x) => x.lifecycleState === "RUNNING")) {
              await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(inst.id) + "?action=STOP", "{}");
            }
            await notifyTelegram(env, "Ounerk \u6D41\u91CF\u5B88\u62A4\uFF1A\u8D26\u53F7 " + c.name + " \u672C\u6708\u6D41\u91CF\u7EA6 " + gb.toFixed(1) + " GB\uFF0C\u5DF2\u63D0\u4EA4\u505C\u6B62\u8FD0\u884C\u5B9E\u4F8B\u8BF7\u6C42\u3002").catch(() => false);
            await env.DB.prepare("UPDATE monitoring_rules SET enabled=0,last_triggered_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), rule.id).run();
          } else {
            await notifyTelegram(env, "Ounerk \u6D41\u91CF\u63D0\u9192\uFF1A\u8D26\u53F7 " + c.name + " \u672C\u6708\u6D41\u91CF\u7EA6 " + gb.toFixed(1) + " GB\uFF0C\u5DF2\u8FBE\u5230\u9608\u503C " + rule.threshold + " GB\u3002").catch(() => false);
          }
        }
      }
      await env.DB.prepare("UPDATE monitoring_rules SET last_triggered_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), rule.id).run();
    } catch (e) {
      await writeTaskLog(env, null, rule.account_id, "error", "\u76D1\u63A7\u4EFB\u52A1\u5931\u8D25\uFF1A" + errText(e));
    }
  }
}
__name(runMonitoringRules, "runMonitoringRules");
async function scheduledOciTasks(env) {
  const due = await env.DB.prepare("SELECT id,account_id,task_type,payload_json,attempt_count,interval_sec,target_count,success_count FROM tasks WHERE status='running' AND next_run_at<=? AND (locked_until IS NULL OR locked_until<?) ORDER BY next_run_at LIMIT 5").bind(nowSec(), nowSec()).all();
  for (const task of due.results || []) {
    const lock = await env.DB.prepare("UPDATE tasks SET locked_until=?,updated_at=? WHERE id=? AND (locked_until IS NULL OR locked_until<?)").bind(nowSec() + 110, nowSec(), task.id, nowSec()).run();
    if (!lock.meta.changes) continue;
    try {
      const c = await readAccount(env, task.account_id);
      if (!c) throw new Error("OCI \u8D26\u53F7\u914D\u7F6E\u4E0D\u5B58\u5728");
      const p = JSON.parse(task.payload_json || "{}");
      let result = null;
      if (task.task_type === "launch") {
        const body = {
          availabilityDomain: p.availabilityDomain,
          compartmentId: c.compartmentOCID,
          displayName: p.displayName || "Ounerk-" + task.id.slice(0, 6),
          shape: p.shape,
          shapeConfig: { ocpus: Number(p.ocpus || 1), memoryInGBs: Number(p.memoryInGBs || 6) },
          sourceDetails: { sourceType: "image", imageId: p.imageId, bootVolumeSizeInGBs: Number(p.bootVolumeSizeInGBs || 50) },
          createVnicDetails: { subnetId: p.subnetId, assignPublicIp: p.assignPublicIp !== false },
          ...p.sshPublicKey ? { metadata: { ssh_authorized_keys: p.sshPublicKey } } : {}
        };
        const x = await signedRequest(c, "POST", "/20160918/instances", JSON.stringify(body));
        if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 500));
        result = JSON.parse(x.text);
      } else if (task.task_type === "change-ip") {
        result = await changeIPv4(env, c, p.instanceId, p.reservedIpId, p.cidrList);
        if (p.dnsRecord) {
          const token2 = await secretGet(env, "cloudflare.api_token");
          if (token2) await syncDnsFromWorker(token2, p.dnsRecord, result.ip, p.zoneId, !!p.proxied);
        }
      } else if (task.task_type === "change-ipv6") {
        result = await changeIPv6(c, p.instanceId, p.enabled !== false);
      } else if (task.task_type === "resize") {
        const body = {};
        if (p.shape) body.shape = p.shape;
        if (p.ocpus || p.memoryInGBs) body.shapeConfig = { ocpus: Number(p.ocpus), memoryInGBs: Number(p.memoryInGBs) };
        const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(p.instanceId), JSON.stringify(body));
        if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 500));
        result = JSON.parse(x.text);
      }
      const count = Number(task.success_count || 0) + 1;
      await writeTaskLog(env, task.id, task.account_id, "success", "\u4EFB\u52A1\u6267\u884C\u6210\u529F", JSON.stringify(result));
      if (count >= Number(task.target_count || 1)) {
        await env.DB.prepare("UPDATE tasks SET status='completed',success_count=?,last_message=?,last_error=NULL,locked_until=NULL,updated_at=? WHERE id=?").bind(count, "\u4EFB\u52A1\u5B8C\u6210", nowSec(), task.id).run();
        await notifyTelegram(env, "Ounerk \u4EFB\u52A1\u5B8C\u6210\uFF1A" + task.task_type + "\uFF08" + task.id + "\uFF09").catch(() => false);
      } else {
        await env.DB.prepare("UPDATE tasks SET success_count=?,attempt_count=attempt_count+1,next_run_at=?,locked_until=NULL,last_message=?,last_error=NULL,updated_at=? WHERE id=?").bind(count, nowSec() + Number(task.interval_sec || 60), "\u672C\u8F6E\u6210\u529F", nowSec(), task.id).run();
      }
    } catch (e) {
      const message = errText(e);
      const attempts = Number(task.attempt_count || 0) + 1;
      const backoff = Math.min(3600, Math.max(30, Number(task.interval_sec || 60)) * Math.pow(2, Math.min(attempts - 1, 5)));
      const capacity = /capacity|outofhost|insufficientcapacity|out of host/i.test(message);
      const permanent = /NotAuthorized|NotAuthenticated|InvalidParameter|LimitExceeded|InvalidKey/i.test(message);
      await writeTaskLog(env, task.id, task.account_id, capacity ? "warn" : "error", message);
      await env.DB.prepare("UPDATE tasks SET status=?,attempt_count=?,next_run_at=?,locked_until=NULL,last_error=?,last_message=?,updated_at=? WHERE id=?").bind(permanent ? "failed" : "running", attempts, nowSec() + backoff, message, capacity ? "\u5BB9\u91CF\u4E0D\u8DB3\uFF0C\u7A0D\u540E\u81EA\u52A8\u91CD\u8BD5" : "\u6267\u884C\u5931\u8D25\uFF0C\u7A0D\u540E\u91CD\u8BD5", nowSec(), task.id).run();
      if (permanent) await notifyTelegram(env, "Ounerk \u4EFB\u52A1\u5931\u8D25\uFF1A" + message).catch(() => false);
    }
  }
  await runMonitoringRules(env).catch(() => false);
  await checkDomainMonitors(env).catch(() => false);
}
__name(scheduledOciTasks, "scheduledOciTasks");

// src/index.ts
var enc = new TextEncoder();
var ttl = 28800;
var json = /* @__PURE__ */ __name((v, s = 200, h = {}) => new Response(JSON.stringify(v), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...h } }), "json");
var hex = /* @__PURE__ */ __name((b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(""), "hex");
var b64 = /* @__PURE__ */ __name((b) => {
  let x = "";
  for (const n of b) x += String.fromCharCode(n);
  return btoa(x);
}, "b64");
var unb64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "unb64");
var hash = /* @__PURE__ */ __name(async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)))), "hash");
var token = /* @__PURE__ */ __name((n = 32) => {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return hex(b);
}, "token");
var equal = /* @__PURE__ */ __name((a, b) => {
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}, "equal");
function ck(req, n) {
  for (const p of (req.headers.get("Cookie") || "").split(";")) {
    const i = p.indexOf("=");
    if (i >= 0 && p.slice(0, i).trim() === n) return decodeURIComponent(p.slice(i + 1).trim());
  }
  return null;
}
__name(ck, "ck");
async function getSession(req, e) {
  const t = ck(req, "__Host-ounerk_session");
  if (!t) return null;
  return e.DB.prepare("SELECT token_hash,csrf_hash FROM sessions WHERE token_hash=? AND expires_at>?").bind(await hash(t), Math.floor(Date.now() / 1e3)).first();
}
__name(getSession, "getSession");
async function csrf(req, s) {
  const h = req.headers.get("X-CSRF-Token"), c = ck(req, "ounerk_csrf");
  return !!h && !!c && equal(h, c) && equal(await hash(h), s.csrf_hash);
}
__name(csrf, "csrf");
async function key(e) {
  const m = await crypto.subtle.importKey("raw", enc.encode(e.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: enc.encode("Ounerk-v1"), info: enc.encode("OCI-private-config") }, m, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
__name(key, "key");
async function saveEncrypted(c, e) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(e), enc.encode(JSON.stringify(c)));
  await e.DB.prepare("INSERT INTO app_config(id,ciphertext,iv,updated_at) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv,updated_at=excluded.updated_at").bind(b64(new Uint8Array(ct)), b64(iv), Math.floor(Date.now() / 1e3)).run();
}
__name(saveEncrypted, "saveEncrypted");
async function loadConfig(e) {
  const r = await e.DB.prepare("SELECT ciphertext,iv FROM app_config WHERE id=1").first();
  if (!r) return null;
  const p = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(r.iv) }, await key(e), unb64(r.ciphertext));
  return JSON.parse(new TextDecoder().decode(p));
}
__name(loadConfig, "loadConfig");
function derLength(n) {
  if (n < 128) return [n];
  const a = [];
  while (n > 0) {
    a.unshift(n & 255);
    n >>= 8;
  }
  return [128 | a.length, ...a];
}
__name(derLength, "derLength");
function der2(tag, body) {
  const head = Uint8Array.from([tag, ...derLength(body.length)]);
  const out = new Uint8Array(head.length + body.length);
  out.set(head);
  out.set(body, head.length);
  return out;
}
__name(der2, "der");
function join(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}
__name(join, "join");
function pem(s) {
  const label = (s.match(/-----BEGIN ([^-]+)-----/) || [])[1] || "";
  const raw = unb64(s.replace(/-----BEGIN [^-]+-----|-----END [^-]+-----|\s/g, ""));
  if (label === "RSA PRIVATE KEY") {
    const oid = Uint8Array.from([6, 9, 42, 134, 72, 134, 247, 13, 1, 1, 1, 5, 0]);
    return der2(48, join([Uint8Array.from([2, 1, 0]), der2(48, oid), der2(4, raw)]));
  }
  return raw;
}
__name(pem, "pem");
async function oci(c, method, path, body) {
  const host = "iaas." + c.region + ".oraclecloud.com", date = (/* @__PURE__ */ new Date()).toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers = { date };
  if (body !== void 0) {
    const bytes = enc.encode(body);
    const sum = b64(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    headers["content-type"] = "application/json";
    headers["x-content-sha256"] = sum;
    lines.push("content-type: application/json", "content-length: " + bytes.length, "x-content-sha256: " + sum);
  }
  const k = await crypto.subtle.importKey("pkcs8", pem(c.privateKey), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = b64(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", k, enc.encode(lines.join("\n")))));
  const signed = body !== void 0 ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint + '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + sig + '"';
  const r = await fetch("https://" + host + path, { method, headers, body });
  const text = await r.text();
  return { r, text };
}
__name(oci, "oci");
var html = `<!doctype html><html lang='zh-CN'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Ounerk OCI \u7BA1\u7406\u9762\u677F</title><style>body{margin:0;background:#101827;color:#e6edf7;font:14px system-ui}header{padding:18px 5%;background:#172438;font-size:20px;font-weight:bold}main{max-width:1050px;margin:28px auto;padding:0 16px}.card{background:#19283c;border:1px solid #30445d;border-radius:10px;padding:20px;margin:16px 0}h2{font-size:17px;margin:0 0 14px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}label{display:block;color:#afc0d5;margin:8px 0 5px}input,textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:6px;border:1px solid #405571;background:#0e1929;color:white}textarea{height:130px}button{padding:9px 14px;margin:10px 6px 0 0;border:0;border-radius:6px;background:#58a2ff;color:#081523;font-weight:bold;cursor:pointer}.muted{color:#9bacc1}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:10px;border-bottom:1px solid #30445d;word-break:break-all}.hide{display:none}.msg{margin-top:12px;color:#a9d5ff;white-space:pre-wrap}@media(max-width:650px){.grid{grid-template-columns:1fr}}</style><header>Ounerk <span style='color:#69aaff'>OCI \u4E91\u7BA1\u7406</span></header><main><section id='login' class='card'><h2>\u9762\u677F\u767B\u5F55</h2><label>\u9762\u677F\u5BC6\u7801</label><input id='pw' type='password'><label>\u9A8C\u8BC1\u5668\u9A8C\u8BC1\u7801\uFF08\u542F\u7528 MFA \u540E\u586B\u5199\uFF09</label><input id='totpCode' inputmode='numeric' maxlength='6'><button id='loginBtn'>\u767B\u5F55</button><div id='lm' class='msg'></div></section><section id='app' class='hide'><div class='card'><button id='logout'>\u9000\u51FA\u767B\u5F55</button><h2>OCI \u5B9E\u4F8B\u7BA1\u7406</h2><div class='muted'>\u4F7F\u7528 OCI \u5B98\u65B9 API \u7B7E\u540D\uFF0C\u4E0D\u4F7F\u7528 Oracle \u63A7\u5236\u53F0\u5BC6\u7801\u6216\u7F51\u9875\u767B\u5F55\u3002</div><button id='refresh'>\u5237\u65B0\u5B9E\u4F8B</button><div id='im' class='msg'></div><table><thead><tr><th>\u5B9E\u4F8B\u540D\u79F0 / OCID</th><th>\u72B6\u6001</th><th>\u89C4\u683C</th><th>\u53EF\u7528\u57DF</th><th>\u64CD\u4F5C</th></tr></thead><tbody id='rows'></tbody></table></div><div class='card'><h2>OCI API \u914D\u7F6E</h2><p class='muted'>\u79C1\u94A5\u4F7F\u7528 AES-256-GCM \u52A0\u5BC6\u540E\u4FDD\u5B58\u5728\u4F60\u81EA\u5DF1\u7684 D1 \u6570\u636E\u5E93\u3002\u8BFB\u53D6\u914D\u7F6E\u4E0D\u4F1A\u8FD4\u56DE\u79C1\u94A5\u3002</p><div class='grid'><div><label>Tenancy OCID</label><input id='tenancyOCID'></div><div><label>User OCID</label><input id='userOCID'></div><div><label>Fingerprint</label><input id='fingerprint'></div><div><label>Region\uFF08\u4F8B\u5982 us-phoenix-1\uFF09</label><input id='region'></div><div style='grid-column:1/-1'><label>Compartment OCID</label><input id='compartmentOCID'></div><div style='grid-column:1/-1'><label>API \u79C1\u94A5 PEM\uFF08\u5DF2\u4FDD\u5B58\u53EF\u7559\u7A7A\uFF09</label><textarea id='privateKey' placeholder='-----BEGIN PRIVATE KEY-----'></textarea></div></div><button id='save'>\u52A0\u5BC6\u4FDD\u5B58</button><button id='test'>\u6D4B\u8BD5 OCI \u8FDE\u63A5</button><div id='cm' class='msg'></div></div><div class='card'><h2>OCI \u8D44\u6E90\u7BA1\u7406</h2><p class='muted'>\u652F\u6301\u955C\u50CF\u3001Shape\u3001\u53EF\u7528\u57DF\u3001VCN\u3001\u5B50\u7F51\u3001\u542F\u52A8\u5377\u548C\u6570\u636E\u5377\u67E5\u8BE2\uFF1B\u5B9E\u4F8B\u521B\u5EFA\u3001\u89C4\u683C\u8C03\u6574\u4E0E\u7EC8\u6B62\u5747\u901A\u8FC7 OCI \u5B98\u65B9 API \u6267\u884C\u3002</p><div class='grid'><div><label>\u8D44\u6E90\u76EE\u5F55</label><select id='catalogType'><option value='images'>\u955C\u50CF</option><option value='shapes'>\u5B9E\u4F8B\u89C4\u683C Shape</option><option value='availabilityDomains'>\u53EF\u7528\u57DF</option><option value='vcns'>VCN</option><option value='subnets'>\u5B50\u7F51</option><option value='bootVolumes'>\u542F\u52A8\u5377</option><option value='volumes'>\u6570\u636E\u5377</option><option value='vnicAttachments'>VNIC \u6302\u8F7D</option></select></div><div><label>&nbsp;</label><button id='catalogLoad'>\u67E5\u8BE2\u8D44\u6E90</button></div></div><pre id='catalogResult' class='msg' style='max-height:260px;overflow:auto;white-space:pre-wrap'></pre><h2 style='margin-top:22px'>\u521B\u5EFA\u5B9E\u4F8B</h2><div class='grid'><div><label>\u5B9E\u4F8B\u540D\u79F0</label><input id='newName' placeholder='Ounerk-Instance'></div><div><label>\u53EF\u7528\u57DF\uFF08Availability Domain\uFF09</label><input id='newAd' placeholder='\u67E5\u8BE2\u53EF\u7528\u57DF\u540E\u586B\u5199\u5B8C\u6574\u540D\u79F0'></div><div><label>Shape</label><input id='newShape' placeholder='VM.Standard.A1.Flex'></div><div><label>\u955C\u50CF OCID</label><input id='newImage' placeholder='ocid1.image...'></div><div><label>\u5B50\u7F51 OCID</label><input id='newSubnet' placeholder='ocid1.subnet...'></div><div><label>OCPU</label><input id='newOcpu' type='number' min='1' value='1'></div><div><label>\u5185\u5B58 GB</label><input id='newMemory' type='number' min='1' value='6'></div><div><label>\u542F\u52A8\u5377 GB\uFF08\u6700\u5C0F 50\uFF09</label><input id='newBoot' type='number' min='50' value='50'></div><div style='grid-column:1/-1'><label>SSH \u516C\u94A5\uFF08\u5EFA\u8BAE\u586B\u5199\uFF1B\u4E0D\u63A5\u53D7 root \u5BC6\u7801\uFF09</label><textarea id='newSsh' placeholder='ssh-ed25519 AAAA...'></textarea></div></div><button id='createInstance'>\u63D0\u4EA4\u521B\u5EFA\u8BF7\u6C42</button><div id='resourceMsg' class='msg'></div><h2 style='margin-top:22px'>\u5BA1\u8BA1\u8BB0\u5F55\uFF08\u6700\u8FD1 100 \u6761\uFF09</h2><button id='auditLoad'>\u5237\u65B0\u5BA1\u8BA1\u8BB0\u5F55</button><pre id='auditResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre></div><div class='card'><h2>\u591A OCI \u8D26\u53F7\u4E0E\u5B8C\u6574\u8D44\u6E90\u7BA1\u7406</h2><p class='muted'>\u6BCF\u4E2A OCI Profile \u7684 API \u79C1\u94A5\u72EC\u7ACB\u52A0\u5BC6\u4FDD\u5B58\u3002\u652F\u6301\u8D26\u53F7\u5207\u6362\u3001\u5B9E\u4F8B\u3001\u7F51\u7EDC\u3001IPv4/IPv6\u3001\u9884\u7559 IP\u3001\u5377\u3001\u914D\u989D\u3001IAM\u3001\u4E32\u884C\u63A7\u5236\u53F0\u548C\u540E\u53F0\u4EFB\u52A1\u3002</p>
<div class='grid'><div><label>OCI Profile</label><select id='profileSelect'></select></div><div><label>&nbsp;</label><button id='profileRefresh'>\u5237\u65B0\u8D26\u53F7</button></div>
<div><label>\u8D26\u53F7\u540D\u79F0</label><input id='profileName' placeholder='\u6211\u7684 OCI \u8D26\u53F7'></div><div><label>Region</label><input id='profileRegion' placeholder='us-phoenix-1'></div>
<div><label>Tenancy OCID</label><input id='profileTenancy'></div><div><label>User OCID</label><input id='profileUser'></div>
<div><label>Fingerprint</label><input id='profileFingerprint'></div><div><label>Compartment OCID</label><input id='profileCompartment'></div>
<div style='grid-column:1/-1'><label>API \u79C1\u94A5 PEM\uFF08\u53EA\u5728\u65B0\u589E/\u66F4\u6362\u65F6\u586B\u5199\uFF09</label><textarea id='profileKey' placeholder='-----BEGIN PRIVATE KEY-----'></textarea></div></div>
<button id='profileAdd'>\u65B0\u589E OCI Profile</button><button id='profileTest'>\u6D4B\u8BD5\u6240\u9009\u8D26\u53F7</button><button id='profileDelete'>\u5220\u9664\u6240\u9009\u8D26\u53F7</button><div id='profileMsg' class='msg'></div>
<h2 style='margin-top:22px'>\u5B9E\u4F8B / \u7F51\u7EDC / \u5B58\u50A8</h2><button id='profileInstances'>\u5B9E\u4F8B\u5217\u8868</button><button id='profileNetwork'>\u7F51\u7EDC\u4E0E VNIC</button><button id='profileVolumes'>\u5377\u4E0E\u6302\u8F7D</button><button id='profileIps'>\u9884\u7559 IP</button><button id='profileQuotas'>\u914D\u989D</button><button id='profileTenant'>\u79DF\u6237\u4E0E\u7528\u6237</button><button id='profileConsole'>\u4E32\u884C\u63A7\u5236\u53F0\u8FDE\u63A5</button><button id='profileCompartments'>Compartment \u5217\u8868</button><button id='profileRegions'>Region \u8BA2\u9605</button><button id='profileLaunchOptions'>\u52A0\u8F7D\u521B\u5EFA\u5B9E\u4F8B\u9009\u9879</button>
<table><thead><tr><th>\u5B9E\u4F8B</th><th>\u72B6\u6001</th><th>\u89C4\u683C</th><th>\u64CD\u4F5C</th></tr></thead><tbody id='profileInstanceRows'></tbody></table><pre id='profileResult' class='msg' style='max-height:300px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>\u9884\u7559 IP / IPv6 \u64CD\u4F5C</h2><div class='grid'><div><label>\u5B9E\u4F8B OCID\uFF08\u7528\u4E8E\u6362 IP / IPv6\uFF09</label><input id='ipInstance'></div><div><label>\u9884\u7559 IP OCID\uFF08\u53EF\u7559\u7A7A\u6362\u4E34\u65F6 IPv4\uFF09</label><input id='reservedIpId'></div><div style='grid-column:1/-1'><label>\u5141\u8BB8\u7684 IPv4 CIDR\uFF08\u6BCF\u884C\u4E00\u6761\uFF0C\u53EF\u7559\u7A7A\uFF09</label><textarea id='ipCidrs' placeholder='\u4F8B\u5982 144.24.0.0/16'></textarea></div></div><button id='changeIPv4'>\u66F4\u6362 IPv4 / \u7ED1\u5B9A\u9884\u7559 IP</button><button id='enableIPv6'>\u5206\u914D IPv6</button><button id='disableIPv6'>\u5220\u9664 IPv6</button><div id='ipMsg' class='msg'></div>
<h2 style='margin-top:22px'>\u5377\u6302\u8F7D</h2><div class='grid'><div><label>\u5B9E\u4F8B OCID</label><input id='volumeInstance'></div><div><label>\u5377 OCID</label><input id='volumeId'></div></div><button id='volumeAttach'>\u9644\u52A0\u6570\u636E\u5377</button><div id='volumeMsg' class='msg'></div>
<h2 style='margin-top:22px'>\u5377\u5BB9\u91CF / \u6302\u8F7D\u7BA1\u7406</h2><div class='grid'><div><label>Volume OCID</label><input id='volumeManageId'></div><div><label>\u5BB9\u91CF GB</label><input id='volumeSize' type='number'></div><div><label>VPU/GB</label><input id='volumeVpu' type='number'></div><div><label>Volume Attachment OCID</label><input id='volumeAttachmentId'></div></div><button id='volumeResize'>\u8C03\u6574\u6570\u636E\u5377</button><button id='volumeDetach'>\u5378\u8F7D\u6570\u636E\u5377</button>
<h2 style='margin-top:22px'>VCN / \u5B50\u7F51\u7BA1\u7406</h2><div class='grid'><div><label>VCN \u540D\u79F0</label><input id='vcnName'></div><div><label>VCN CIDR</label><input id='vcnCidr' placeholder='10.0.0.0/16'></div><div><label>\u5B50\u7F51\u6240\u5C5E VCN OCID</label><input id='subnetVcnId'></div><div><label>\u5B50\u7F51\u540D\u79F0</label><input id='subnetName'></div><div><label>\u5B50\u7F51 CIDR</label><input id='subnetCidr' placeholder='10.0.1.0/24'></div></div><button id='vcnCreate'>\u521B\u5EFA VCN</button><button id='subnetCreate'>\u521B\u5EFA\u5B50\u7F51</button>
<h2 style='margin-top:22px'>\u9884\u7559 IPv4 \u7BA1\u7406</h2><div class='grid'><div><label>\u9884\u7559 IP \u540D\u79F0</label><input id='reservedIpName' value='Ounerk-reserved'></div><div><label>\u9884\u7559 IP OCID\uFF08\u91CA\u653E\u65F6\u586B\u5199\uFF09</label><input id='reservedIpManageId'></div></div><button id='reservedIpCreate'>\u7533\u8BF7\u9884\u7559 IPv4</button><button id='reservedIpDelete'>\u91CA\u653E\u9884\u7559 IPv4</button>
<h2 style='margin-top:22px'>IAM \u7528\u6237 / \u4E32\u884C\u63A7\u5236\u53F0</h2><div class='grid'><div><label>IAM \u7528\u6237\u540D</label><input id='iamName'></div><div><label>\u7528\u6237\u90AE\u7BB1</label><input id='iamEmail' type='email'></div><div><label>IAM User OCID\uFF08\u5220\u9664\u65F6\u586B\u5199\uFF09</label><input id='iamUserId'></div><div><label>\u4E32\u884C\u63A7\u5236\u53F0\u5B9E\u4F8B OCID</label><input id='consoleInstance'></div><div style='grid-column:1/-1'><label>\u4E32\u884C\u63A7\u5236\u53F0 SSH \u516C\u94A5</label><textarea id='consolePublicKey'></textarea></div></div><button id='iamCreate'>\u521B\u5EFA IAM \u7528\u6237</button><button id='iamDelete'>\u5220\u9664 IAM \u7528\u6237</button><button id='consoleCreate'>\u521B\u5EFA\u4E32\u884C\u63A7\u5236\u53F0\u8FDE\u63A5</button>
<h2 style='margin-top:22px'>Object Storage Bucket</h2><div class='grid'><div><label>Bucket \u540D\u79F0</label><input id='bucketCreateName'></div></div><button id='bucketCreate'>\u521B\u5EFA Bucket</button><button id='bucketDelete'>\u5220\u9664 Bucket</button>
<h2 style='margin-top:22px'>\u540E\u53F0\u81EA\u52A8\u4EFB\u52A1</h2><p class='muted'>\u5B9A\u65F6\u4EFB\u52A1\u6BCF\u5206\u949F\u6267\u884C\uFF1B\u5BB9\u91CF\u4E0D\u8DB3\u6216\u4E34\u65F6\u9650\u6D41\u4F1A\u81EA\u52A8\u9000\u907F\u91CD\u8BD5\u3002\u53EF\u521B\u5EFA\u5F00\u673A\u3001\u6362 IPv4\u3001\u6362 IPv6\u3001\u89C4\u683C\u8C03\u6574\u4EFB\u52A1\u3002</p><div class='grid'><div><label>\u4EFB\u52A1\u7C7B\u578B</label><select id='taskType'><option value='launch'>\u81EA\u52A8\u5F00\u673A / \u5BB9\u91CF\u91CD\u8BD5</option><option value='change-ip'>\u81EA\u52A8\u66F4\u6362 IPv4</option><option value='change-ipv6'>\u66F4\u6362 IPv6</option><option value='resize'>\u89C4\u683C\u8C03\u6574</option></select></div><div><label>\u6267\u884C\u95F4\u9694\uFF08\u79D2\uFF09</label><input id='taskInterval' type='number' min='30' value='60'></div><div><label>\u76EE\u6807\u6210\u529F\u6570\u91CF\uFF08\u6279\u91CF\u521B\u5EFA/\u91CD\u8BD5\uFF09</label><input id='taskTargetCount' type='number' min='1' max='20' value='1'></div><div style='grid-column:1/-1'><label>\u4EFB\u52A1\u53C2\u6570 JSON\uFF08\u6309\u4EFB\u52A1\u7C7B\u578B\u586B\u5199\uFF09</label><textarea id='taskPayload' placeholder='\u4F8B\u5982\uFF1A{"instanceId":"ocid1.instance...","enabled":true}'></textarea></div></div><button id='taskCreate'>\u521B\u5EFA\u4EFB\u52A1</button><button id='taskRefresh'>\u5237\u65B0\u4EFB\u52A1</button><pre id='taskResult' class='msg' style='max-height:240px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>Cloudflare DNS / Telegram \u901A\u77E5</h2><div class='grid'><div><label>Cloudflare API Token\uFF08\u52A0\u5BC6\u4FDD\u5B58\uFF09</label><input id='cfToken' type='password'></div><div><label>Telegram Bot Token\uFF08\u52A0\u5BC6\u4FDD\u5B58\uFF09</label><input id='tgToken' type='password'></div><div><label>Telegram Chat ID</label><input id='tgChat'></div></div><button id='systemSave'>\u4FDD\u5B58\u96C6\u6210\u914D\u7F6E</button><button id='notifyTest'>\u6D4B\u8BD5 Telegram \u901A\u77E5</button><button id='dnsZones'>\u67E5\u8BE2 Cloudflare Zones</button><pre id='systemResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>\u6D41\u91CF\u76D1\u63A7 / \u5B9E\u4F8B\u4FDD\u6D3B</h2><div class='grid'><div><label>\u76D1\u63A7\u7C7B\u578B</label><select id='monitorType'><option value='instance-health'>\u5B9E\u4F8B\u505C\u673A\u901A\u77E5</option><option value='traffic-guard'>\u6708\u6D41\u91CF\u5B88\u62A4</option></select></div><div><label>\u6D41\u91CF\u9608\u503C GB\uFF08\u4EC5\u6D41\u91CF\u5B88\u62A4\uFF09</label><input id='monitorThreshold' type='number' value='9000'></div><div><label>\u8D85\u9608\u503C\u52A8\u4F5C</label><select id='monitorAction'><option value='notify'>\u4EC5\u901A\u77E5</option><option value='shutdown'>\u8D85\u989D\u81EA\u52A8\u5173\u673A</option><option value='restart'>\u505C\u673A\u81EA\u52A8\u62C9\u8D77</option></select></div></div><button id='monitorCreate'>\u4E3A\u5F53\u524D\u8D26\u53F7\u521B\u5EFA\u76D1\u63A7\u89C4\u5219</button><button id='monitorRefresh'>\u67E5\u770B\u76D1\u63A7\u89C4\u5219</button><pre id='monitorResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>\u57DF\u540D / SSL \u5230\u671F\u76D1\u63A7</h2><div class='grid'><div><label>\u4E3B\u57DF\u540D</label><input id='domainName' placeholder='example.com'></div><div><label>&nbsp;</label><button id='domainAdd'>\u6DFB\u52A0\u57DF\u540D\u76D1\u63A7</button></div></div><button id='domainRefresh'>\u5237\u65B0\u57DF\u540D\u76D1\u63A7\u5217\u8868</button><pre id='domainResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>\u6D41\u91CF / \u8D39\u7528 / \u5BF9\u8C61\u5B58\u50A8</h2><div class='grid'><div><label>\u5F00\u59CB\u65E5\u671F\uFF08\u8D39\u7528\u67E5\u8BE2\uFF09</label><input id='costStart' type='date'></div><div><label>\u7ED3\u675F\u65E5\u671F</label><input id='costEnd' type='date'></div><div><label>Object Storage Namespace</label><input id='objectNamespace'></div><div><label>Bucket \u540D\u79F0</label><input id='objectBucket'></div><div><label>\u5BF9\u8C61\u540D\u79F0 / \u6587\u4EF6\u8DEF\u5F84</label><input id='objectName'></div><div><label>\u4E0A\u4F20\u6587\u4EF6\uFF08\u5355\u6587\u4EF6\u6700\u5927 4 MB\uFF09</label><input id='objectFile' type='file'></div></div><button id='trafficQuery'>\u67E5\u8BE2\u8FD1 7 \u5929\u6D41\u91CF</button><button id='costQuery'>\u67E5\u8BE2\u8D39\u7528</button><button id='objectNamespaceQuery'>\u67E5\u8BE2 Namespace</button><button id='objectBucketsQuery'>\u67E5\u8BE2 Buckets</button><button id='objectItemsQuery'>\u67E5\u8BE2\u5BF9\u8C61\u5217\u8868</button><button id='objectUpload'>\u4E0A\u4F20\u5BF9\u8C61</button><button id='objectDownload'>\u4E0B\u8F7D\u5BF9\u8C61</button><button id='objectDelete'>\u5220\u9664\u5BF9\u8C61</button><pre id='analyticsResult' class='msg' style='max-height:220px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>\u9762\u677F\u53CC\u91CD\u9A8C\u8BC1\uFF08TOTP\uFF09</h2><p class='muted'>\u53EF\u4F7F\u7528 Google Authenticator\u3001Aegis\u30012FAS \u7B49\u9A8C\u8BC1\u5668\u3002\u542F\u7528\u540E\u767B\u5F55\u9700\u8F93\u5165 6 \u4F4D\u52A8\u6001\u7801\u3002</p><button id='totpGenerate'>\u751F\u6210\u9A8C\u8BC1\u5668\u5BC6\u94A5</button><pre id='totpResult' class='msg' style='white-space:pre-wrap'></pre><div class='grid'><div><label>\u9A8C\u8BC1\u5668 6 \u4F4D\u9A8C\u8BC1\u7801</label><input id='totpSetupCode' maxlength='6' inputmode='numeric'></div></div><button id='totpEnable'>\u9A8C\u8BC1\u5E76\u542F\u7528 MFA</button><button id='totpDisable'>\u5173\u95ED MFA</button>
<h2 style='margin-top:22px'>Cloudflare DNS \u8BB0\u5F55\u7BA1\u7406</h2><div class='grid'><div><label>Zone ID</label><input id='dnsZoneId'></div><div><label>Record ID\uFF08\u4FEE\u6539/\u5220\u9664\u65F6\u586B\u5199\uFF09</label><input id='dnsRecordId'></div><div><label>\u8BB0\u5F55\u7C7B\u578B</label><select id='dnsRecordType'><option>A</option><option>AAAA</option><option>CNAME</option><option>TXT</option><option>MX</option><option>SRV</option></select></div><div><label>\u8BB0\u5F55\u540D\u79F0</label><input id='dnsRecordName' placeholder='www.example.com'></div><div><label>\u8BB0\u5F55\u5185\u5BB9</label><input id='dnsRecordContent'></div><div><label>\u4EE3\u7406</label><select id='dnsProxied'><option value='false'>DNS only</option><option value='true'>Proxied</option></select></div></div><button id='dnsRecords'>\u5217\u51FA\u8BB0\u5F55</button><button id='dnsCreate'>\u65B0\u589E\u8BB0\u5F55</button><button id='dnsUpdate'>\u4FEE\u6539\u8BB0\u5F55</button><button id='dnsDelete'>\u5220\u9664\u8BB0\u5F55</button>
<h2 style='margin-top:22px'>\u5907\u4EFD / \u6062\u590D</h2><p class='muted'>\u5907\u4EFD\u6587\u4EF6\u5305\u542B\u52A0\u5BC6\u540E\u7684 OCI \u79C1\u94A5\u4E0E\u7CFB\u7EDF\u914D\u7F6E\uFF0C\u4E0D\u5305\u542B\u660E\u6587\u5BC6\u94A5\u3002\u6062\u590D\u65F6\u5FC5\u987B\u4F7F\u7528\u539F KEY_ENCRYPTION_SECRET\uFF0C\u5426\u5219\u65E0\u6CD5\u89E3\u5BC6\u65E7\u6570\u636E\u3002</p><button id='backupExport'>\u5BFC\u51FA\u52A0\u5BC6\u5907\u4EFD</button><textarea id='backupText' placeholder='\u4E5F\u53EF\u7C98\u8D34 Ounerk \u5907\u4EFD JSON \u540E\u6062\u590D'></textarea><button id='backupImport'>\u6062\u590D\u5907\u4EFD</button><div id='backupMsg' class='msg'></div>
</div><div class='card muted'>\u5B89\u5168\u5EFA\u8BAE\uFF1A\u4E3A\u9762\u677F\u521B\u5EFA\u72EC\u7ACB OCI IAM \u7528\u6237\u548C API Key\uFF0C\u53EA\u6388\u4E88\u5FC5\u8981\u6743\u9650\uFF1B\u4E0D\u8981\u4F7F\u7528\u4E3B\u8D26\u53F7\u7BA1\u7406\u5458\u5BC6\u94A5\u3002\u652F\u6301\u591A OCI Profile\u3001\u5B9E\u4F8B\u521B\u5EFA/\u542F\u505C/\u91CD\u542F/\u7EC8\u6B62/\u5347\u964D\u914D\u3001\u7F51\u7EDC\u4E0E IP\u3001\u9884\u7559 IP\u3001\u5377\u3001\u914D\u989D\u3001IAM\u3001\u4E32\u884C\u63A7\u5236\u53F0\u3001\u5B9A\u65F6\u4EFB\u52A1\u3001Cloudflare DNS\u3001Telegram \u901A\u77E5\u548C\u52A0\u5BC6\u5907\u4EFD\u3002</div></section></main><script>
let csrfToken="";
const $=id=>document.getElementById(id);
function message(id,s){$(id).textContent=s}
async function call(path,method="GET",data){const h={"content-type":"application/json"};if(csrfToken)h["X-CSRF-Token"]=csrfToken;const r=await fetch(path,{method,headers:h,credentials:"same-origin",body:data===undefined?undefined:JSON.stringify(data)});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||"\u8BF7\u6C42\u5931\u8D25 "+r.status);return d}
function readCsrf(){const x=document.cookie.split("; ").find(x=>x.startsWith("ounerk_csrf="));csrfToken=x?decodeURIComponent(x.slice(12)):""}
function show(on){$("login").classList.toggle("hide",on);$("app").classList.toggle("hide",!on)}
async function init(){try{await call("/api/auth/me");readCsrf();show(true);await loadConfig()}catch{show(false)}}
$("loginBtn").onclick=async()=>{try{await call("/api/auth/login","POST",{password:$("pw").value,code:$("totpCode").value});readCsrf();show(true);$("pw").value=$("totpCode").value="";await loadConfig()}catch(e){message("lm",e.message)}};
$("pw").onkeydown=e=>{if(e.key==="Enter")$("loginBtn").click()};
$("logout").onclick=async()=>{try{await call("/api/auth/logout","POST",{})}catch{}csrfToken="";show(false)};
async function loadConfig(){try{const c=await call("/api/config");["tenancyOCID","userOCID","fingerprint","region","compartmentOCID"].forEach(k=>$(k).value=c[k]||"");message("cm",c.hasPrivateKey?"\u79C1\u94A5\u5DF2\u52A0\u5BC6\u4FDD\u5B58\uFF08\u7559\u7A7A\u4E0D\u66F4\u6362\uFF09\u3002":"\u5C1A\u672A\u4FDD\u5B58 OCI \u914D\u7F6E\u3002");if(c.configured)await loadInstances();await loadProfiles();await loadTasks()}catch(e){message("cm",e.message)}}
$("save").onclick=async()=>{try{const c={};["tenancyOCID","userOCID","fingerprint","region","compartmentOCID","privateKey"].forEach(k=>c[k]=$(k).value.trim());await call("/api/config","POST",c);$("privateKey").value="";message("cm","OCI \u914D\u7F6E\u5DF2\u52A0\u5BC6\u4FDD\u5B58\u3002");await loadInstances()}catch(e){message("cm",e.message)}};
$("test").onclick=async()=>{try{const r=await call("/api/oci/test","POST",{});message("cm",r.message)}catch(e){message("cm",e.message)}};
$("refresh").onclick=loadInstances;
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function loadInstances(){try{const d=await call("/api/instances");$("rows").innerHTML=(d.items||[]).map(x=>{const state=x["lifecycle-state"]||"UNKNOWN",acts=state==="RUNNING"?["STOP","SOFTRESET"]:state==="STOPPED"?["START"]:[];return "<tr><td>"+esc(x["display-name"])+"<br><small>"+esc(x.id)+"</small></td><td>"+esc(state)+"</td><td>"+esc(x.shape)+"</td><td>"+esc(x["availability-domain"])+"</td><td>"+acts.map(a=>"<button data-id='"+esc(x.id)+"' data-a='"+a+"'>"+({START:"\u542F\u52A8",STOP:"\u505C\u6B62",SOFTRESET:"\u91CD\u542F"}[a])+"</button>").join("")+"<button data-id='"+esc(x.id)+"' data-a='RESIZE'>\u8C03\u6574\u89C4\u683C</button><button data-id='"+esc(x.id)+"' data-a='TERMINATE'>\u7EC8\u6B62(\u4FDD\u7559\u542F\u52A8\u5377)</button></td></tr>"}).join("")||"<tr><td colspan='5'>\u6CA1\u6709\u5B9E\u4F8B</td></tr>";$("rows").querySelectorAll("button").forEach(b=>b.onclick=()=>action(b.dataset.id,b.dataset.a));message("im","\u5B9E\u4F8B\u5217\u8868\u5DF2\u5237\u65B0\u3002")}catch(e){message("im",e.message)}}
async function action(id,a){try{if(a==="TERMINATE"){if(!confirm("\u786E\u5B9A\u7EC8\u6B62\u8BE5\u5B9E\u4F8B\uFF1F\u5C06\u4FDD\u7559\u542F\u52A8\u5377\uFF0C\u4F46\u5B9E\u4F8B\u672C\u8EAB\u4E0D\u53EF\u6062\u590D\u3002"))return;const d=await call("/api/instances/terminate","POST",{instanceId:id,preserveBootVolume:true});message("im",d.message||"\u7EC8\u6B62\u8BF7\u6C42\u5DF2\u63D0\u4EA4\u3002");return}if(a==="RESIZE"){const shape=prompt("\u8F93\u5165\u76EE\u6807 Shape");if(!shape)return;const ocpus=Number(prompt("\u8F93\u5165 OCPU \u6570\u91CF","1")),memoryInGBs=Number(prompt("\u8F93\u5165\u5185\u5B58 GB","6"));if(!confirm("\u786E\u8BA4\u8C03\u6574\u5B9E\u4F8B\u89C4\u683C\uFF1F\u53EF\u80FD\u89E6\u53D1\u505C\u673A\u6216\u4EA7\u751F\u8D39\u7528\u3002"))return;await call("/api/instances/resize","POST",{instanceId:id,shape,ocpus,memoryInGBs});message("im","\u89C4\u683C\u8C03\u6574\u8BF7\u6C42\u5DF2\u63D0\u4EA4\u3002");return}if(!confirm("\u786E\u5B9A\u6267\u884C"+({START:"\u542F\u52A8",STOP:"\u505C\u6B62",SOFTRESET:"\u91CD\u542F"}[a])+"\uFF1F"))return;await call("/api/instances/action","POST",{instanceId:id,action:a});message("im","\u64CD\u4F5C\u5DF2\u63D0\u4EA4\uFF0C\u7A0D\u540E\u5237\u65B0\u72B6\u6001\u3002")}catch(e){message("im",e.message)}}
$("catalogLoad").onclick=async()=>{try{const t=$("catalogType").value,d=await call("/api/oci/catalog?type="+encodeURIComponent(t));$("catalogResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("catalogResult").textContent=e.message}};
$("createInstance").onclick=async()=>{if(!confirm("\u786E\u8BA4\u5411\u6240\u9009 OCI Profile \u63D0\u4EA4\u5B9E\u4F8B\u521B\u5EFA\u8BF7\u6C42\uFF1F\u521B\u5EFA\u540E\u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002"))return;try{const id=await profileId();const b={displayName:$("newName").value,availabilityDomain:$("newAd").value,shape:$("newShape").value,imageId:$("newImage").value,subnetId:$("newSubnet").value,ocpus:Number($("newOcpu").value),memoryInGBs:Number($("newMemory").value),bootVolumeSizeInGBs:Number($("newBoot").value),sshPublicKey:$("newSsh").value};const d=await call("/api/accounts/"+id+"/instances","POST",b);message("resourceMsg","\u521B\u5EFA\u8BF7\u6C42\u5DF2\u63D0\u4EA4\u3002\u5B9E\u4F8B OCID\uFF1A"+(d.item?.id||"\u8BF7\u5237\u65B0\u5B9E\u4F8B\u5217\u8868\u67E5\u770B"));await $("profileInstances").click()}catch(e){message("resourceMsg",e.message)}};
$("auditLoad").onclick=async()=>{try{const d=await call("/api/audit");$("auditResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("auditResult").textContent=e.message}};

let activeProfile="";
async function profileId(){if(!$("profileSelect").value)throw Error("\u8BF7\u5148\u65B0\u589E\u6216\u9009\u62E9 OCI Profile");return $("profileSelect").value}
async function loadProfiles(){try{const d=await call("/api/accounts");const items=d.items||[];$("profileSelect").innerHTML=items.map(x=>"<option value='"+esc(x.id)+"'>"+esc(x.name)+" \xB7 "+esc(x.region)+"</option>").join("");if(activeProfile&&items.some(x=>x.id===activeProfile))$("profileSelect").value=activeProfile;activeProfile=$("profileSelect").value||"";message("profileMsg",items.length?"\u5DF2\u52A0\u8F7D "+items.length+" \u4E2A OCI Profile\u3002":"\u5C1A\u65E0\u72EC\u7ACB Profile\uFF0C\u53EF\u5728\u4E0A\u65B9\u65B0\u589E\u3002")}catch(e){message("profileMsg",e.message)}}
$("profileRefresh").onclick=loadProfiles;
$("profileSelect").onchange=()=>{activeProfile=$("profileSelect").value};
$("profileAdd").onclick=async()=>{try{const b={name:$("profileName").value,region:$("profileRegion").value,tenancyOCID:$("profileTenancy").value,userOCID:$("profileUser").value,fingerprint:$("profileFingerprint").value,compartmentOCID:$("profileCompartment").value,privateKey:$("profileKey").value};const d=await call("/api/accounts","POST",b);activeProfile=d.id;$("profileKey").value="";await loadProfiles();$("profileSelect").value=d.id;message("profileMsg","OCI Profile \u5DF2\u52A0\u5BC6\u4FDD\u5B58\u3002")}catch(e){message("profileMsg",e.message)}};
$("profileTest").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/test","POST",{});message("profileMsg",d.message)}catch(e){message("profileMsg",e.message)}};
$("profileDelete").onclick=async()=>{try{const id=await profileId();if(!confirm("\u5220\u9664\u8BE5 Profile \u53CA\u5176\u4EFB\u52A1\uFF1FOCI \u4E91\u7AEF\u8D44\u6E90\u4E0D\u4F1A\u88AB\u5220\u9664\u3002"))return;await call("/api/accounts/"+id,"DELETE");activeProfile="";await loadProfiles();message("profileMsg","Profile \u5DF2\u5220\u9664\u3002")}catch(e){message("profileMsg",e.message)}};
async function profileInstanceAction(iid,a){try{const id=await profileId(),base="/api/accounts/"+id+"/instances/"+encodeURIComponent(iid);if(["START","STOP","SOFTRESET"].includes(a)){if(!confirm("\u786E\u8BA4\u6267\u884C\u5B9E\u4F8B\u64CD\u4F5C\uFF1F"))return;await call(base+"/action","POST",{action:a})}else if(a==="RESIZE"){const shape=prompt("\u76EE\u6807 Shape");if(!shape)return;const ocpus=Number(prompt("OCPU","1")),memoryInGBs=Number(prompt("\u5185\u5B58 GB","6"));await call(base+"/spec","PATCH",{shape,ocpus,memoryInGBs})}else if(a==="TERMINATE"){if(!confirm("\u7EC8\u6B62\u5B9E\u4F8B\uFF1F\u9ED8\u8BA4\u4FDD\u7559\u542F\u52A8\u5377\u3002"))return;await call(base+"/terminate","POST",{preserveBootVolume:true,confirm:true})}else if(a==="IPS"){const d=await call(base+"/ips");$("profileResult").textContent=JSON.stringify(d,null,2);return}else if(a==="IPV4"){const d=await call(base+"/change-ip","POST",{});$("profileResult").textContent=JSON.stringify(d,null,2);return}else if(a==="IPV6"){const d=await call(base+"/ipv6","POST",{enabled:true});$("profileResult").textContent=JSON.stringify(d,null,2);return}else if(a==="RENAME"){const displayName=prompt("\u65B0\u5B9E\u4F8B\u540D\u79F0");if(!displayName)return;await call(base+"/rename","PATCH",{displayName})}await $("profileInstances").click()}catch(e){message("profileMsg",e.message)}}
async function profileGet(path){try{const id=await profileId();const d=await call("/api/accounts/"+id+"/"+path);$("profileResult").textContent=JSON.stringify(d,null,2)}catch(e){$("profileResult").textContent=e.message}}
$("profileInstances").onclick=async()=>{try{const id=await profileId(),d=await call("/api/accounts/"+id+"/instances");const rows=d.items||[];$("profileInstanceRows").innerHTML=rows.map(x=>"<tr><td>"+esc(x.displayName)+"<br><small>"+esc(x.id)+"</small></td><td>"+esc(x.lifecycleState)+"</td><td>"+esc(x.shape)+"</td><td><button data-id='"+esc(x.id)+"' data-a='START'>\u542F\u52A8</button><button data-id='"+esc(x.id)+"' data-a='STOP'>\u505C\u6B62</button><button data-id='"+esc(x.id)+"' data-a='SOFTRESET'>\u91CD\u542F</button><button data-id='"+esc(x.id)+"' data-a='RESIZE'>\u6539\u89C4\u683C</button><button data-id='"+esc(x.id)+"' data-a='IPS'>IP</button><button data-id='"+esc(x.id)+"' data-a='IPV4'>\u6362 IPv4</button><button data-id='"+esc(x.id)+"' data-a='IPV6'>\u6362 IPv6</button><button data-id='"+esc(x.id)+"' data-a='RENAME'>\u6539\u540D</button><button data-id='"+esc(x.id)+"' data-a='TERMINATE'>\u7EC8\u6B62</button></td></tr>").join("");$("profileInstanceRows").querySelectorAll("button").forEach(b=>b.onclick=()=>profileInstanceAction(b.dataset.id,b.dataset.a));$("profileResult").textContent="\u5171 "+rows.length+" \u53F0\u5B9E\u4F8B"}catch(e){$("profileResult").textContent=e.message}};
$("profileNetwork").onclick=()=>profileGet("network");
$("profileVolumes").onclick=()=>profileGet("volumes");
$("profileIps").onclick=()=>profileGet("reserved-ips");
$("profileQuotas").onclick=()=>profileGet("quotas");
$("profileTenant").onclick=()=>profileGet("tenant");
$("profileConsole").onclick=()=>profileGet("serial-console");
$("profileCompartments").onclick=()=>profileGet("compartments");
$("profileRegions").onclick=()=>profileGet("regions");
$("profileLaunchOptions").onclick=async()=>{try{const id=await profileId(),d=await call("/api/accounts/"+id+"/launch-options");const fill=(el,items,value,label)=>{el.innerHTML=(items||[]).map(x=>"<option value='"+esc(x[value]||"")+"'>"+esc(x[label]||x[value]||"")+"</option>").join("")};fill($("newAd"),d.availabilityDomains,"name","name");fill($("newShape"),d.shapes,"shape","shape");fill($("newImage"),d.images,"id","displayName");fill($("newSubnet"),d.subnets,"id","displayName");message("resourceMsg","\u5DF2\u52A0\u8F7D\u6240\u9009 Profile \u7684\u53EF\u7528\u57DF\u3001Shape\u3001\u955C\u50CF\u548C\u5B50\u7F51\u3002")}catch(e){message("resourceMsg",e.message)}};

$("changeIPv4").onclick=async()=>{try{const id=await profileId(),iid=$("ipInstance").value.trim(),reservedIpId=$("reservedIpId").value.trim();if(!iid)throw Error("\u8BF7\u586B\u5199\u5B9E\u4F8B OCID");const cidrList=$("ipCidrs").value.split(/[
,;]+/).map(x=>x.trim()).filter(Boolean);const d=await call("/api/accounts/"+id+"/instances/"+encodeURIComponent(iid)+"/change-ip","POST",{reservedIpId:reservedIpId||undefined,cidrList});message("ipMsg","IPv4 \u64CD\u4F5C\u6210\u529F\uFF1A"+JSON.stringify(d))}catch(e){message("ipMsg",e.message)}};
$("enableIPv6").onclick=async()=>{try{const id=await profileId(),iid=$("ipInstance").value.trim();if(!iid)throw Error("\u8BF7\u586B\u5199\u5B9E\u4F8B OCID");const d=await call("/api/accounts/"+id+"/instances/"+encodeURIComponent(iid)+"/ipv6","POST",{enabled:true});message("ipMsg","IPv6 \u5DF2\u5206\u914D\uFF1A"+JSON.stringify(d))}catch(e){message("ipMsg",e.message)}};
$("disableIPv6").onclick=async()=>{try{const id=await profileId(),iid=$("ipInstance").value.trim();if(!iid)throw Error("\u8BF7\u586B\u5199\u5B9E\u4F8B OCID");if(!confirm("\u786E\u5B9A\u5220\u9664\u8BE5\u5B9E\u4F8B VNIC \u4E0A\u7684 IPv6 \u5730\u5740\uFF1F"))return;const d=await call("/api/accounts/"+id+"/instances/"+encodeURIComponent(iid)+"/ipv6","POST",{enabled:false});message("ipMsg","IPv6 \u5DF2\u5220\u9664\uFF1A"+JSON.stringify(d))}catch(e){message("ipMsg",e.message)}};
$("volumeAttach").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/volume-attachments","POST",{instanceId:$("volumeInstance").value.trim(),volumeId:$("volumeId").value.trim()});message("volumeMsg","\u5377\u9644\u52A0\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF1A"+JSON.stringify(d))}catch(e){message("volumeMsg",e.message)}};
async function loadTasks(){try{const d=await call("/api/tasks");$("taskResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("taskResult").textContent=e.message}}
$("taskRefresh").onclick=loadTasks;
$("taskCreate").onclick=async()=>{try{const id=await profileId();let payload={};try{payload=JSON.parse($("taskPayload").value||"{}")}catch{throw Error("\u4EFB\u52A1\u53C2\u6570\u5FC5\u987B\u662F\u5408\u6CD5 JSON")};const d=await call("/api/tasks","POST",{accountId:id,taskType:$("taskType").value,targetCount:Number($("taskTargetCount").value),intervalSec:Number($("taskInterval").value),payload});message("taskResult","\u4EFB\u52A1\u5DF2\u521B\u5EFA\uFF1A"+d.id);await loadTasks()}catch(e){message("taskResult",e.message)}};
$("systemSave").onclick=async()=>{try{const b={};if($("cfToken").value.trim())b["cloudflare.api_token"]=$("cfToken").value.trim();if($("tgToken").value.trim())b["telegram.bot_token"]=$("tgToken").value.trim();if($("tgChat").value.trim())b["telegram.chat_id"]=$("tgChat").value.trim();await call("/api/system/secrets","PUT",b);$("cfToken").value=$("tgToken").value="";message("systemResult","\u96C6\u6210\u5BC6\u94A5\u5DF2\u52A0\u5BC6\u4FDD\u5B58\u3002")}catch(e){message("systemResult",e.message)}};
$("notifyTest").onclick=async()=>{try{await call("/api/notifications/test","POST",{});message("systemResult","Telegram \u901A\u77E5\u53D1\u9001\u6210\u529F\u3002")}catch(e){message("systemResult",e.message)}};
$("totpGenerate").onclick=async()=>{try{const d=await call("/api/system/totp/generate","POST",{});message("totpResult","\u5BC6\u94A5\uFF1A"+d.secret+"

\u624B\u52A8\u6DFB\u52A0\u5730\u5740\uFF1A"+d.otpauthUrl+"

\u8BF7\u5148\u6DFB\u52A0\u5230\u9A8C\u8BC1\u5668\uFF0C\u518D\u8F93\u5165\u9A8C\u8BC1\u7801\u542F\u7528\u3002")}catch(e){message("totpResult",e.message)}};
$("totpEnable").onclick=async()=>{try{await call("/api/system/totp/enable","POST",{code:$("totpSetupCode").value});message("totpResult","TOTP \u53CC\u91CD\u9A8C\u8BC1\u5DF2\u542F\u7528\u3002\u4E0B\u6B21\u767B\u5F55\u9700\u586B\u5199\u9A8C\u8BC1\u7801\u3002")}catch(e){message("totpResult",e.message)}};
$("totpDisable").onclick=async()=>{try{await call("/api/system/totp/disable","POST",{code:$("totpSetupCode").value});message("totpResult","TOTP \u53CC\u91CD\u9A8C\u8BC1\u5DF2\u5173\u95ED\u3002")}catch(e){message("totpResult",e.message)}};
$("dnsRecords").onclick=async()=>{try{const d=await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records");message("systemResult",JSON.stringify(d.items||[],null,2))}catch(e){message("systemResult",e.message)}};
$("dnsCreate").onclick=async()=>{try{const b={type:$("dnsRecordType").value,name:$("dnsRecordName").value,content:$("dnsRecordContent").value,ttl:1,proxied:$("dnsProxied").value==="true"};const d=await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records","POST",b);message("systemResult","DNS \u8BB0\u5F55\u5DF2\u521B\u5EFA\uFF1A"+JSON.stringify(d.item))}catch(e){message("systemResult",e.message)}};
$("dnsUpdate").onclick=async()=>{try{const b={type:$("dnsRecordType").value,name:$("dnsRecordName").value,content:$("dnsRecordContent").value,ttl:1,proxied:$("dnsProxied").value==="true"};const d=await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records/"+encodeURIComponent($("dnsRecordId").value),"PUT",b);message("systemResult","DNS \u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF1A"+JSON.stringify(d.item))}catch(e){message("systemResult",e.message)}};
$("dnsDelete").onclick=async()=>{try{if(!confirm("\u786E\u5B9A\u5220\u9664\u8BE5 DNS \u8BB0\u5F55\uFF1F"))return;await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records/"+encodeURIComponent($("dnsRecordId").value),"DELETE");message("systemResult","DNS \u8BB0\u5F55\u5DF2\u5220\u9664")}catch(e){message("systemResult",e.message)}};
$("dnsZones").onclick=async()=>{try{const d=await call("/api/dns/zones");message("systemResult",JSON.stringify(d.items||[],null,2))}catch(e){message("systemResult",e.message)}};
$("volumeResize").onclick=async()=>{try{const id=await profileId(),vid=$("volumeManageId").value.trim();const d=await call("/api/accounts/"+id+"/volumes/"+encodeURIComponent(vid),"PATCH",{sizeInGBs:$("volumeSize").value?Number($("volumeSize").value):undefined,vpusPerGB:$("volumeVpu").value?Number($("volumeVpu").value):undefined});message("volumeMsg","\u5377\u8C03\u6574\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF1A"+JSON.stringify(d))}catch(e){message("volumeMsg",e.message)}};
$("volumeDetach").onclick=async()=>{try{const id=await profileId(),aid=$("volumeAttachmentId").value.trim();if(!confirm("\u786E\u5B9A\u5378\u8F7D\u6B64\u5377\uFF1F"))return;await call("/api/accounts/"+id+"/volume-attachments?attachmentId="+encodeURIComponent(aid),"DELETE");message("volumeMsg","\u5377\u5378\u8F7D\u8BF7\u6C42\u5DF2\u63D0\u4EA4")}catch(e){message("volumeMsg",e.message)}};
$("vcnCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/vcns","POST",{displayName:$("vcnName").value,cidrBlock:$("vcnCidr").value});message("profileMsg","VCN \u521B\u5EFA\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF1A"+JSON.stringify(d))}catch(e){message("profileMsg",e.message)}};
$("subnetCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/subnets","POST",{vcnId:$("subnetVcnId").value,displayName:$("subnetName").value,cidrBlock:$("subnetCidr").value});message("profileMsg","\u5B50\u7F51\u521B\u5EFA\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF1A"+JSON.stringify(d))}catch(e){message("profileMsg",e.message)}};
$("reservedIpCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/reserved-ips","POST",{displayName:$("reservedIpName").value});message("ipMsg","\u9884\u7559 IPv4 \u5DF2\u7533\u8BF7\uFF1A"+JSON.stringify(d.item))}catch(e){message("ipMsg",e.message)}};
$("reservedIpDelete").onclick=async()=>{try{const id=await profileId(),rid=$("reservedIpManageId").value.trim();if(!confirm("\u91CA\u653E\u9884\u7559 IP\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002"))return;await call("/api/accounts/"+id+"/reserved-ips/"+encodeURIComponent(rid)+"?confirm=true","DELETE");message("ipMsg","\u9884\u7559 IPv4 \u5DF2\u91CA\u653E")}catch(e){message("ipMsg",e.message)}};
$("iamCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/iam/users","POST",{name:$("iamName").value,email:$("iamEmail").value});message("profileMsg","IAM \u7528\u6237\u521B\u5EFA\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF1A"+JSON.stringify(d.item))}catch(e){message("profileMsg",e.message)}};
$("iamDelete").onclick=async()=>{try{const id=await profileId(),uid=$("iamUserId").value.trim();if(!confirm("\u5220\u9664 IAM \u7528\u6237\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002"))return;await call("/api/accounts/"+id+"/iam/users/"+encodeURIComponent(uid)+"?confirm=true","DELETE");message("profileMsg","IAM \u7528\u6237\u5220\u9664\u8BF7\u6C42\u5DF2\u63D0\u4EA4")}catch(e){message("profileMsg",e.message)}};
$("consoleCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/serial-console","POST",{instanceId:$("consoleInstance").value.trim(),publicKey:$("consolePublicKey").value.trim()});message("profileMsg","\u4E32\u884C\u63A7\u5236\u53F0\u8FDE\u63A5\u5DF2\u521B\u5EFA\uFF1A"+JSON.stringify(d.item))}catch(e){message("profileMsg",e.message)}};
$("bucketCreate").onclick=async()=>{try{const id=await profileId(),ns=$("objectNamespace").value.trim();const d=await call("/api/object-storage/buckets","POST",{accountId:id,namespace:ns,name:$("bucketCreateName").value});message("analyticsResult","Bucket \u5DF2\u521B\u5EFA\uFF1A"+JSON.stringify(d.item))}catch(e){message("analyticsResult",e.message)}};
$("bucketDelete").onclick=async()=>{try{const id=await profileId(),ns=$("objectNamespace").value.trim(),bucket=$("objectBucket").value.trim();if(!confirm("\u5220\u9664 Bucket \u53CA\u5176\u4E2D\u5BF9\u8C61\uFF1F\u8BF7\u5148\u786E\u8BA4\u5DF2\u6E05\u7A7A\u3002"))return;await call("/api/object-storage/buckets?accountId="+id+"&namespace="+encodeURIComponent(ns)+"&bucket="+encodeURIComponent(bucket)+"&confirm=true","DELETE");message("analyticsResult","Bucket \u5220\u9664\u8BF7\u6C42\u5DF2\u63D0\u4EA4")}catch(e){message("analyticsResult",e.message)}};
$("monitorCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/monitoring/rules","POST",{accountId:id,ruleType:$("monitorType").value,threshold:Number($("monitorThreshold").value),action:$("monitorAction").value,enabled:true});message("monitorResult","\u76D1\u63A7\u89C4\u5219\u5DF2\u521B\u5EFA\uFF1A"+d.id)}catch(e){message("monitorResult",e.message)}};
$("monitorRefresh").onclick=async()=>{try{const d=await call("/api/monitoring/rules");message("monitorResult",JSON.stringify(d.items||[],null,2))}catch(e){message("monitorResult",e.message)}};
$("domainAdd").onclick=async()=>{try{const d=await call("/api/domains","POST",{domain:$("domainName").value});message("domainResult","\u5DF2\u6DFB\u52A0\u57DF\u540D\u76D1\u63A7\uFF1A"+JSON.stringify(d))}catch(e){message("domainResult",e.message)}};
$("domainRefresh").onclick=async()=>{try{const d=await call("/api/domains");message("domainResult",JSON.stringify(d.items||[],null,2))}catch(e){message("domainResult",e.message)}};
$("trafficQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/traffic","POST",{start:new Date(Date.now()-7*86400000).toISOString(),end:new Date().toISOString()});message("analyticsResult",JSON.stringify(d,null,2))}catch(e){message("analyticsResult",e.message)}};
$("costQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/cost","POST",{startDate:$("costStart").value,endDate:$("costEnd").value,granularity:"DAILY"});message("analyticsResult",JSON.stringify(d,null,2))}catch(e){message("analyticsResult",e.message)}};
$("objectNamespaceQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/object-storage/namespace?accountId="+id);$("objectNamespace").value=d.namespace||"";message("analyticsResult",JSON.stringify(d,null,2))}catch(e){message("analyticsResult",e.message)}};
$("objectBucketsQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/object-storage/buckets?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value));message("analyticsResult",JSON.stringify(d.items||[],null,2))}catch(e){message("analyticsResult",e.message)}};
$("objectUpload").onclick=async()=>{try{const id=await profileId(),file=$("objectFile").files[0];if(!file)throw Error("\u8BF7\u9009\u62E9\u6587\u4EF6");if(file.size>4*1024*1024)throw Error("\u5355\u6587\u4EF6\u6700\u5927 4 MB");const name=$("objectName").value.trim()||file.name;const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(",")[1]||"");r.onerror=reject;r.readAsDataURL(file)});await call("/api/object-storage/object","PUT",{accountId:id,namespace:$("objectNamespace").value,bucket:$("objectBucket").value,objectName:name,dataBase64:data,contentType:file.type||"application/octet-stream"});message("analyticsResult","\u4E0A\u4F20\u6210\u529F\uFF1A"+name)}catch(e){message("analyticsResult",e.message)}};
$("objectDownload").onclick=async()=>{try{const id=await profileId(),q="/api/object-storage/object?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value)+"&bucket="+encodeURIComponent($("objectBucket").value)+"&objectName="+encodeURIComponent($("objectName").value);const d=await call(q);const bytes=Uint8Array.from(atob(d.dataBase64),c=>c.charCodeAt(0));const blob=new Blob([bytes],{type:d.contentType});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=$("objectName").value.split("/").pop()||"object";a.click();URL.revokeObjectURL(a.href);message("analyticsResult","\u4E0B\u8F7D\u6210\u529F")}catch(e){message("analyticsResult",e.message)}};
$("objectDelete").onclick=async()=>{try{const id=await profileId();if(!confirm("\u786E\u5B9A\u6C38\u4E45\u5220\u9664\u6B64\u5BF9\u8C61\uFF1F"))return;const q="/api/object-storage/object?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value)+"&bucket="+encodeURIComponent($("objectBucket").value)+"&objectName="+encodeURIComponent($("objectName").value);await call(q,"DELETE");message("analyticsResult","\u5BF9\u8C61\u5DF2\u5220\u9664")}catch(e){message("analyticsResult",e.message)}};
$("objectItemsQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/object-storage/objects?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value)+"&bucket="+encodeURIComponent($("objectBucket").value));message("analyticsResult",JSON.stringify(d.items||[],null,2))}catch(e){message("analyticsResult",e.message)}};
$("backupExport").onclick=async()=>{try{const d=await call("/api/backup/export");const blob=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ounerk-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(a.href);message("backupMsg","\u52A0\u5BC6\u5907\u4EFD\u5DF2\u5BFC\u51FA\u3002")}catch(e){message("backupMsg",e.message)}};
$("backupImport").onclick=async()=>{try{const d=JSON.parse($("backupText").value);const r=await call("/api/backup/import","POST",d);message("backupMsg","\u6062\u590D\u6210\u529F\uFF1A"+JSON.stringify(r));await loadProfiles()}catch(e){message("backupMsg",e.message)}};
loadProfiles();

init();
<\/script></html>`;
function page() {
  return new Response(html, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer" } });
}
__name(page, "page");
async function handler(req, e) {
  const u = new URL(req.url);
  if (req.method === "GET" && u.pathname === "/") return page();
  if (req.method === "GET" && u.pathname === "/api/health") return json({ ok: true, name: "Ounerk OCI \u7BA1\u7406\u9762\u677F", d1: !!e.DB, panelPasswordConfigured: !!e.PANEL_PASSWORD, sessionSecretReady: !!e.SESSION_SECRET && e.SESSION_SECRET.length >= 32, encryptionSecretReady: !!e.KEY_ENCRYPTION_SECRET && e.KEY_ENCRYPTION_SECRET.length >= 32, secretsDistinct: !!e.SESSION_SECRET && !!e.KEY_ENCRYPTION_SECRET && e.SESSION_SECRET !== e.KEY_ENCRYPTION_SECRET });
  if (!e.DB || !e.PANEL_PASSWORD || !e.SESSION_SECRET || e.SESSION_SECRET.length < 32 || !e.KEY_ENCRYPTION_SECRET || e.KEY_ENCRYPTION_SECRET.length < 32 || e.SESSION_SECRET === e.KEY_ENCRYPTION_SECRET) return json({ error: "Worker Secrets \u914D\u7F6E\u65E0\u6548\u3002\u8BF7\u5728 Cloudflare \u7684 Secrets\uFF08\u4E0D\u662F\u666E\u901A Variables\uFF09\u4E2D\u5206\u522B\u8BBE\u7F6E PANEL_PASSWORD\u3001SESSION_SECRET\u3001KEY_ENCRYPTION_SECRET\uFF1BSESSION_SECRET \u548C KEY_ENCRYPTION_SECRET \u5FC5\u987B\u5404\u81EA\u4E3A\u4E0D\u540C\u7684 32 \u4F4D\u4EE5\u4E0A\u968F\u673A\u503C\u3002" }, 503);
  if (req.method === "POST" && u.pathname === "/api/auth/login") {
    const ip = await hash(e.SESSION_SECRET + ":" + (req.headers.get("CF-Connecting-IP") || "unknown")), now = Math.floor(Date.now() / 1e3);
    const row = await e.DB.prepare("SELECT window_started_at,attempts,blocked_until FROM login_limits WHERE ip_hash=?").bind(ip).first();
    if (row && row.blocked_until > now) return json({ error: "\u5C1D\u8BD5\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002" }, 429);
    if (!row || now - row.window_started_at > 900) await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,0,0) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at=excluded.window_started_at,attempts=0,blocked_until=0").bind(ip, now).run();
    let b;
    try {
      b = await req.json();
    } catch {
      return json({ error: "\u8BF7\u6C42\u683C\u5F0F\u9519\u8BEF\u3002" }, 400);
    }
    if (!equal(await hash(b.password || ""), await hash(e.PANEL_PASSWORD))) {
      await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip, now, now + 900).run();
      return json({ error: "\u5BC6\u7801\u9519\u8BEF\u3002" }, 401);
    }
    if (await isTotpEnabled(e) && !await verifyTotp(e, String(b.code || ""))) {
      await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip, now, now + 900).run();
      return json({ error: "\u9700\u8981\u6B63\u786E\u7684 TOTP \u9A8C\u8BC1\u7801\u3002" }, 401);
    }
    await e.DB.prepare("DELETE FROM login_limits WHERE ip_hash=?").bind(ip).run();
    const t = token(), c = token(24);
    await e.DB.prepare("INSERT INTO sessions(token_hash,csrf_hash,created_at,expires_at) VALUES(?,?,?,?)").bind(await hash(t), await hash(c), now, now + ttl).run();
    const h = new Headers();
    h.append("Set-Cookie", "__Host-ounerk_session=" + t + "; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=" + ttl);
    h.append("Set-Cookie", "ounerk_csrf=" + c + "; Secure; SameSite=Strict; Path=/; Max-Age=" + ttl);
    return json({ ok: true }, 200, h);
  }
  const s = await getSession(req, e);
  if (req.method === "GET" && u.pathname === "/api/auth/me") {
    if (!s) return json({ authenticated: false }, 401);
    return json({ authenticated: true });
  }
  if (req.method === "POST" && u.pathname === "/api/auth/logout") {
    if (s && !await csrf(req, s)) return json({ error: "CSRF \u6821\u9A8C\u5931\u8D25\u3002" }, 403);
    if (s) await e.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(s.token_hash).run();
    const h = new Headers();
    h.append("Set-Cookie", "__Host-ounerk_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0");
    h.append("Set-Cookie", "ounerk_csrf=; Secure; SameSite=Strict; Path=/; Max-Age=0");
    return json({ ok: true }, 200, h);
  }
  if (!s) return json({ error: "\u8BF7\u5148\u767B\u5F55\u3002" }, 401);
  if (req.method !== "GET" && !await csrf(req, s)) return json({ error: "CSRF \u6821\u9A8C\u5931\u8D25\u3002" }, 403);
  const featureResponse = await handleOciFeatures(req, e);
  if (featureResponse) return featureResponse;
  if (req.method === "GET" && u.pathname === "/api/config") {
    const c = await loadConfig(e);
    return json(c ? { tenancyOCID: c.tenancyOCID, userOCID: c.userOCID, fingerprint: c.fingerprint, region: c.region, compartmentOCID: c.compartmentOCID, hasPrivateKey: true, configured: true } : { configured: false, hasPrivateKey: false });
  }
  if (req.method === "POST" && u.pathname === "/api/config") {
    let b;
    try {
      b = await req.json();
    } catch {
      return json({ error: "\u914D\u7F6E\u683C\u5F0F\u9519\u8BEF\u3002" }, 400);
    }
    const old = await loadConfig(e), c = { ...b, privateKey: b.privateKey?.trim() || old?.privateKey || "" };
    if (!c.tenancyOCID || !c.userOCID || !c.fingerprint || !c.region || !/^[a-z0-9-]+$/.test(c.region) || !c.compartmentOCID || !c.privateKey.includes("-----BEGIN")) return json({ error: "\u8BF7\u5B8C\u6574\u586B\u5199 OCID\u3001Fingerprint\u3001Region\u3001Compartment \u548C PEM \u79C1\u94A5\u3002" }, 400);
    try {
      await crypto.subtle.importKey("pkcs8", pem(c.privateKey), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
    } catch {
      return json({ error: "\u79C1\u94A5\u65E0\u6CD5\u89E3\u6790\u3002\u8BF7\u4F7F\u7528\u4E0E OCI Fingerprint \u5BF9\u5E94\u7684\u672A\u52A0\u5BC6 PKCS#8 PEM \u79C1\u94A5\u3002" }, 400);
    }
    await saveEncrypted(c, e);
    return json({ ok: true });
  }
  if (req.method === "POST" && u.pathname === "/api/oci/test" || req.method === "GET" && u.pathname === "/api/instances" || req.method === "POST" && u.pathname === "/api/instances/action") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      if (req.method === "POST" && u.pathname === "/api/instances/action") {
        let b;
        try {
          b = await req.json();
        } catch {
          return json({ error: "\u8BF7\u6C42\u683C\u5F0F\u9519\u8BEF\u3002" }, 400);
        }
        if (!b.instanceId || !["START", "STOP", "SOFTRESET"].includes(b.action || "")) return json({ error: "\u4E0D\u652F\u6301\u7684\u64CD\u4F5C\u3002" }, 400);
        const p2 = "/20160918/instances/" + encodeURIComponent(b.instanceId) + "?action=" + b.action;
        const x2 = await oci(c, "POST", p2, "{}");
        if (!x2.r.ok) return json({ error: "OCI " + x2.r.status + ": " + x2.text.slice(0, 500) }, 502);
        return json({ ok: true });
      }
      const p = "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100";
      const x = await oci(c, "GET", p);
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 500) }, 502);
      if (u.pathname === "/api/oci/test") return json({ ok: true, message: "OCI API \u7B7E\u540D\u8BA4\u8BC1\u6210\u529F\u3002" });
      return json({ items: JSON.parse(x.text) });
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "OCI \u8BF7\u6C42\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "GET" && u.pathname === "/api/oci/catalog") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const type = u.searchParams.get("type") || "";
      const paths = { images: "/20160918/images", shapes: "/20160918/shapes", availabilityDomains: "/20160918/availabilityDomains", vcns: "/20160918/vcns", subnets: "/20160918/subnets", bootVolumes: "/20160918/bootVolumes", volumes: "/20160918/volumes", vnicAttachments: "/20160918/vnicAttachments" };
      if (!Object.prototype.hasOwnProperty.call(paths, type)) return json({ error: "\u4E0D\u652F\u6301\u7684\u8D44\u6E90\u7C7B\u578B\u3002" }, 400);
      const apiPath = paths[type];
      if (!apiPath) return json({ error: "\u4E0D\u652F\u6301\u7684\u8D44\u6E90\u7C7B\u578B\u3002" }, 400);
      const q = new URLSearchParams({ compartmentId: c.compartmentOCID, limit: "100" });
      if (type === "images") {
        q.set("sortBy", "TIMECREATED");
        q.set("sortOrder", "DESC");
      }
      const x = await oci(c, "GET", apiPath + "?" + q.toString());
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 500) }, 502);
      return json({ items: JSON.parse(x.text), type });
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "OCI \u67E5\u8BE2\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "GET" && u.pathname === "/api/oci/resource") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const type = u.searchParams.get("type") || "", id = u.searchParams.get("id") || "";
      const roots = { instance: "/20160918/instances/", vnic: "/20160918/vnics/", bootVolume: "/20160918/bootVolumes/", volume: "/20160918/volumes/" };
      const root = roots[type];
      if (!root || !/^ocid1\.[a-zA-Z0-9._-]+$/.test(id)) return json({ error: "\u8D44\u6E90\u7C7B\u578B\u6216 OCID \u65E0\u6548\u3002" }, 400);
      const x = await oci(c, "GET", root + encodeURIComponent(id));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 500) }, 502);
      return json({ item: JSON.parse(x.text) });
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "OCI \u67E5\u8BE2\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "POST" && u.pathname === "/api/instances/create") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const b = await req.json();
      if (!b.availabilityDomain || !b.shape || !b.imageId || !b.subnetId || !b.displayName?.trim()) return json({ error: "\u53EF\u7528\u57DF\u3001\u89C4\u683C\u3001\u955C\u50CF\u3001\u5B50\u7F51\u548C\u5B9E\u4F8B\u540D\u79F0\u5747\u4E3A\u5FC5\u586B\u9879\u3002" }, 400);
      if (!/^ocid1\.image\./.test(b.imageId) || !/^ocid1\.subnet\./.test(b.subnetId)) return json({ error: "\u955C\u50CF\u6216\u5B50\u7F51 OCID \u683C\u5F0F\u65E0\u6548\u3002" }, 400);
      const ocpus = Number(b.ocpus || 1), memory = Number(b.memoryInGBs || 6), boot = Number(b.bootVolumeSizeInGBs || 50);
      if (!Number.isFinite(ocpus) || ocpus <= 0 || ocpus > 128 || !Number.isFinite(memory) || memory < 1 || memory > 2048 || !Number.isInteger(boot) || boot < 50 || boot > 32768) return json({ error: "CPU\u3001\u5185\u5B58\u6216\u542F\u52A8\u5377\u5BB9\u91CF\u8D85\u51FA\u5141\u8BB8\u8303\u56F4\u3002" }, 400);
      const metadata = {};
      if (b.sshPublicKey?.trim()) metadata.ssh_authorized_keys = b.sshPublicKey.trim();
      const body = { availabilityDomain: b.availabilityDomain, compartmentId: c.compartmentOCID, displayName: b.displayName.trim().slice(0, 100), shape: b.shape, shapeConfig: { ocpus, memoryInGBs: memory }, sourceDetails: { sourceType: "image", imageId: b.imageId, bootVolumeSizeInGBs: boot }, createVnicDetails: { subnetId: b.subnetId, assignPublicIp: b.assignPublicIp !== false }, ...Object.keys(metadata).length ? { metadata } : {} };
      const x = await oci(c, "POST", "/20160918/instances", JSON.stringify(body));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 700) }, 502);
      const item = JSON.parse(x.text);
      await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_CREATE", item.id, JSON.stringify({ shape: b.shape, displayName: b.displayName }), Math.floor(Date.now() / 1e3)).run();
      return json({ ok: true, item }, 202);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "\u521B\u5EFA\u5B9E\u4F8B\u8BF7\u6C42\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "POST" && u.pathname === "/api/instances/terminate") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const b = await req.json();
      if (!b.instanceId || !/^ocid1\.instance\./.test(b.instanceId)) return json({ error: "\u5B9E\u4F8B OCID \u65E0\u6548\u3002" }, 400);
      const preserve = b.preserveBootVolume !== false;
      const x = await oci(c, "DELETE", "/20160918/instances/" + encodeURIComponent(b.instanceId) + "?preserveBootVolume=" + String(preserve));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 600) }, 502);
      await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_TERMINATE", b.instanceId, JSON.stringify({ preserveBootVolume: preserve }), Math.floor(Date.now() / 1e3)).run();
      return json({ ok: true, message: preserve ? "\u7EC8\u6B62\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF0C\u4FDD\u7559\u542F\u52A8\u5377\u3002" : "\u7EC8\u6B62\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF0C\u540C\u65F6\u5220\u9664\u542F\u52A8\u5377\u3002" }, 202);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "\u7EC8\u6B62\u5B9E\u4F8B\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "POST" && u.pathname === "/api/instances/resize") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const b = await req.json();
      if (!b.instanceId || !/^ocid1\.instance\./.test(b.instanceId) || !b.shape) return json({ error: "\u5B9E\u4F8B OCID \u548C\u76EE\u6807 Shape \u5FC5\u586B\u3002" }, 400);
      const detail = await oci(c, "GET", "/20160918/instances/" + encodeURIComponent(b.instanceId));
      if (!detail.r.ok) return json({ error: "\u8BFB\u53D6\u5B9E\u4F8B\u5931\u8D25\uFF1A" + detail.r.status }, 502);
      const current = JSON.parse(detail.text), body = { shape: b.shape };
      if (b.ocpus !== void 0 || b.memoryInGBs !== void 0) body.shapeConfig = { ocpus: Number(b.ocpus ?? current["shape-config"]?.ocpus), memoryInGBs: Number(b.memoryInGBs ?? current["shape-config"]?.memoryInGBs) };
      const x = await oci(c, "PUT", "/20160918/instances/" + encodeURIComponent(b.instanceId), JSON.stringify(body));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 600) }, 502);
      await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_RESIZE", b.instanceId, JSON.stringify(body), Math.floor(Date.now() / 1e3)).run();
      return json({ ok: true, item: JSON.parse(x.text) }, 202);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "\u8C03\u6574\u5B9E\u4F8B\u89C4\u683C\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "GET" && u.pathname === "/api/audit") {
    const rows = await e.DB.prepare("SELECT action,resource_id,detail,created_at FROM audit_logs ORDER BY id DESC LIMIT 100").all();
    return json({ items: rows.results || [] });
  }
  return json({ error: "\u63A5\u53E3\u4E0D\u5B58\u5728\u3002" }, 404);
}
__name(handler, "handler");
var index_default = { fetch(req, env) {
  return handler(req, env).catch((err) => {
    console.error("Ounerk request failure", err);
    return json({ error: err instanceof Error ? err.message : "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5 Worker \u65E5\u5FD7\u3002" }, 500);
  });
}, scheduled(_controller, env, ctx) {
  ctx.waitUntil(scheduledOciTasks(env));
} };
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
