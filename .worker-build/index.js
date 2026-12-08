var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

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
function der(tag, body) {
  const head = Uint8Array.from([tag, ...derLength(body.length)]);
  const out = new Uint8Array(head.length + body.length);
  out.set(head);
  out.set(body, head.length);
  return out;
}
__name(der, "der");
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
    return der(48, join([Uint8Array.from([2, 1, 0]), der(48, oid), der(4, raw)]));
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
var html = `<!doctype html><html lang='zh-CN'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Ounerk OCI \u7BA1\u7406\u9762\u677F</title><style>body{margin:0;background:#101827;color:#e6edf7;font:14px system-ui}header{padding:18px 5%;background:#172438;font-size:20px;font-weight:bold}main{max-width:1050px;margin:28px auto;padding:0 16px}.card{background:#19283c;border:1px solid #30445d;border-radius:10px;padding:20px;margin:16px 0}h2{font-size:17px;margin:0 0 14px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}label{display:block;color:#afc0d5;margin:8px 0 5px}input,textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:6px;border:1px solid #405571;background:#0e1929;color:white}textarea{height:130px}button{padding:9px 14px;margin:10px 6px 0 0;border:0;border-radius:6px;background:#58a2ff;color:#081523;font-weight:bold;cursor:pointer}.muted{color:#9bacc1}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:10px;border-bottom:1px solid #30445d;word-break:break-all}.hide{display:none}.msg{margin-top:12px;color:#a9d5ff;white-space:pre-wrap}@media(max-width:650px){.grid{grid-template-columns:1fr}}</style><header>Ounerk <span style='color:#69aaff'>OCI \u4E91\u7BA1\u7406</span></header><main><section id='login' class='card'><h2>\u9762\u677F\u767B\u5F55</h2><label>\u9762\u677F\u5BC6\u7801</label><input id='pw' type='password'><button id='loginBtn'>\u767B\u5F55</button><div id='lm' class='msg'></div></section><section id='app' class='hide'><div class='card'><button id='logout'>\u9000\u51FA\u767B\u5F55</button><h2>OCI \u5B9E\u4F8B\u7BA1\u7406</h2><div class='muted'>\u4F7F\u7528 OCI \u5B98\u65B9 API \u7B7E\u540D\uFF0C\u4E0D\u4F7F\u7528 Oracle \u63A7\u5236\u53F0\u5BC6\u7801\u6216\u7F51\u9875\u767B\u5F55\u3002</div><button id='refresh'>\u5237\u65B0\u5B9E\u4F8B</button><div id='im' class='msg'></div><table><thead><tr><th>\u5B9E\u4F8B\u540D\u79F0 / OCID</th><th>\u72B6\u6001</th><th>\u89C4\u683C</th><th>\u53EF\u7528\u57DF</th><th>\u64CD\u4F5C</th></tr></thead><tbody id='rows'></tbody></table></div><div class='card'><h2>OCI API \u914D\u7F6E</h2><p class='muted'>\u79C1\u94A5\u4F7F\u7528 AES-256-GCM \u52A0\u5BC6\u540E\u4FDD\u5B58\u5728\u4F60\u81EA\u5DF1\u7684 D1 \u6570\u636E\u5E93\u3002\u8BFB\u53D6\u914D\u7F6E\u4E0D\u4F1A\u8FD4\u56DE\u79C1\u94A5\u3002</p><div class='grid'><div><label>Tenancy OCID</label><input id='tenancyOCID'></div><div><label>User OCID</label><input id='userOCID'></div><div><label>Fingerprint</label><input id='fingerprint'></div><div><label>Region\uFF08\u4F8B\u5982 us-phoenix-1\uFF09</label><input id='region'></div><div style='grid-column:1/-1'><label>Compartment OCID</label><input id='compartmentOCID'></div><div style='grid-column:1/-1'><label>API \u79C1\u94A5 PEM\uFF08\u5DF2\u4FDD\u5B58\u53EF\u7559\u7A7A\uFF09</label><textarea id='privateKey' placeholder='-----BEGIN PRIVATE KEY-----'></textarea></div></div><button id='save'>\u52A0\u5BC6\u4FDD\u5B58</button><button id='test'>\u6D4B\u8BD5 OCI \u8FDE\u63A5</button><div id='cm' class='msg'></div></div><div class='card'><h2>OCI \u8D44\u6E90\u7BA1\u7406</h2><p class='muted'>\u652F\u6301\u955C\u50CF\u3001Shape\u3001\u53EF\u7528\u57DF\u3001VCN\u3001\u5B50\u7F51\u3001\u542F\u52A8\u5377\u548C\u6570\u636E\u5377\u67E5\u8BE2\uFF1B\u5B9E\u4F8B\u521B\u5EFA\u3001\u89C4\u683C\u8C03\u6574\u4E0E\u7EC8\u6B62\u5747\u901A\u8FC7 OCI \u5B98\u65B9 API \u6267\u884C\u3002</p><div class='grid'><div><label>\u8D44\u6E90\u76EE\u5F55</label><select id='catalogType'><option value='images'>\u955C\u50CF</option><option value='shapes'>\u5B9E\u4F8B\u89C4\u683C Shape</option><option value='availabilityDomains'>\u53EF\u7528\u57DF</option><option value='vcns'>VCN</option><option value='subnets'>\u5B50\u7F51</option><option value='bootVolumes'>\u542F\u52A8\u5377</option><option value='volumes'>\u6570\u636E\u5377</option><option value='vnicAttachments'>VNIC \u6302\u8F7D</option></select></div><div><label>&nbsp;</label><button id='catalogLoad'>\u67E5\u8BE2\u8D44\u6E90</button></div></div><pre id='catalogResult' class='msg' style='max-height:260px;overflow:auto;white-space:pre-wrap'></pre><h2 style='margin-top:22px'>\u521B\u5EFA\u5B9E\u4F8B</h2><div class='grid'><div><label>\u5B9E\u4F8B\u540D\u79F0</label><input id='newName' placeholder='Ounerk-Instance'></div><div><label>\u53EF\u7528\u57DF\uFF08Availability Domain\uFF09</label><input id='newAd' placeholder='\u67E5\u8BE2\u53EF\u7528\u57DF\u540E\u586B\u5199\u5B8C\u6574\u540D\u79F0'></div><div><label>Shape</label><input id='newShape' placeholder='VM.Standard.A1.Flex'></div><div><label>\u955C\u50CF OCID</label><input id='newImage' placeholder='ocid1.image...'></div><div><label>\u5B50\u7F51 OCID</label><input id='newSubnet' placeholder='ocid1.subnet...'></div><div><label>OCPU</label><input id='newOcpu' type='number' min='1' value='1'></div><div><label>\u5185\u5B58 GB</label><input id='newMemory' type='number' min='1' value='6'></div><div><label>\u542F\u52A8\u5377 GB\uFF08\u6700\u5C0F 50\uFF09</label><input id='newBoot' type='number' min='50' value='50'></div><div style='grid-column:1/-1'><label>SSH \u516C\u94A5\uFF08\u5EFA\u8BAE\u586B\u5199\uFF1B\u4E0D\u63A5\u53D7 root \u5BC6\u7801\uFF09</label><textarea id='newSsh' placeholder='ssh-ed25519 AAAA...'></textarea></div></div><button id='createInstance'>\u63D0\u4EA4\u521B\u5EFA\u8BF7\u6C42</button><div id='resourceMsg' class='msg'></div><h2 style='margin-top:22px'>\u5BA1\u8BA1\u8BB0\u5F55\uFF08\u6700\u8FD1 100 \u6761\uFF09</h2><button id='auditLoad'>\u5237\u65B0\u5BA1\u8BA1\u8BB0\u5F55</button><pre id='auditResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre></div><div class='card muted'>\u5B89\u5168\u5EFA\u8BAE\uFF1A\u4E3A\u9762\u677F\u521B\u5EFA\u72EC\u7ACB OCI IAM \u7528\u6237\u548C API Key\uFF0C\u53EA\u6388\u4E88\u5FC5\u8981\u6743\u9650\uFF1B\u4E0D\u8981\u4F7F\u7528\u4E3B\u8D26\u53F7\u7BA1\u7406\u5458\u5BC6\u94A5\u3002\u5F53\u524D\u7248\u672C\u63D0\u4F9B\u5B9E\u4F8B\u5217\u8868\u3001\u542F\u52A8\u3001\u505C\u6B62\u548C\u8F6F\u91CD\u542F\uFF0C\u4E0D\u63D0\u4F9B\u81EA\u52A8\u5220\u9664\u5B9E\u4F8B\u3002</div></section></main><script>
let csrfToken="";
const $=id=>document.getElementById(id);
function message(id,s){$(id).textContent=s}
async function call(path,method="GET",data){const h={"content-type":"application/json"};if(csrfToken)h["X-CSRF-Token"]=csrfToken;const r=await fetch(path,{method,headers:h,credentials:"same-origin",body:data===undefined?undefined:JSON.stringify(data)});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||"\u8BF7\u6C42\u5931\u8D25 "+r.status);return d}
function readCsrf(){const x=document.cookie.split("; ").find(x=>x.startsWith("ounerk_csrf="));csrfToken=x?decodeURIComponent(x.slice(12)):""}
function show(on){$("login").classList.toggle("hide",on);$("app").classList.toggle("hide",!on)}
async function init(){try{await call("/api/auth/me");readCsrf();show(true);await loadConfig()}catch{show(false)}}
$("loginBtn").onclick=async()=>{try{await call("/api/auth/login","POST",{password:$("pw").value});readCsrf();show(true);$("pw").value="";await loadConfig()}catch(e){message("lm",e.message)}};
$("pw").onkeydown=e=>{if(e.key==="Enter")$("loginBtn").click()};
$("logout").onclick=async()=>{try{await call("/api/auth/logout","POST",{})}catch{}csrfToken="";show(false)};
async function loadConfig(){try{const c=await call("/api/config");["tenancyOCID","userOCID","fingerprint","region","compartmentOCID"].forEach(k=>$(k).value=c[k]||"");message("cm",c.hasPrivateKey?"\u79C1\u94A5\u5DF2\u52A0\u5BC6\u4FDD\u5B58\uFF08\u7559\u7A7A\u4E0D\u66F4\u6362\uFF09\u3002":"\u5C1A\u672A\u4FDD\u5B58 OCI \u914D\u7F6E\u3002");if(c.configured)await loadInstances()}catch(e){message("cm",e.message)}}
$("save").onclick=async()=>{try{const c={};["tenancyOCID","userOCID","fingerprint","region","compartmentOCID","privateKey"].forEach(k=>c[k]=$(k).value.trim());await call("/api/config","POST",c);$("privateKey").value="";message("cm","OCI \u914D\u7F6E\u5DF2\u52A0\u5BC6\u4FDD\u5B58\u3002");await loadInstances()}catch(e){message("cm",e.message)}};
$("test").onclick=async()=>{try{const r=await call("/api/oci/test","POST",{});message("cm",r.message)}catch(e){message("cm",e.message)}};
$("refresh").onclick=loadInstances;
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function loadInstances(){try{const d=await call("/api/instances");$("rows").innerHTML=(d.items||[]).map(x=>{const state=x["lifecycle-state"]||"UNKNOWN",acts=state==="RUNNING"?["STOP","SOFTRESET"]:state==="STOPPED"?["START"]:[];return "<tr><td>"+esc(x["display-name"])+"<br><small>"+esc(x.id)+"</small></td><td>"+esc(state)+"</td><td>"+esc(x.shape)+"</td><td>"+esc(x["availability-domain"])+"</td><td>"+acts.map(a=>"<button data-id='"+esc(x.id)+"' data-a='"+a+"'>"+({START:"\u542F\u52A8",STOP:"\u505C\u6B62",SOFTRESET:"\u91CD\u542F"}[a])+"</button>").join("")+"<button data-id='"+esc(x.id)+"' data-a='RESIZE'>\u8C03\u6574\u89C4\u683C</button><button data-id='"+esc(x.id)+"' data-a='TERMINATE'>\u7EC8\u6B62(\u4FDD\u7559\u542F\u52A8\u5377)</button></td></tr>"}).join("")||"<tr><td colspan='5'>\u6CA1\u6709\u5B9E\u4F8B</td></tr>";$("rows").querySelectorAll("button").forEach(b=>b.onclick=()=>action(b.dataset.id,b.dataset.a));message("im","\u5B9E\u4F8B\u5217\u8868\u5DF2\u5237\u65B0\u3002")}catch(e){message("im",e.message)}}
async function action(id,a){try{if(a==="TERMINATE"){if(!confirm("\u786E\u5B9A\u7EC8\u6B62\u8BE5\u5B9E\u4F8B\uFF1F\u5C06\u4FDD\u7559\u542F\u52A8\u5377\uFF0C\u4F46\u5B9E\u4F8B\u672C\u8EAB\u4E0D\u53EF\u6062\u590D\u3002"))return;const d=await call("/api/instances/terminate","POST",{instanceId:id,preserveBootVolume:true});message("im",d.message||"\u7EC8\u6B62\u8BF7\u6C42\u5DF2\u63D0\u4EA4\u3002");return}if(a==="RESIZE"){const shape=prompt("\u8F93\u5165\u76EE\u6807 Shape");if(!shape)return;const ocpus=Number(prompt("\u8F93\u5165 OCPU \u6570\u91CF","1")),memoryInGBs=Number(prompt("\u8F93\u5165\u5185\u5B58 GB","6"));if(!confirm("\u786E\u8BA4\u8C03\u6574\u5B9E\u4F8B\u89C4\u683C\uFF1F\u53EF\u80FD\u89E6\u53D1\u505C\u673A\u6216\u4EA7\u751F\u8D39\u7528\u3002"))return;await call("/api/instances/resize","POST",{instanceId:id,shape,ocpus,memoryInGBs});message("im","\u89C4\u683C\u8C03\u6574\u8BF7\u6C42\u5DF2\u63D0\u4EA4\u3002");return}if(!confirm("\u786E\u5B9A\u6267\u884C"+({START:"\u542F\u52A8",STOP:"\u505C\u6B62",SOFTRESET:"\u91CD\u542F"}[a])+"\uFF1F"))return;await call("/api/instances/action","POST",{instanceId:id,action:a});message("im","\u64CD\u4F5C\u5DF2\u63D0\u4EA4\uFF0C\u7A0D\u540E\u5237\u65B0\u72B6\u6001\u3002")}catch(e){message("im",e.message)}}
$("catalogLoad").onclick=async()=>{try{const t=$("catalogType").value,d=await call("/api/oci/catalog?type="+encodeURIComponent(t));$("catalogResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("catalogResult").textContent=e.message}};
$("createInstance").onclick=async()=>{if(!confirm("\u786E\u8BA4\u5411 OCI \u63D0\u4EA4\u5B9E\u4F8B\u521B\u5EFA\u8BF7\u6C42\uFF1F\u521B\u5EFA\u540E\u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002"))return;try{const b={displayName:$("newName").value,availabilityDomain:$("newAd").value,shape:$("newShape").value,imageId:$("newImage").value,subnetId:$("newSubnet").value,ocpus:Number($("newOcpu").value),memoryInGBs:Number($("newMemory").value),bootVolumeSizeInGBs:Number($("newBoot").value),sshPublicKey:$("newSsh").value};const d=await call("/api/instances/create","POST",b);message("resourceMsg","\u521B\u5EFA\u8BF7\u6C42\u5DF2\u63D0\u4EA4\u3002\u5B9E\u4F8B OCID\uFF1A"+(d.item?.id||"\u8BF7\u5237\u65B0\u5B9E\u4F8B\u5217\u8868\u67E5\u770B"));await loadInstances()}catch(e){message("resourceMsg",e.message)}};
$("auditLoad").onclick=async()=>{try{const d=await call("/api/audit");$("auditResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("auditResult").textContent=e.message}};
init();
<\/script></html>`;
function page() {
  return new Response(html, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer" } });
}
__name(page, "page");
async function handler(req, e) {
  const u = new URL(req.url);
  if (req.method === "GET" && u.pathname === "/") return page();
  if (req.method === "GET" && u.pathname === "/api/health") return json({ ok: true, name: "Ounerk OCI \u7BA1\u7406\u9762\u677F" });
  if (!e.DB || !e.PANEL_PASSWORD || !e.SESSION_SECRET || e.SESSION_SECRET.length < 32 || !e.KEY_ENCRYPTION_SECRET || e.KEY_ENCRYPTION_SECRET.length < 32) return json({ error: "\u8BF7\u8BBE\u7F6E PANEL_PASSWORD\u3001SESSION_SECRET\u3001KEY_ENCRYPTION_SECRET \u4E09\u4E2A Worker Secrets\uFF08\u540E\u4E24\u4E2A\u81F3\u5C11 32 \u4E2A\u5B57\u7B26\uFF09\u3002" }, 503);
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
  return handler(req, env).catch(() => json({ error: "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5 Worker \u65E5\u5FD7\u3002" }, 500));
} };
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
