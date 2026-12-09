import { handleOciFeatures, scheduledOciTasks, isTotpEnabled, verifyTotp } from "./oci-features";
import { handleExtras } from "./extras";
import { handleSsh, SshTunnel } from "./ssh";
import { handleVnc, VncTunnel, cleanupVncSessions } from "./vnc";
import { ensureSchema } from "./schema";
export { SshTunnel, VncTunnel };
interface Env {
  DB: D1Database;
  PANEL_PASSWORD: string;
  SESSION_SECRET: string;
  KEY_ENCRYPTION_SECRET: string;
  ASSETS: Fetcher;
  SSH_TUNNEL: DurableObjectNamespace;
  VNC_TUNNEL: DurableObjectNamespace;
}
type OciConfig = { tenancyOCID:string; userOCID:string; fingerprint:string; region:string; compartmentOCID:string; privateKey:string };
const enc = new TextEncoder();
const ttl = 28800;
const json = (v:unknown,s=200,h:HeadersInit={}) => {
  const headers=new Headers({"content-type":"application/json; charset=utf-8","cache-control":"no-store"});
  // Headers 实例不能用对象展开合并（会丢失 Set-Cookie），必须逐项 append
  new Headers(h).forEach((val,key)=>{if(key.toLowerCase()!=="set-cookie")headers.set(key,val);});
  for(const c of (h instanceof Headers?h.getSetCookie():[]))headers.append("Set-Cookie",c);
  return new Response(JSON.stringify(v),{status:s,headers});
};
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
function pem(input:string):Uint8Array{
 const s=input.replace(/^\\uFEFF/,"").replace(/\\r/g,"").trim();
 if(/BEGIN ENCRYPTED PRIVATE KEY|Proc-Type:\\s*4,ENCRYPTED/i.test(s))throw new Error("检测到加密私钥。请在本地解密后导入未加密 PEM 私钥。");
 const m=s.match(/-----BEGIN ([A-Z0-9 ]*PRIVATE KEY)-----([\\s\\S]*?)-----END ([A-Z0-9 ]*PRIVATE KEY)-----/);
 if(!m)throw new Error("未找到有效 PEM 私钥块。支持 RSA PRIVATE KEY（PKCS#1）和 PRIVATE KEY（PKCS#8）。");
 if(m[1]!==m[3])throw new Error("PEM 起止标记不匹配。");
 const label=m[1],body=m[2].replace(/\\s/g,"");
 if(label!=="RSA PRIVATE KEY"&&label!=="PRIVATE KEY")throw new Error("不支持 "+label+" 格式；请使用 RSA PKCS#1 或 PKCS#8 PEM 私钥。");
 if(!body||!/^[A-Za-z0-9+/]+={0,2}$/.test(body)||body.length%4===1)throw new Error("PEM 内容不是有效的 Base64 编码。");
 let raw:Uint8Array;try{raw=unb64(body);}catch{throw new Error("PEM Base64 解码失败，请检查私钥文件是否完整。");}
 if(raw.length<64)throw new Error("私钥内容不完整或不是有效 RSA 私钥。");
 if(label==="RSA PRIVATE KEY"){
  const oid=Uint8Array.from([0x06,0x09,0x2a,0x86,0x48,0x86,0xf7,0x0d,0x01,0x01,0x01,0x05,0x00]);
  return der(0x30,join([Uint8Array.from([0x02,0x01,0x00]),der(0x30,oid),der(0x04,raw)]));
 }
 return raw;
}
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
async function handler(req:Request,e:Env):Promise<Response>{
 const u=new URL(req.url);
 if(!u.pathname.startsWith("/api/"))return e.ASSETS.fetch(req);
 if(req.method==="GET"&&u.pathname==="/api/health")return json({ok:true,name:"Ounerk OCI 管理面板",d1:!!e.DB,panelPasswordConfigured:!!e.PANEL_PASSWORD,sessionSecretReady:!!e.SESSION_SECRET&&e.SESSION_SECRET.length>=32,encryptionSecretReady:!!e.KEY_ENCRYPTION_SECRET&&e.KEY_ENCRYPTION_SECRET.length>=32,secretsDistinct:!!e.SESSION_SECRET&&!!e.KEY_ENCRYPTION_SECRET&&e.SESSION_SECRET!==e.KEY_ENCRYPTION_SECRET});
 if(!e.DB||!e.PANEL_PASSWORD||!e.SESSION_SECRET||e.SESSION_SECRET.length<32||!e.KEY_ENCRYPTION_SECRET||e.KEY_ENCRYPTION_SECRET.length<32||e.SESSION_SECRET===e.KEY_ENCRYPTION_SECRET)return json({error:"Worker Secrets 配置无效。请在 Cloudflare 的 Secrets（不是普通 Variables）中分别设置 PANEL_PASSWORD、SESSION_SECRET、KEY_ENCRYPTION_SECRET；SESSION_SECRET 和 KEY_ENCRYPTION_SECRET 必须各自为不同的 32 位以上随机值。"},503);
 await ensureSchema(e.DB);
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
 const extra=await handleExtras(req,e,u);if(extra)return extra;
 const sshR=await handleSsh(req,e,u);if(sshR)return sshR;
 const vncR=await handleVnc(req,e,u);if(vncR)return vncR;
 const featureResponse=await handleOciFeatures(req,e);if(featureResponse)return featureResponse;
 if(req.method==="GET"&&u.pathname==="/api/config"){const c=await loadConfig(e);return json(c?{tenancyOCID:c.tenancyOCID,userOCID:c.userOCID,fingerprint:c.fingerprint,region:c.region,compartmentOCID:c.compartmentOCID,hasPrivateKey:true,configured:true}:{configured:false,hasPrivateKey:false});}
 if(req.method==="POST"&&u.pathname==="/api/config"){
  let b:Partial<OciConfig>;try{b=await req.json() as Partial<OciConfig>}catch{return json({error:"配置格式错误。"},400);}
  const old=await loadConfig(e),c={...b,privateKey:b.privateKey?.trim()||old?.privateKey||""} as OciConfig;
  if(!c.tenancyOCID||!c.userOCID||!c.fingerprint||!c.region||!/^[a-z0-9-]+$/.test(c.region)||!c.compartmentOCID||!c.privateKey.includes("-----BEGIN"))return json({error:"请完整填写 OCID、Fingerprint、Region、Compartment 和 PEM 私钥。"},400);
  try{await crypto.subtle.importKey("pkcs8",pem(c.privateKey) as unknown as BufferSource,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);}catch(err){return json({error:err instanceof Error?err.message:"RSA 私钥解析失败。请检查 PEM 格式及密钥完整性。"},400);}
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
export default {fetch(req:Request,env:Env){return handler(req,env).catch((err)=>{console.error("Ounerk request failure",err);return json({error:err instanceof Error?err.message:"服务器内部错误，请检查 Worker 日志。"},500);});},scheduled(_controller:ScheduledController,env:Env,ctx:ExecutionContext){ctx.waitUntil((async()=>{await ensureSchema(env.DB);await scheduledOciTasks(env);await cleanupVncSessions(env).catch(()=>{});await new Promise(r=>setTimeout(r,30000));await scheduledOciTasks(env);})());}};
