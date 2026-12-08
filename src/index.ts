import { handleOciFeatures, scheduledOciTasks, isTotpEnabled, verifyTotp } from "./oci-features";
interface Env {
  DB: D1Database;
  PANEL_PASSWORD: string;
  SESSION_SECRET: string;
  KEY_ENCRYPTION_SECRET: string;
}
type OciConfig = { tenancyOCID:string; userOCID:string; fingerprint:string; region:string; compartmentOCID:string; privateKey:string };
const enc = new TextEncoder();
const ttl = 28800;
const json = (v:unknown,s=200,h:HeadersInit={}) => new Response(JSON.stringify(v),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...h}});
const hex = (b:Uint8Array) => Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");
const b64 = (b:Uint8Array) => { let x=""; for(const n of b)x+=String.fromCharCode(n); return btoa(x); };
const unb64 = (s:string) => Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hash = async(s:string) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(s))));
const token = (n=32) => {const b=new Uint8Array(n);crypto.getRandomValues(b);return hex(b);};
const equal = (a:string,b:string) => {let d=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)d|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return d===0;};
function ck(req:Request,n:string):string|null {for(const p of (req.headers.get("Cookie")||"").split(";")){const i=p.indexOf("=");if(i>=0&&p.slice(0,i).trim()===n)return decodeURIComponent(p.slice(i+1).trim());}return null;}
async function getSession(req:Request,e:Env){const t=ck(req,"__Host-ounerk_session");if(!t)return null;return e.DB.prepare("SELECT token_hash,csrf_hash FROM sessions WHERE token_hash=? AND expires_at>?").bind(await hash(t),Math.floor(Date.now()/1000)).first<{token_hash:string;csrf_hash:string}>();}
async function csrf(req:Request,s:{csrf_hash:string}){const h=req.headers.get("X-CSRF-Token"),c=ck(req,"ounerk_csrf");return !!h&&!!c&&equal(h,c)&&equal(await hash(h),s.csrf_hash);}
async function key(e:Env){const m=await crypto.subtle.importKey("raw",enc.encode(e.KEY_ENCRYPTION_SECRET),"HKDF",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:enc.encode("Ounerk-v1"),info:enc.encode("OCI-private-config")},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);}
async function saveEncrypted(c:OciConfig,e:Env){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},await key(e),enc.encode(JSON.stringify(c)));await e.DB.prepare("INSERT INTO app_config(id,ciphertext,iv,updated_at) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv,updated_at=excluded.updated_at").bind(b64(new Uint8Array(ct)),b64(iv),Math.floor(Date.now()/1000)).run();}
async function loadConfig(e:Env):Promise<OciConfig|null>{const r=await e.DB.prepare("SELECT ciphertext,iv FROM app_config WHERE id=1").first<{ciphertext:string;iv:string}>();if(!r)return null;const p=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(r.iv)},await key(e),unb64(r.ciphertext));return JSON.parse(new TextDecoder().decode(p)) as OciConfig;}
function derLength(n:number):number[]{if(n<128)return [n];const a:number[]=[];while(n>0){a.unshift(n&255);n>>=8;}return [0x80|a.length,...a];}
function der(tag:number,body:Uint8Array):Uint8Array{const head=Uint8Array.from([tag,...derLength(body.length)]);const out=new Uint8Array(head.length+body.length);out.set(head);out.set(body,head.length);return out;}
function join(parts:Uint8Array[]):Uint8Array{const out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let at=0;for(const p of parts){out.set(p,at);at+=p.length;}return out;}
function pem(s:string):Uint8Array{const label=(s.match(/-----BEGIN ([^-]+)-----/)||[])[1]||"";const raw=unb64(s.replace(/-----BEGIN [^-]+-----|-----END [^-]+-----|\s/g,""));if(label==="RSA PRIVATE KEY"){const oid=Uint8Array.from([0x06,0x09,0x2a,0x86,0x48,0x86,0xf7,0x0d,0x01,0x01,0x01,0x05,0x00]);return der(0x30,join([Uint8Array.from([0x02,0x01,0x00]),der(0x30,oid),der(0x04,raw)]));}return raw;}
async function oci(c:OciConfig,method:string,path:string,body?:string){
 const host="iaas."+c.region+".oraclecloud.com",date=new Date().toUTCString();
 const lines=["(request-target): "+method.toLowerCase()+" "+path,"host: "+host,"date: "+date];
 const headers:Record<string,string>={date};
 if(body!==undefined){const bytes=enc.encode(body);const sum=b64(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)));headers["content-type"]="application/json";headers["x-content-sha256"]=sum;lines.push("content-type: application/json","content-length: "+bytes.length,"x-content-sha256: "+sum);}
 const k=await crypto.subtle.importKey("pkcs8",pem(c.privateKey) as unknown as BufferSource,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
 const sig=b64(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5",k,enc.encode(lines.join("\n")))));
 const signed=body!==undefined?"(request-target) host date content-type content-length x-content-sha256":"(request-target) host date";
 headers.authorization='Signature version="1",keyId="'+c.tenancyOCID+"/"+c.userOCID+"/"+c.fingerprint+'",algorithm="rsa-sha256",headers="'+signed+'",signature="'+sig+'"';
 const r=await fetch("https://"+host+path,{method,headers,body});const text=await r.text();return {r,text};
}
const html = `<!doctype html><html lang='zh-CN'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Ounerk OCI 管理面板</title><style>body{margin:0;background:#101827;color:#e6edf7;font:14px system-ui}header{padding:18px 5%;background:#172438;font-size:20px;font-weight:bold}main{max-width:1050px;margin:28px auto;padding:0 16px}.card{background:#19283c;border:1px solid #30445d;border-radius:10px;padding:20px;margin:16px 0}h2{font-size:17px;margin:0 0 14px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}label{display:block;color:#afc0d5;margin:8px 0 5px}input,textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:6px;border:1px solid #405571;background:#0e1929;color:white}textarea{height:130px}button{padding:9px 14px;margin:10px 6px 0 0;border:0;border-radius:6px;background:#58a2ff;color:#081523;font-weight:bold;cursor:pointer}.muted{color:#9bacc1}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:10px;border-bottom:1px solid #30445d;word-break:break-all}.hide{display:none}.msg{margin-top:12px;color:#a9d5ff;white-space:pre-wrap}@media(max-width:650px){.grid{grid-template-columns:1fr}}</style><header>Ounerk <span style='color:#69aaff'>OCI 云管理</span></header><main><section id='login' class='card'><h2>面板登录</h2><label>面板密码</label><input id='pw' type='password'><label>验证器验证码（启用 MFA 后填写）</label><input id='totpCode' inputmode='numeric' maxlength='6'><button id='loginBtn'>登录</button><div id='lm' class='msg'></div></section><section id='app' class='hide'><div class='card'><button id='logout'>退出登录</button><h2>OCI 实例管理</h2><div class='muted'>使用 OCI 官方 API 签名，不使用 Oracle 控制台密码或网页登录。</div><button id='refresh'>刷新实例</button><div id='im' class='msg'></div><table><thead><tr><th>实例名称 / OCID</th><th>状态</th><th>规格</th><th>可用域</th><th>操作</th></tr></thead><tbody id='rows'></tbody></table></div><div class='card'><h2>OCI API 配置</h2><p class='muted'>私钥使用 AES-256-GCM 加密后保存在你自己的 D1 数据库。读取配置不会返回私钥。</p><div class='grid'><div><label>Tenancy OCID</label><input id='tenancyOCID'></div><div><label>User OCID</label><input id='userOCID'></div><div><label>Fingerprint</label><input id='fingerprint'></div><div><label>Region（例如 us-phoenix-1）</label><input id='region'></div><div style='grid-column:1/-1'><label>Compartment OCID</label><input id='compartmentOCID'></div><div style='grid-column:1/-1'><label>API 私钥 PEM（已保存可留空）</label><textarea id='privateKey' placeholder='-----BEGIN PRIVATE KEY-----'></textarea></div></div><button id='save'>加密保存</button><button id='test'>测试 OCI 连接</button><div id='cm' class='msg'></div></div><div class='card'><h2>OCI 资源管理</h2><p class='muted'>支持镜像、Shape、可用域、VCN、子网、启动卷和数据卷查询；实例创建、规格调整与终止均通过 OCI 官方 API 执行。</p><div class='grid'><div><label>资源目录</label><select id='catalogType'><option value='images'>镜像</option><option value='shapes'>实例规格 Shape</option><option value='availabilityDomains'>可用域</option><option value='vcns'>VCN</option><option value='subnets'>子网</option><option value='bootVolumes'>启动卷</option><option value='volumes'>数据卷</option><option value='vnicAttachments'>VNIC 挂载</option></select></div><div><label>&nbsp;</label><button id='catalogLoad'>查询资源</button></div></div><pre id='catalogResult' class='msg' style='max-height:260px;overflow:auto;white-space:pre-wrap'></pre><h2 style='margin-top:22px'>创建实例</h2><div class='grid'><div><label>实例名称</label><input id='newName' placeholder='Ounerk-Instance'></div><div><label>可用域（Availability Domain）</label><input id='newAd' placeholder='查询可用域后填写完整名称'></div><div><label>Shape</label><input id='newShape' placeholder='VM.Standard.A1.Flex'></div><div><label>镜像 OCID</label><input id='newImage' placeholder='ocid1.image...'></div><div><label>子网 OCID</label><input id='newSubnet' placeholder='ocid1.subnet...'></div><div><label>OCPU</label><input id='newOcpu' type='number' min='1' value='1'></div><div><label>内存 GB</label><input id='newMemory' type='number' min='1' value='6'></div><div><label>启动卷 GB（最小 50）</label><input id='newBoot' type='number' min='50' value='50'></div><div style='grid-column:1/-1'><label>SSH 公钥（建议填写；不接受 root 密码）</label><textarea id='newSsh' placeholder='ssh-ed25519 AAAA...'></textarea></div></div><button id='createInstance'>提交创建请求</button><div id='resourceMsg' class='msg'></div><h2 style='margin-top:22px'>审计记录（最近 100 条）</h2><button id='auditLoad'>刷新审计记录</button><pre id='auditResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre></div><div class='card'><h2>多 OCI 账号与完整资源管理</h2><p class='muted'>每个 OCI Profile 的 API 私钥独立加密保存。支持账号切换、实例、网络、IPv4/IPv6、预留 IP、卷、配额、IAM、串行控制台和后台任务。</p>
<div class='grid'><div><label>OCI Profile</label><select id='profileSelect'></select></div><div><label>&nbsp;</label><button id='profileRefresh'>刷新账号</button></div>
<div><label>账号名称</label><input id='profileName' placeholder='我的 OCI 账号'></div><div><label>Region</label><input id='profileRegion' placeholder='us-phoenix-1'></div>
<div><label>Tenancy OCID</label><input id='profileTenancy'></div><div><label>User OCID</label><input id='profileUser'></div>
<div><label>Fingerprint</label><input id='profileFingerprint'></div><div><label>Compartment OCID</label><input id='profileCompartment'></div>
<div style='grid-column:1/-1'><label>API 私钥 PEM（只在新增/更换时填写）</label><textarea id='profileKey' placeholder='-----BEGIN PRIVATE KEY-----'></textarea></div></div>
<button id='profileAdd'>新增 OCI Profile</button><button id='profileTest'>测试所选账号</button><button id='profileDelete'>删除所选账号</button><div id='profileMsg' class='msg'></div>
<h2 style='margin-top:22px'>实例 / 网络 / 存储</h2><button id='profileInstances'>实例列表</button><button id='profileNetwork'>网络与 VNIC</button><button id='profileVolumes'>卷与挂载</button><button id='profileIps'>预留 IP</button><button id='profileQuotas'>配额</button><button id='profileTenant'>租户与用户</button><button id='profileConsole'>串行控制台连接</button>
<table><thead><tr><th>实例</th><th>状态</th><th>规格</th><th>操作</th></tr></thead><tbody id='profileInstanceRows'></tbody></table><pre id='profileResult' class='msg' style='max-height:300px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>预留 IP / IPv6 操作</h2><div class='grid'><div><label>实例 OCID（用于换 IP / IPv6）</label><input id='ipInstance'></div><div><label>预留 IP OCID（可留空换临时 IPv4）</label><input id='reservedIpId'></div></div><button id='changeIPv4'>更换 IPv4 / 绑定预留 IP</button><button id='enableIPv6'>分配 IPv6</button><button id='disableIPv6'>删除 IPv6</button><div id='ipMsg' class='msg'></div>
<h2 style='margin-top:22px'>卷挂载</h2><div class='grid'><div><label>实例 OCID</label><input id='volumeInstance'></div><div><label>卷 OCID</label><input id='volumeId'></div></div><button id='volumeAttach'>附加数据卷</button><div id='volumeMsg' class='msg'></div>
<h2 style='margin-top:22px'>后台自动任务</h2><p class='muted'>定时任务每分钟执行；容量不足或临时限流会自动退避重试。可创建开机、换 IPv4、换 IPv6、规格调整任务。</p><div class='grid'><div><label>任务类型</label><select id='taskType'><option value='launch'>自动开机 / 容量重试</option><option value='change-ip'>自动更换 IPv4</option><option value='change-ipv6'>更换 IPv6</option><option value='resize'>规格调整</option></select></div><div><label>执行间隔（秒）</label><input id='taskInterval' type='number' min='30' value='60'></div><div style='grid-column:1/-1'><label>任务参数 JSON（按任务类型填写）</label><textarea id='taskPayload' placeholder='例如：{"instanceId":"ocid1.instance...","enabled":true}'></textarea></div></div><button id='taskCreate'>创建任务</button><button id='taskRefresh'>刷新任务</button><pre id='taskResult' class='msg' style='max-height:240px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>Cloudflare DNS / Telegram 通知</h2><div class='grid'><div><label>Cloudflare API Token（加密保存）</label><input id='cfToken' type='password'></div><div><label>Telegram Bot Token（加密保存）</label><input id='tgToken' type='password'></div><div><label>Telegram Chat ID</label><input id='tgChat'></div></div><button id='systemSave'>保存集成配置</button><button id='notifyTest'>测试 Telegram 通知</button><button id='dnsZones'>查询 Cloudflare Zones</button><pre id='systemResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>流量监控 / 实例保活</h2><div class='grid'><div><label>监控类型</label><select id='monitorType'><option value='instance-health'>实例停机通知</option><option value='traffic-guard'>月流量守护</option></select></div><div><label>流量阈值 GB（仅流量守护）</label><input id='monitorThreshold' type='number' value='9000'></div><div><label>超阈值动作</label><select id='monitorAction'><option value='notify'>仅通知</option><option value='shutdown'>超额自动关机</option><option value='restart'>停机自动拉起</option></select></div></div><button id='monitorCreate'>为当前账号创建监控规则</button><button id='monitorRefresh'>查看监控规则</button><pre id='monitorResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>域名 / SSL 到期监控</h2><div class='grid'><div><label>主域名</label><input id='domainName' placeholder='example.com'></div><div><label>&nbsp;</label><button id='domainAdd'>添加域名监控</button></div></div><button id='domainRefresh'>刷新域名监控列表</button><pre id='domainResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>流量 / 费用 / 对象存储</h2><div class='grid'><div><label>开始日期（费用查询）</label><input id='costStart' type='date'></div><div><label>结束日期</label><input id='costEnd' type='date'></div><div><label>Object Storage Namespace</label><input id='objectNamespace'></div><div><label>Bucket 名称</label><input id='objectBucket'></div><div><label>对象名称 / 文件路径</label><input id='objectName'></div><div><label>上传文件（单文件最大 4 MB）</label><input id='objectFile' type='file'></div></div><button id='trafficQuery'>查询近 7 天流量</button><button id='costQuery'>查询费用</button><button id='objectNamespaceQuery'>查询 Namespace</button><button id='objectBucketsQuery'>查询 Buckets</button><button id='objectItemsQuery'>查询对象列表</button><button id='objectUpload'>上传对象</button><button id='objectDownload'>下载对象</button><button id='objectDelete'>删除对象</button><pre id='analyticsResult' class='msg' style='max-height:220px;overflow:auto;white-space:pre-wrap'></pre>
<h2 style='margin-top:22px'>面板双重验证（TOTP）</h2><p class='muted'>可使用 Google Authenticator、Aegis、2FAS 等验证器。启用后登录需输入 6 位动态码。</p><button id='totpGenerate'>生成验证器密钥</button><pre id='totpResult' class='msg' style='white-space:pre-wrap'></pre><div class='grid'><div><label>验证器 6 位验证码</label><input id='totpSetupCode' maxlength='6' inputmode='numeric'></div></div><button id='totpEnable'>验证并启用 MFA</button><button id='totpDisable'>关闭 MFA</button>
<h2 style='margin-top:22px'>Cloudflare DNS 记录管理</h2><div class='grid'><div><label>Zone ID</label><input id='dnsZoneId'></div><div><label>Record ID（修改/删除时填写）</label><input id='dnsRecordId'></div><div><label>记录类型</label><select id='dnsRecordType'><option>A</option><option>AAAA</option><option>CNAME</option><option>TXT</option><option>MX</option><option>SRV</option></select></div><div><label>记录名称</label><input id='dnsRecordName' placeholder='www.example.com'></div><div><label>记录内容</label><input id='dnsRecordContent'></div><div><label>代理</label><select id='dnsProxied'><option value='false'>DNS only</option><option value='true'>Proxied</option></select></div></div><button id='dnsRecords'>列出记录</button><button id='dnsCreate'>新增记录</button><button id='dnsUpdate'>修改记录</button><button id='dnsDelete'>删除记录</button>
<h2 style='margin-top:22px'>备份 / 恢复</h2><p class='muted'>备份文件包含加密后的 OCI 私钥与系统配置，不包含明文密钥。恢复时必须使用原 KEY_ENCRYPTION_SECRET，否则无法解密旧数据。</p><button id='backupExport'>导出加密备份</button><textarea id='backupText' placeholder='也可粘贴 Ounerk 备份 JSON 后恢复'></textarea><button id='backupImport'>恢复备份</button><div id='backupMsg' class='msg'></div>
</div><div class='card muted'>安全建议：为面板创建独立 OCI IAM 用户和 API Key，只授予必要权限；不要使用主账号管理员密钥。支持多 OCI Profile、实例创建/启停/重启/终止/升降配、网络与 IP、预留 IP、卷、配额、IAM、串行控制台、定时任务、Cloudflare DNS、Telegram 通知和加密备份。</div></section></main><script>
let csrfToken="";
const $=id=>document.getElementById(id);
function message(id,s){$(id).textContent=s}
async function call(path,method="GET",data){const h={"content-type":"application/json"};if(csrfToken)h["X-CSRF-Token"]=csrfToken;const r=await fetch(path,{method,headers:h,credentials:"same-origin",body:data===undefined?undefined:JSON.stringify(data)});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||"请求失败 "+r.status);return d}
function readCsrf(){const x=document.cookie.split("; ").find(x=>x.startsWith("ounerk_csrf="));csrfToken=x?decodeURIComponent(x.slice(12)):""}
function show(on){$("login").classList.toggle("hide",on);$("app").classList.toggle("hide",!on)}
async function init(){try{await call("/api/auth/me");readCsrf();show(true);await loadConfig()}catch{show(false)}}
$("loginBtn").onclick=async()=>{try{await call("/api/auth/login","POST",{password:$("pw").value,code:$("totpCode").value});readCsrf();show(true);$("pw").value=$("totpCode").value="";await loadConfig()}catch(e){message("lm",e.message)}};
$("pw").onkeydown=e=>{if(e.key==="Enter")$("loginBtn").click()};
$("logout").onclick=async()=>{try{await call("/api/auth/logout","POST",{})}catch{}csrfToken="";show(false)};
async function loadConfig(){try{const c=await call("/api/config");["tenancyOCID","userOCID","fingerprint","region","compartmentOCID"].forEach(k=>$(k).value=c[k]||"");message("cm",c.hasPrivateKey?"私钥已加密保存（留空不更换）。":"尚未保存 OCI 配置。");if(c.configured)await loadInstances();await loadProfiles();await loadTasks()}catch(e){message("cm",e.message)}}
$("save").onclick=async()=>{try{const c={};["tenancyOCID","userOCID","fingerprint","region","compartmentOCID","privateKey"].forEach(k=>c[k]=$(k).value.trim());await call("/api/config","POST",c);$("privateKey").value="";message("cm","OCI 配置已加密保存。");await loadInstances()}catch(e){message("cm",e.message)}};
$("test").onclick=async()=>{try{const r=await call("/api/oci/test","POST",{});message("cm",r.message)}catch(e){message("cm",e.message)}};
$("refresh").onclick=loadInstances;
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function loadInstances(){try{const d=await call("/api/instances");$("rows").innerHTML=(d.items||[]).map(x=>{const state=x["lifecycle-state"]||"UNKNOWN",acts=state==="RUNNING"?["STOP","SOFTRESET"]:state==="STOPPED"?["START"]:[];return "<tr><td>"+esc(x["display-name"])+"<br><small>"+esc(x.id)+"</small></td><td>"+esc(state)+"</td><td>"+esc(x.shape)+"</td><td>"+esc(x["availability-domain"])+"</td><td>"+acts.map(a=>"<button data-id='"+esc(x.id)+"' data-a='"+a+"'>"+({START:"启动",STOP:"停止",SOFTRESET:"重启"}[a])+"</button>").join("")+"<button data-id='"+esc(x.id)+"' data-a='RESIZE'>调整规格</button><button data-id='"+esc(x.id)+"' data-a='TERMINATE'>终止(保留启动卷)</button></td></tr>"}).join("")||"<tr><td colspan='5'>没有实例</td></tr>";$("rows").querySelectorAll("button").forEach(b=>b.onclick=()=>action(b.dataset.id,b.dataset.a));message("im","实例列表已刷新。")}catch(e){message("im",e.message)}}
async function action(id,a){try{if(a==="TERMINATE"){if(!confirm("确定终止该实例？将保留启动卷，但实例本身不可恢复。"))return;const d=await call("/api/instances/terminate","POST",{instanceId:id,preserveBootVolume:true});message("im",d.message||"终止请求已提交。");return}if(a==="RESIZE"){const shape=prompt("输入目标 Shape");if(!shape)return;const ocpus=Number(prompt("输入 OCPU 数量","1")),memoryInGBs=Number(prompt("输入内存 GB","6"));if(!confirm("确认调整实例规格？可能触发停机或产生费用。"))return;await call("/api/instances/resize","POST",{instanceId:id,shape,ocpus,memoryInGBs});message("im","规格调整请求已提交。");return}if(!confirm("确定执行"+({START:"启动",STOP:"停止",SOFTRESET:"重启"}[a])+"？"))return;await call("/api/instances/action","POST",{instanceId:id,action:a});message("im","操作已提交，稍后刷新状态。")}catch(e){message("im",e.message)}}
$("catalogLoad").onclick=async()=>{try{const t=$("catalogType").value,d=await call("/api/oci/catalog?type="+encodeURIComponent(t));$("catalogResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("catalogResult").textContent=e.message}};
$("createInstance").onclick=async()=>{if(!confirm("确认向所选 OCI Profile 提交实例创建请求？创建后可能产生费用。"))return;try{const id=await profileId();const b={displayName:$("newName").value,availabilityDomain:$("newAd").value,shape:$("newShape").value,imageId:$("newImage").value,subnetId:$("newSubnet").value,ocpus:Number($("newOcpu").value),memoryInGBs:Number($("newMemory").value),bootVolumeSizeInGBs:Number($("newBoot").value),sshPublicKey:$("newSsh").value};const d=await call("/api/accounts/"+id+"/instances","POST",b);message("resourceMsg","创建请求已提交。实例 OCID："+(d.item?.id||"请刷新实例列表查看"));await $("profileInstances").click()}catch(e){message("resourceMsg",e.message)}};
$("auditLoad").onclick=async()=>{try{const d=await call("/api/audit");$("auditResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("auditResult").textContent=e.message}};

let activeProfile="";
async function profileId(){if(!$("profileSelect").value)throw Error("请先新增或选择 OCI Profile");return $("profileSelect").value}
async function loadProfiles(){try{const d=await call("/api/accounts");const items=d.items||[];$("profileSelect").innerHTML=items.map(x=>"<option value='"+esc(x.id)+"'>"+esc(x.name)+" · "+esc(x.region)+"</option>").join("");if(activeProfile&&items.some(x=>x.id===activeProfile))$("profileSelect").value=activeProfile;activeProfile=$("profileSelect").value||"";message("profileMsg",items.length?"已加载 "+items.length+" 个 OCI Profile。":"尚无独立 Profile，可在上方新增。")}catch(e){message("profileMsg",e.message)}}
$("profileRefresh").onclick=loadProfiles;
$("profileSelect").onchange=()=>{activeProfile=$("profileSelect").value};
$("profileAdd").onclick=async()=>{try{const b={name:$("profileName").value,region:$("profileRegion").value,tenancyOCID:$("profileTenancy").value,userOCID:$("profileUser").value,fingerprint:$("profileFingerprint").value,compartmentOCID:$("profileCompartment").value,privateKey:$("profileKey").value};const d=await call("/api/accounts","POST",b);activeProfile=d.id;$("profileKey").value="";await loadProfiles();$("profileSelect").value=d.id;message("profileMsg","OCI Profile 已加密保存。")}catch(e){message("profileMsg",e.message)}};
$("profileTest").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/test","POST",{});message("profileMsg",d.message)}catch(e){message("profileMsg",e.message)}};
$("profileDelete").onclick=async()=>{try{const id=await profileId();if(!confirm("删除该 Profile 及其任务？OCI 云端资源不会被删除。"))return;await call("/api/accounts/"+id,"DELETE");activeProfile="";await loadProfiles();message("profileMsg","Profile 已删除。")}catch(e){message("profileMsg",e.message)}};
async function profileInstanceAction(iid,a){try{const id=await profileId(),base="/api/accounts/"+id+"/instances/"+encodeURIComponent(iid);if(["START","STOP","SOFTRESET"].includes(a)){if(!confirm("确认执行实例操作？"))return;await call(base+"/action","POST",{action:a})}else if(a==="RESIZE"){const shape=prompt("目标 Shape");if(!shape)return;const ocpus=Number(prompt("OCPU","1")),memoryInGBs=Number(prompt("内存 GB","6"));await call(base+"/spec","PATCH",{shape,ocpus,memoryInGBs})}else if(a==="TERMINATE"){if(!confirm("终止实例？默认保留启动卷。"))return;await call(base+"/terminate","POST",{preserveBootVolume:true,confirm:true})}else if(a==="IPS"){const d=await call(base+"/ips");$("profileResult").textContent=JSON.stringify(d,null,2);return}else if(a==="IPV4"){const d=await call(base+"/change-ip","POST",{});$("profileResult").textContent=JSON.stringify(d,null,2);return}else if(a==="IPV6"){const d=await call(base+"/ipv6","POST",{enabled:true});$("profileResult").textContent=JSON.stringify(d,null,2);return}else if(a==="RENAME"){const displayName=prompt("新实例名称");if(!displayName)return;await call(base+"/rename","PATCH",{displayName})}await $("profileInstances").click()}catch(e){message("profileMsg",e.message)}}
async function profileGet(path){try{const id=await profileId();const d=await call("/api/accounts/"+id+"/"+path);$("profileResult").textContent=JSON.stringify(d,null,2)}catch(e){$("profileResult").textContent=e.message}}
$("profileInstances").onclick=async()=>{try{const id=await profileId(),d=await call("/api/accounts/"+id+"/instances");const rows=d.items||[];$("profileInstanceRows").innerHTML=rows.map(x=>"<tr><td>"+esc(x.displayName)+"<br><small>"+esc(x.id)+"</small></td><td>"+esc(x.lifecycleState)+"</td><td>"+esc(x.shape)+"</td><td><button data-id='"+esc(x.id)+"' data-a='START'>启动</button><button data-id='"+esc(x.id)+"' data-a='STOP'>停止</button><button data-id='"+esc(x.id)+"' data-a='SOFTRESET'>重启</button><button data-id='"+esc(x.id)+"' data-a='RESIZE'>改规格</button><button data-id='"+esc(x.id)+"' data-a='IPS'>IP</button><button data-id='"+esc(x.id)+"' data-a='IPV4'>换 IPv4</button><button data-id='"+esc(x.id)+"' data-a='IPV6'>换 IPv6</button><button data-id='"+esc(x.id)+"' data-a='RENAME'>改名</button><button data-id='"+esc(x.id)+"' data-a='TERMINATE'>终止</button></td></tr>").join("");$("profileInstanceRows").querySelectorAll("button").forEach(b=>b.onclick=()=>profileInstanceAction(b.dataset.id,b.dataset.a));$("profileResult").textContent="共 "+rows.length+" 台实例"}catch(e){$("profileResult").textContent=e.message}};
$("profileNetwork").onclick=()=>profileGet("network");
$("profileVolumes").onclick=()=>profileGet("volumes");
$("profileIps").onclick=()=>profileGet("reserved-ips");
$("profileQuotas").onclick=()=>profileGet("quotas");
$("profileTenant").onclick=()=>profileGet("tenant");
$("profileConsole").onclick=()=>profileGet("serial-console");
$("changeIPv4").onclick=async()=>{try{const id=await profileId(),iid=$("ipInstance").value.trim(),reservedIpId=$("reservedIpId").value.trim();if(!iid)throw Error("请填写实例 OCID");const d=await call("/api/accounts/"+id+"/instances/"+encodeURIComponent(iid)+"/change-ip","POST",{reservedIpId:reservedIpId||undefined});message("ipMsg","IPv4 操作成功："+JSON.stringify(d))}catch(e){message("ipMsg",e.message)}};
$("enableIPv6").onclick=async()=>{try{const id=await profileId(),iid=$("ipInstance").value.trim();if(!iid)throw Error("请填写实例 OCID");const d=await call("/api/accounts/"+id+"/instances/"+encodeURIComponent(iid)+"/ipv6","POST",{enabled:true});message("ipMsg","IPv6 已分配："+JSON.stringify(d))}catch(e){message("ipMsg",e.message)}};
$("disableIPv6").onclick=async()=>{try{const id=await profileId(),iid=$("ipInstance").value.trim();if(!iid)throw Error("请填写实例 OCID");if(!confirm("确定删除该实例 VNIC 上的 IPv6 地址？"))return;const d=await call("/api/accounts/"+id+"/instances/"+encodeURIComponent(iid)+"/ipv6","POST",{enabled:false});message("ipMsg","IPv6 已删除："+JSON.stringify(d))}catch(e){message("ipMsg",e.message)}};
$("volumeAttach").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/volume-attachments","POST",{instanceId:$("volumeInstance").value.trim(),volumeId:$("volumeId").value.trim()});message("volumeMsg","卷附加请求已提交："+JSON.stringify(d))}catch(e){message("volumeMsg",e.message)}};
async function loadTasks(){try{const d=await call("/api/tasks");$("taskResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("taskResult").textContent=e.message}}
$("taskRefresh").onclick=loadTasks;
$("taskCreate").onclick=async()=>{try{const id=await profileId();let payload={};try{payload=JSON.parse($("taskPayload").value||"{}")}catch{throw Error("任务参数必须是合法 JSON")};const d=await call("/api/tasks","POST",{accountId:id,taskType:$("taskType").value,intervalSec:Number($("taskInterval").value),payload});message("taskResult","任务已创建："+d.id);await loadTasks()}catch(e){message("taskResult",e.message)}};
$("systemSave").onclick=async()=>{try{const b={};if($("cfToken").value.trim())b["cloudflare.api_token"]=$("cfToken").value.trim();if($("tgToken").value.trim())b["telegram.bot_token"]=$("tgToken").value.trim();if($("tgChat").value.trim())b["telegram.chat_id"]=$("tgChat").value.trim();await call("/api/system/secrets","PUT",b);$("cfToken").value=$("tgToken").value="";message("systemResult","集成密钥已加密保存。")}catch(e){message("systemResult",e.message)}};
$("notifyTest").onclick=async()=>{try{await call("/api/notifications/test","POST",{});message("systemResult","Telegram 通知发送成功。")}catch(e){message("systemResult",e.message)}};
$("totpGenerate").onclick=async()=>{try{const d=await call("/api/system/totp/generate","POST",{});message("totpResult","密钥："+d.secret+"\n\n手动添加地址："+d.otpauthUrl+"\n\n请先添加到验证器，再输入验证码启用。")}catch(e){message("totpResult",e.message)}};
$("totpEnable").onclick=async()=>{try{await call("/api/system/totp/enable","POST",{code:$("totpSetupCode").value});message("totpResult","TOTP 双重验证已启用。下次登录需填写验证码。")}catch(e){message("totpResult",e.message)}};
$("totpDisable").onclick=async()=>{try{await call("/api/system/totp/disable","POST",{code:$("totpSetupCode").value});message("totpResult","TOTP 双重验证已关闭。")}catch(e){message("totpResult",e.message)}};
$("dnsRecords").onclick=async()=>{try{const d=await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records");message("systemResult",JSON.stringify(d.items||[],null,2))}catch(e){message("systemResult",e.message)}};
$("dnsCreate").onclick=async()=>{try{const b={type:$("dnsRecordType").value,name:$("dnsRecordName").value,content:$("dnsRecordContent").value,ttl:1,proxied:$("dnsProxied").value==="true"};const d=await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records","POST",b);message("systemResult","DNS 记录已创建："+JSON.stringify(d.item))}catch(e){message("systemResult",e.message)}};
$("dnsUpdate").onclick=async()=>{try{const b={type:$("dnsRecordType").value,name:$("dnsRecordName").value,content:$("dnsRecordContent").value,ttl:1,proxied:$("dnsProxied").value==="true"};const d=await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records/"+encodeURIComponent($("dnsRecordId").value),"PUT",b);message("systemResult","DNS 记录已更新："+JSON.stringify(d.item))}catch(e){message("systemResult",e.message)}};
$("dnsDelete").onclick=async()=>{try{if(!confirm("确定删除该 DNS 记录？"))return;await call("/api/dns/zones/"+encodeURIComponent($("dnsZoneId").value)+"/records/"+encodeURIComponent($("dnsRecordId").value),"DELETE");message("systemResult","DNS 记录已删除")}catch(e){message("systemResult",e.message)}};
$("dnsZones").onclick=async()=>{try{const d=await call("/api/dns/zones");message("systemResult",JSON.stringify(d.items||[],null,2))}catch(e){message("systemResult",e.message)}};
$("monitorCreate").onclick=async()=>{try{const id=await profileId();const d=await call("/api/monitoring/rules","POST",{accountId:id,ruleType:$("monitorType").value,threshold:Number($("monitorThreshold").value),action:$("monitorAction").value,enabled:true});message("monitorResult","监控规则已创建："+d.id)}catch(e){message("monitorResult",e.message)}};
$("monitorRefresh").onclick=async()=>{try{const d=await call("/api/monitoring/rules");message("monitorResult",JSON.stringify(d.items||[],null,2))}catch(e){message("monitorResult",e.message)}};
$("domainAdd").onclick=async()=>{try{const d=await call("/api/domains","POST",{domain:$("domainName").value});message("domainResult","已添加域名监控："+JSON.stringify(d))}catch(e){message("domainResult",e.message)}};
$("domainRefresh").onclick=async()=>{try{const d=await call("/api/domains");message("domainResult",JSON.stringify(d.items||[],null,2))}catch(e){message("domainResult",e.message)}};
$("trafficQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/traffic","POST",{start:new Date(Date.now()-7*86400000).toISOString(),end:new Date().toISOString()});message("analyticsResult",JSON.stringify(d,null,2))}catch(e){message("analyticsResult",e.message)}};
$("costQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/accounts/"+id+"/cost","POST",{startDate:$("costStart").value,endDate:$("costEnd").value,granularity:"DAILY"});message("analyticsResult",JSON.stringify(d,null,2))}catch(e){message("analyticsResult",e.message)}};
$("objectNamespaceQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/object-storage/namespace?accountId="+id);$("objectNamespace").value=d.namespace||"";message("analyticsResult",JSON.stringify(d,null,2))}catch(e){message("analyticsResult",e.message)}};
$("objectBucketsQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/object-storage/buckets?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value));message("analyticsResult",JSON.stringify(d.items||[],null,2))}catch(e){message("analyticsResult",e.message)}};
$("objectUpload").onclick=async()=>{try{const id=await profileId(),file=$("objectFile").files[0];if(!file)throw Error("请选择文件");if(file.size>4*1024*1024)throw Error("单文件最大 4 MB");const name=$("objectName").value.trim()||file.name;const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(",")[1]||"");r.onerror=reject;r.readAsDataURL(file)});await call("/api/object-storage/object","PUT",{accountId:id,namespace:$("objectNamespace").value,bucket:$("objectBucket").value,objectName:name,dataBase64:data,contentType:file.type||"application/octet-stream"});message("analyticsResult","上传成功："+name)}catch(e){message("analyticsResult",e.message)}};
$("objectDownload").onclick=async()=>{try{const id=await profileId(),q="/api/object-storage/object?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value)+"&bucket="+encodeURIComponent($("objectBucket").value)+"&objectName="+encodeURIComponent($("objectName").value);const d=await call(q);const bytes=Uint8Array.from(atob(d.dataBase64),c=>c.charCodeAt(0));const blob=new Blob([bytes],{type:d.contentType});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=$("objectName").value.split("/").pop()||"object";a.click();URL.revokeObjectURL(a.href);message("analyticsResult","下载成功")}catch(e){message("analyticsResult",e.message)}};
$("objectDelete").onclick=async()=>{try{const id=await profileId();if(!confirm("确定永久删除此对象？"))return;const q="/api/object-storage/object?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value)+"&bucket="+encodeURIComponent($("objectBucket").value)+"&objectName="+encodeURIComponent($("objectName").value);await call(q,"DELETE");message("analyticsResult","对象已删除")}catch(e){message("analyticsResult",e.message)}};
$("objectItemsQuery").onclick=async()=>{try{const id=await profileId();const d=await call("/api/object-storage/objects?accountId="+id+"&namespace="+encodeURIComponent($("objectNamespace").value)+"&bucket="+encodeURIComponent($("objectBucket").value));message("analyticsResult",JSON.stringify(d.items||[],null,2))}catch(e){message("analyticsResult",e.message)}};
$("backupExport").onclick=async()=>{try{const d=await call("/api/backup/export");const blob=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ounerk-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(a.href);message("backupMsg","加密备份已导出。")}catch(e){message("backupMsg",e.message)}};
$("backupImport").onclick=async()=>{try{const d=JSON.parse($("backupText").value);const r=await call("/api/backup/import","POST",d);message("backupMsg","恢复成功："+JSON.stringify(r));await loadProfiles()}catch(e){message("backupMsg",e.message)}};
loadProfiles();

init();
</script></html>`;
function page(){return new Response(html,{headers:{"content-type":"text/html;charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"}});}
async function handler(req:Request,e:Env):Promise<Response>{
 const u=new URL(req.url);
 if(req.method==="GET"&&u.pathname==="/")return page();
 if(req.method==="GET"&&u.pathname==="/api/health")return json({ok:true,name:"Ounerk OCI 管理面板",d1:!!e.DB,panelPasswordConfigured:!!e.PANEL_PASSWORD,sessionSecretReady:!!e.SESSION_SECRET&&e.SESSION_SECRET.length>=32,encryptionSecretReady:!!e.KEY_ENCRYPTION_SECRET&&e.KEY_ENCRYPTION_SECRET.length>=32,secretsDistinct:!!e.SESSION_SECRET&&!!e.KEY_ENCRYPTION_SECRET&&e.SESSION_SECRET!==e.KEY_ENCRYPTION_SECRET});
 if(!e.DB||!e.PANEL_PASSWORD||!e.SESSION_SECRET||e.SESSION_SECRET.length<32||!e.KEY_ENCRYPTION_SECRET||e.KEY_ENCRYPTION_SECRET.length<32||e.SESSION_SECRET===e.KEY_ENCRYPTION_SECRET)return json({error:"Worker Secrets 配置无效。请在 Cloudflare 的 Secrets（不是普通 Variables）中分别设置 PANEL_PASSWORD、SESSION_SECRET、KEY_ENCRYPTION_SECRET；SESSION_SECRET 和 KEY_ENCRYPTION_SECRET 必须各自为不同的 32 位以上随机值。"},503);
 if(req.method==="POST"&&u.pathname==="/api/auth/login"){
  const ip=await hash(e.SESSION_SECRET+":"+(req.headers.get("CF-Connecting-IP")||"unknown")),now=Math.floor(Date.now()/1000);
  const row=await e.DB.prepare("SELECT window_started_at,attempts,blocked_until FROM login_limits WHERE ip_hash=?").bind(ip).first<{window_started_at:number;attempts:number;blocked_until:number}>();
  if(row && row.blocked_until>now)return json({error:"尝试次数过多，请稍后再试。"},429);
  if(!row||now-row.window_started_at>900)await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,0,0) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at=excluded.window_started_at,attempts=0,blocked_until=0").bind(ip,now).run();
  let b:{password?:string;code?:string};try{b=await req.json() as {password?:string;code?:string}}catch{return json({error:"请求格式错误。"},400);}
  if(!equal(await hash(b.password||""),await hash(e.PANEL_PASSWORD))){await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip,now,now+900).run();return json({error:"密码错误。"},401);}
  if(await isTotpEnabled(e)&&!await verifyTotp(e,String(b.code||""))){await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip,now,now+900).run();return json({error:"需要正确的 TOTP 验证码。"},401);}
  await e.DB.prepare("DELETE FROM login_limits WHERE ip_hash=?").bind(ip).run();
  const t=token(),c=token(24);await e.DB.prepare("INSERT INTO sessions(token_hash,csrf_hash,created_at,expires_at) VALUES(?,?,?,?)").bind(await hash(t),await hash(c),now,now+ttl).run();
  const h=new Headers();h.append("Set-Cookie","__Host-ounerk_session="+t+"; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age="+ttl);h.append("Set-Cookie","ounerk_csrf="+c+"; Secure; SameSite=Strict; Path=/; Max-Age="+ttl);return json({ok:true},200,h);
 }
 const s=await getSession(req,e);
 if(req.method==="GET"&&u.pathname==="/api/auth/me"){if(!s)return json({authenticated:false},401);return json({authenticated:true});}
 if(req.method==="POST"&&u.pathname==="/api/auth/logout"){if(s&&!await csrf(req,s))return json({error:"CSRF 校验失败。"},403);if(s)await e.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(s.token_hash).run();const h=new Headers();h.append("Set-Cookie","__Host-ounerk_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0");h.append("Set-Cookie","ounerk_csrf=; Secure; SameSite=Strict; Path=/; Max-Age=0");return json({ok:true},200,h);}
 if(!s)return json({error:"请先登录。"},401);
 if(req.method!=="GET"&&!await csrf(req,s))return json({error:"CSRF 校验失败。"},403);
 const featureResponse=await handleOciFeatures(req,e);if(featureResponse)return featureResponse;
 if(req.method==="GET"&&u.pathname==="/api/config"){const c=await loadConfig(e);return json(c?{tenancyOCID:c.tenancyOCID,userOCID:c.userOCID,fingerprint:c.fingerprint,region:c.region,compartmentOCID:c.compartmentOCID,hasPrivateKey:true,configured:true}:{configured:false,hasPrivateKey:false});}
 if(req.method==="POST"&&u.pathname==="/api/config"){
  let b:Partial<OciConfig>;try{b=await req.json() as Partial<OciConfig>}catch{return json({error:"配置格式错误。"},400);}
  const old=await loadConfig(e),c={...b,privateKey:b.privateKey?.trim()||old?.privateKey||""} as OciConfig;
  if(!c.tenancyOCID||!c.userOCID||!c.fingerprint||!c.region||!/^[a-z0-9-]+$/.test(c.region)||!c.compartmentOCID||!c.privateKey.includes("-----BEGIN"))return json({error:"请完整填写 OCID、Fingerprint、Region、Compartment 和 PEM 私钥。"},400);
  try{await crypto.subtle.importKey("pkcs8",pem(c.privateKey) as unknown as BufferSource,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);}catch{return json({error:"私钥无法解析。请使用与 OCI Fingerprint 对应的未加密 PKCS#8 PEM 私钥。"},400);}
  await saveEncrypted(c,e);return json({ok:true});
 }
 if(req.method==="POST"&&u.pathname==="/api/oci/test"||req.method==="GET"&&u.pathname==="/api/instances"||req.method==="POST"&&u.pathname==="/api/instances/action"){
  try{
   const c=await loadConfig(e);if(!c)return json({error:"请先保存 OCI API 配置。"},400);
   if(req.method==="POST"&&u.pathname==="/api/instances/action"){
    let b:{instanceId?:string;action?:string};try{b=await req.json() as {instanceId?:string;action?:string}}catch{return json({error:"请求格式错误。"},400);}
    if(!b.instanceId||!["START","STOP","SOFTRESET"].includes(b.action||""))return json({error:"不支持的操作。"},400);
    const p="/20160918/instances/"+encodeURIComponent(b.instanceId)+"?action="+b.action;
    const x=await oci(c,"POST",p,"{}");if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,500)},502);return json({ok:true});
   }
   const p="/20160918/instances?compartmentId="+encodeURIComponent(c.compartmentOCID)+"&limit=100";
   const x=await oci(c,"GET",p);if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,500)},502);
   if(u.pathname==="/api/oci/test")return json({ok:true,message:"OCI API 签名认证成功。"});
   return json({items:JSON.parse(x.text)});
  }catch(err){return json({error:err instanceof Error?err.message:"OCI 请求失败。"},400);}
 }

 // OCI resource catalog (fixed allowlist; no arbitrary URL proxy).
 if(req.method==="GET"&&u.pathname==="/api/oci/catalog"){
  try{
   const c=await loadConfig(e);if(!c)return json({error:"请先保存 OCI API 配置。"},400);
   const type=u.searchParams.get("type")||"";
   const paths:Record<string,string>={images:"/20160918/images",shapes:"/20160918/shapes",availabilityDomains:"/20160918/availabilityDomains",vcns:"/20160918/vcns",subnets:"/20160918/subnets",bootVolumes:"/20160918/bootVolumes",volumes:"/20160918/volumes",vnicAttachments:"/20160918/vnicAttachments"};
   if(!Object.prototype.hasOwnProperty.call(paths,type))return json({error:"不支持的资源类型。"},400);
   const apiPath=paths[type];if(!apiPath)return json({error:"不支持的资源类型。"},400);
   const q=new URLSearchParams({compartmentId:c.compartmentOCID,limit:"100"});
   if(type==="images"){q.set("sortBy","TIMECREATED");q.set("sortOrder","DESC");}
   const x=await oci(c,"GET",apiPath+"?"+q.toString());
   if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,500)},502);
   return json({items:JSON.parse(x.text),type});
  }catch(err){return json({error:err instanceof Error?err.message:"OCI 查询失败。"},400);}
 }
 if(req.method==="GET"&&u.pathname==="/api/oci/resource"){
  try{
   const c=await loadConfig(e);if(!c)return json({error:"请先保存 OCI API 配置。"},400);
   const type=u.searchParams.get("type")||"",id=u.searchParams.get("id")||"";
   const roots:Record<string,string>={instance:"/20160918/instances/",vnic:"/20160918/vnics/",bootVolume:"/20160918/bootVolumes/",volume:"/20160918/volumes/"};
   const root=roots[type];if(!root||!/^ocid1\.[a-zA-Z0-9._-]+$/.test(id))return json({error:"资源类型或 OCID 无效。"},400);
   const x=await oci(c,"GET",root+encodeURIComponent(id));
   if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,500)},502);
   return json({item:JSON.parse(x.text)});
  }catch(err){return json({error:err instanceof Error?err.message:"OCI 查询失败。"},400);}
 }
 if(req.method==="POST"&&u.pathname==="/api/instances/create"){
  try{
   const c=await loadConfig(e);if(!c)return json({error:"请先保存 OCI API 配置。"},400);
   const b=await req.json() as {availabilityDomain?:string;shape?:string;imageId?:string;subnetId?:string;displayName?:string;ocpus?:number;memoryInGBs?:number;bootVolumeSizeInGBs?:number;sshPublicKey?:string;assignPublicIp?:boolean};
   if(!b.availabilityDomain||!b.shape||!b.imageId||!b.subnetId||!b.displayName?.trim())return json({error:"可用域、规格、镜像、子网和实例名称均为必填项。"},400);
   if(!/^ocid1\.image\./.test(b.imageId)||!/^ocid1\.subnet\./.test(b.subnetId))return json({error:"镜像或子网 OCID 格式无效。"},400);
   const ocpus=Number(b.ocpus||1),memory=Number(b.memoryInGBs||6),boot=Number(b.bootVolumeSizeInGBs||50);
   if(!Number.isFinite(ocpus)||ocpus<=0||ocpus>128||!Number.isFinite(memory)||memory<1||memory>2048||!Number.isInteger(boot)||boot<50||boot>32768)return json({error:"CPU、内存或启动卷容量超出允许范围。"},400);
   const metadata:Record<string,string>={};if(b.sshPublicKey?.trim())metadata.ssh_authorized_keys=b.sshPublicKey.trim();
   const body={availabilityDomain:b.availabilityDomain,compartmentId:c.compartmentOCID,displayName:b.displayName.trim().slice(0,100),shape:b.shape,shapeConfig:{ocpus,memoryInGBs:memory},sourceDetails:{sourceType:"image",imageId:b.imageId,bootVolumeSizeInGBs:boot},createVnicDetails:{subnetId:b.subnetId,assignPublicIp:b.assignPublicIp!==false},...(Object.keys(metadata).length?{metadata}:{})};
   const x=await oci(c,"POST","/20160918/instances",JSON.stringify(body));
   if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,700)},502);
   const item=JSON.parse(x.text);await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_CREATE",item.id,JSON.stringify({shape:b.shape,displayName:b.displayName}),Math.floor(Date.now()/1000)).run();
   return json({ok:true,item},202);
  }catch(err){return json({error:err instanceof Error?err.message:"创建实例请求失败。"},400);}
 }
 if(req.method==="POST"&&u.pathname==="/api/instances/terminate"){
  try{
   const c=await loadConfig(e);if(!c)return json({error:"请先保存 OCI API 配置。"},400);
   const b=await req.json() as {instanceId?:string;preserveBootVolume?:boolean};
   if(!b.instanceId||!/^ocid1\.instance\./.test(b.instanceId))return json({error:"实例 OCID 无效。"},400);
   const preserve=b.preserveBootVolume!==false;
   const x=await oci(c,"DELETE","/20160918/instances/"+encodeURIComponent(b.instanceId)+"?preserveBootVolume="+String(preserve));
   if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,600)},502);
   await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_TERMINATE",b.instanceId,JSON.stringify({preserveBootVolume:preserve}),Math.floor(Date.now()/1000)).run();
   return json({ok:true,message:preserve?"终止请求已提交，保留启动卷。":"终止请求已提交，同时删除启动卷。"},202);
  }catch(err){return json({error:err instanceof Error?err.message:"终止实例失败。"},400);}
 }
 if(req.method==="POST"&&u.pathname==="/api/instances/resize"){
  try{
   const c=await loadConfig(e);if(!c)return json({error:"请先保存 OCI API 配置。"},400);
   const b=await req.json() as {instanceId?:string;shape?:string;ocpus?:number;memoryInGBs?:number};
   if(!b.instanceId||!/^ocid1\.instance\./.test(b.instanceId)||!b.shape)return json({error:"实例 OCID 和目标 Shape 必填。"},400);
   const detail=await oci(c,"GET","/20160918/instances/"+encodeURIComponent(b.instanceId));
   if(!detail.r.ok)return json({error:"读取实例失败："+detail.r.status},502);
   const current=JSON.parse(detail.text),body:Record<string,unknown>={shape:b.shape};
   if(b.ocpus!==undefined||b.memoryInGBs!==undefined)body.shapeConfig={ocpus:Number(b.ocpus??current["shape-config"]?.ocpus),memoryInGBs:Number(b.memoryInGBs??current["shape-config"]?.memoryInGBs)};
   const x=await oci(c,"PUT","/20160918/instances/"+encodeURIComponent(b.instanceId),JSON.stringify(body));
   if(!x.r.ok)return json({error:"OCI "+x.r.status+": "+x.text.slice(0,600)},502);
   await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_RESIZE",b.instanceId,JSON.stringify(body),Math.floor(Date.now()/1000)).run();
   return json({ok:true,item:JSON.parse(x.text)},202);
  }catch(err){return json({error:err instanceof Error?err.message:"调整实例规格失败。"},400);}
 }
 if(req.method==="GET"&&u.pathname==="/api/audit"){
  const rows=await e.DB.prepare("SELECT action,resource_id,detail,created_at FROM audit_logs ORDER BY id DESC LIMIT 100").all();
  return json({items:rows.results||[]});
 }
 return json({error:"接口不存在。"},404);
}
export default {fetch(req:Request,env:Env){return handler(req,env).catch((err)=>{console.error("Ounerk request failure",err);return json({error:err instanceof Error?err.message:"服务器内部错误，请检查 Worker 日志。"},500);});},scheduled(_controller:ScheduledController,env:Env,ctx:ExecutionContext){ctx.waitUntil(scheduledOciTasks(env));}};
