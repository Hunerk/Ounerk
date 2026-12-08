import { handleOciFeatures, scheduledOciTasks } from "./oci-features";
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
const html = `<!doctype html><html lang='zh-CN'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Ounerk OCI 管理面板</title><style>body{margin:0;background:#101827;color:#e6edf7;font:14px system-ui}header{padding:18px 5%;background:#172438;font-size:20px;font-weight:bold}main{max-width:1050px;margin:28px auto;padding:0 16px}.card{background:#19283c;border:1px solid #30445d;border-radius:10px;padding:20px;margin:16px 0}h2{font-size:17px;margin:0 0 14px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}label{display:block;color:#afc0d5;margin:8px 0 5px}input,textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:6px;border:1px solid #405571;background:#0e1929;color:white}textarea{height:130px}button{padding:9px 14px;margin:10px 6px 0 0;border:0;border-radius:6px;background:#58a2ff;color:#081523;font-weight:bold;cursor:pointer}.muted{color:#9bacc1}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:10px;border-bottom:1px solid #30445d;word-break:break-all}.hide{display:none}.msg{margin-top:12px;color:#a9d5ff;white-space:pre-wrap}@media(max-width:650px){.grid{grid-template-columns:1fr}}</style><header>Ounerk <span style='color:#69aaff'>OCI 云管理</span></header><main><section id='login' class='card'><h2>面板登录</h2><label>面板密码</label><input id='pw' type='password'><button id='loginBtn'>登录</button><div id='lm' class='msg'></div></section><section id='app' class='hide'><div class='card'><button id='logout'>退出登录</button><h2>OCI 实例管理</h2><div class='muted'>使用 OCI 官方 API 签名，不使用 Oracle 控制台密码或网页登录。</div><button id='refresh'>刷新实例</button><div id='im' class='msg'></div><table><thead><tr><th>实例名称 / OCID</th><th>状态</th><th>规格</th><th>可用域</th><th>操作</th></tr></thead><tbody id='rows'></tbody></table></div><div class='card'><h2>OCI API 配置</h2><p class='muted'>私钥使用 AES-256-GCM 加密后保存在你自己的 D1 数据库。读取配置不会返回私钥。</p><div class='grid'><div><label>Tenancy OCID</label><input id='tenancyOCID'></div><div><label>User OCID</label><input id='userOCID'></div><div><label>Fingerprint</label><input id='fingerprint'></div><div><label>Region（例如 us-phoenix-1）</label><input id='region'></div><div style='grid-column:1/-1'><label>Compartment OCID</label><input id='compartmentOCID'></div><div style='grid-column:1/-1'><label>API 私钥 PEM（已保存可留空）</label><textarea id='privateKey' placeholder='-----BEGIN PRIVATE KEY-----'></textarea></div></div><button id='save'>加密保存</button><button id='test'>测试 OCI 连接</button><div id='cm' class='msg'></div></div><div class='card'><h2>OCI 资源管理</h2><p class='muted'>支持镜像、Shape、可用域、VCN、子网、启动卷和数据卷查询；实例创建、规格调整与终止均通过 OCI 官方 API 执行。</p><div class='grid'><div><label>资源目录</label><select id='catalogType'><option value='images'>镜像</option><option value='shapes'>实例规格 Shape</option><option value='availabilityDomains'>可用域</option><option value='vcns'>VCN</option><option value='subnets'>子网</option><option value='bootVolumes'>启动卷</option><option value='volumes'>数据卷</option><option value='vnicAttachments'>VNIC 挂载</option></select></div><div><label>&nbsp;</label><button id='catalogLoad'>查询资源</button></div></div><pre id='catalogResult' class='msg' style='max-height:260px;overflow:auto;white-space:pre-wrap'></pre><h2 style='margin-top:22px'>创建实例</h2><div class='grid'><div><label>实例名称</label><input id='newName' placeholder='Ounerk-Instance'></div><div><label>可用域（Availability Domain）</label><input id='newAd' placeholder='查询可用域后填写完整名称'></div><div><label>Shape</label><input id='newShape' placeholder='VM.Standard.A1.Flex'></div><div><label>镜像 OCID</label><input id='newImage' placeholder='ocid1.image...'></div><div><label>子网 OCID</label><input id='newSubnet' placeholder='ocid1.subnet...'></div><div><label>OCPU</label><input id='newOcpu' type='number' min='1' value='1'></div><div><label>内存 GB</label><input id='newMemory' type='number' min='1' value='6'></div><div><label>启动卷 GB（最小 50）</label><input id='newBoot' type='number' min='50' value='50'></div><div style='grid-column:1/-1'><label>SSH 公钥（建议填写；不接受 root 密码）</label><textarea id='newSsh' placeholder='ssh-ed25519 AAAA...'></textarea></div></div><button id='createInstance'>提交创建请求</button><div id='resourceMsg' class='msg'></div><h2 style='margin-top:22px'>审计记录（最近 100 条）</h2><button id='auditLoad'>刷新审计记录</button><pre id='auditResult' class='msg' style='max-height:200px;overflow:auto;white-space:pre-wrap'></pre></div><div class='card muted'>安全建议：为面板创建独立 OCI IAM 用户和 API Key，只授予必要权限；不要使用主账号管理员密钥。当前版本提供实例列表、启动、停止和软重启，不提供自动删除实例。</div></section></main><script>
let csrfToken="";
const $=id=>document.getElementById(id);
function message(id,s){$(id).textContent=s}
async function call(path,method="GET",data){const h={"content-type":"application/json"};if(csrfToken)h["X-CSRF-Token"]=csrfToken;const r=await fetch(path,{method,headers:h,credentials:"same-origin",body:data===undefined?undefined:JSON.stringify(data)});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||"请求失败 "+r.status);return d}
function readCsrf(){const x=document.cookie.split("; ").find(x=>x.startsWith("ounerk_csrf="));csrfToken=x?decodeURIComponent(x.slice(12)):""}
function show(on){$("login").classList.toggle("hide",on);$("app").classList.toggle("hide",!on)}
async function init(){try{await call("/api/auth/me");readCsrf();show(true);await loadConfig()}catch{show(false)}}
$("loginBtn").onclick=async()=>{try{await call("/api/auth/login","POST",{password:$("pw").value});readCsrf();show(true);$("pw").value="";await loadConfig()}catch(e){message("lm",e.message)}};
$("pw").onkeydown=e=>{if(e.key==="Enter")$("loginBtn").click()};
$("logout").onclick=async()=>{try{await call("/api/auth/logout","POST",{})}catch{}csrfToken="";show(false)};
async function loadConfig(){try{const c=await call("/api/config");["tenancyOCID","userOCID","fingerprint","region","compartmentOCID"].forEach(k=>$(k).value=c[k]||"");message("cm",c.hasPrivateKey?"私钥已加密保存（留空不更换）。":"尚未保存 OCI 配置。");if(c.configured)await loadInstances()}catch(e){message("cm",e.message)}}
$("save").onclick=async()=>{try{const c={};["tenancyOCID","userOCID","fingerprint","region","compartmentOCID","privateKey"].forEach(k=>c[k]=$(k).value.trim());await call("/api/config","POST",c);$("privateKey").value="";message("cm","OCI 配置已加密保存。");await loadInstances()}catch(e){message("cm",e.message)}};
$("test").onclick=async()=>{try{const r=await call("/api/oci/test","POST",{});message("cm",r.message)}catch(e){message("cm",e.message)}};
$("refresh").onclick=loadInstances;
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function loadInstances(){try{const d=await call("/api/instances");$("rows").innerHTML=(d.items||[]).map(x=>{const state=x["lifecycle-state"]||"UNKNOWN",acts=state==="RUNNING"?["STOP","SOFTRESET"]:state==="STOPPED"?["START"]:[];return "<tr><td>"+esc(x["display-name"])+"<br><small>"+esc(x.id)+"</small></td><td>"+esc(state)+"</td><td>"+esc(x.shape)+"</td><td>"+esc(x["availability-domain"])+"</td><td>"+acts.map(a=>"<button data-id='"+esc(x.id)+"' data-a='"+a+"'>"+({START:"启动",STOP:"停止",SOFTRESET:"重启"}[a])+"</button>").join("")+"<button data-id='"+esc(x.id)+"' data-a='RESIZE'>调整规格</button><button data-id='"+esc(x.id)+"' data-a='TERMINATE'>终止(保留启动卷)</button></td></tr>"}).join("")||"<tr><td colspan='5'>没有实例</td></tr>";$("rows").querySelectorAll("button").forEach(b=>b.onclick=()=>action(b.dataset.id,b.dataset.a));message("im","实例列表已刷新。")}catch(e){message("im",e.message)}}
async function action(id,a){try{if(a==="TERMINATE"){if(!confirm("确定终止该实例？将保留启动卷，但实例本身不可恢复。"))return;const d=await call("/api/instances/terminate","POST",{instanceId:id,preserveBootVolume:true});message("im",d.message||"终止请求已提交。");return}if(a==="RESIZE"){const shape=prompt("输入目标 Shape");if(!shape)return;const ocpus=Number(prompt("输入 OCPU 数量","1")),memoryInGBs=Number(prompt("输入内存 GB","6"));if(!confirm("确认调整实例规格？可能触发停机或产生费用。"))return;await call("/api/instances/resize","POST",{instanceId:id,shape,ocpus,memoryInGBs});message("im","规格调整请求已提交。");return}if(!confirm("确定执行"+({START:"启动",STOP:"停止",SOFTRESET:"重启"}[a])+"？"))return;await call("/api/instances/action","POST",{instanceId:id,action:a});message("im","操作已提交，稍后刷新状态。")}catch(e){message("im",e.message)}}
$("catalogLoad").onclick=async()=>{try{const t=$("catalogType").value,d=await call("/api/oci/catalog?type="+encodeURIComponent(t));$("catalogResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("catalogResult").textContent=e.message}};
$("createInstance").onclick=async()=>{if(!confirm("确认向 OCI 提交实例创建请求？创建后可能产生费用。"))return;try{const b={displayName:$("newName").value,availabilityDomain:$("newAd").value,shape:$("newShape").value,imageId:$("newImage").value,subnetId:$("newSubnet").value,ocpus:Number($("newOcpu").value),memoryInGBs:Number($("newMemory").value),bootVolumeSizeInGBs:Number($("newBoot").value),sshPublicKey:$("newSsh").value};const d=await call("/api/instances/create","POST",b);message("resourceMsg","创建请求已提交。实例 OCID："+(d.item?.id||"请刷新实例列表查看"));await loadInstances()}catch(e){message("resourceMsg",e.message)}};
$("auditLoad").onclick=async()=>{try{const d=await call("/api/audit");$("auditResult").textContent=JSON.stringify(d.items||[],null,2)}catch(e){$("auditResult").textContent=e.message}};
init();
</script></html>`;
function page(){return new Response(html,{headers:{"content-type":"text/html;charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"}});}
async function handler(req:Request,e:Env):Promise<Response>{
 const u=new URL(req.url);
 if(req.method==="GET"&&u.pathname==="/")return page();
 if(req.method==="GET"&&u.pathname==="/api/health")return json({ok:true,name:"Ounerk OCI 管理面板"});
 if(!e.DB||!e.PANEL_PASSWORD||!e.SESSION_SECRET||e.SESSION_SECRET.length<32||!e.KEY_ENCRYPTION_SECRET||e.KEY_ENCRYPTION_SECRET.length<32)return json({error:"请设置 PANEL_PASSWORD、SESSION_SECRET、KEY_ENCRYPTION_SECRET 三个 Worker Secrets（后两个至少 32 个字符）。"},503);
 if(req.method==="POST"&&u.pathname==="/api/auth/login"){
  const ip=await hash(e.SESSION_SECRET+":"+(req.headers.get("CF-Connecting-IP")||"unknown")),now=Math.floor(Date.now()/1000);
  const row=await e.DB.prepare("SELECT window_started_at,attempts,blocked_until FROM login_limits WHERE ip_hash=?").bind(ip).first<{window_started_at:number;attempts:number;blocked_until:number}>();
  if(row && row.blocked_until>now)return json({error:"尝试次数过多，请稍后再试。"},429);
  if(!row||now-row.window_started_at>900)await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,0,0) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at=excluded.window_started_at,attempts=0,blocked_until=0").bind(ip,now).run();
  let b:{password?:string};try{b=await req.json() as {password?:string}}catch{return json({error:"请求格式错误。"},400);}
  if(!equal(await hash(b.password||""),await hash(e.PANEL_PASSWORD))){await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip,now,now+900).run();return json({error:"密码错误。"},401);}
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
