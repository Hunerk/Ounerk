import { audit, fjson, hexid, identityWriteAccount, listAll, nowSec, readAccount, secretGet, signedRequest } from "./oci-features";
import type { AccountConfig, FeatureEnv } from "./oci-features";
import { generateEd25519Keypair, generateRsaKeypair } from "./keys";

export const APP_VERSION = "1.0.0";

const ocidOk = (s: string, kind: string) => new RegExp("^ocid1\\." + kind + "\\.[A-Za-z0-9._-]+$").test(s);
const enc = encodeURIComponent;

async function oci(c: AccountConfig, method: string, path: string, body?: unknown, service = "iaas") {
  const x = await signedRequest(c, method, path, body === undefined ? undefined : JSON.stringify(body), service);
  if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 600));
  return x.text ? JSON.parse(x.text) : null;
}

/* ------------------------------------------------------------ 实例总览（含 IP） */
async function overview(c: AccountConfig) {
  const comp = enc(c.compartmentOCID);
  const [instances, attachments] = await Promise.all([
    listAll(c, "/20160918/instances?compartmentId=" + comp + "&limit=100"),
    listAll(c, "/20160918/vnicAttachments?compartmentId=" + comp + "&limit=100")
  ]);
  const live = attachments.filter((a: any) => a.lifecycleState === "ATTACHED" && a.vnicId);
  const vnics = new Map<string, any>();
  await Promise.all(live.slice(0, 200).map(async (a: any) => {
    try { vnics.set(a.vnicId, await oci(c, "GET", "/20160918/vnics/" + enc(a.vnicId))); } catch { /* 单个 VNIC 失败不影响列表 */ }
  }));
  return instances.filter((i: any) => i.lifecycleState !== "TERMINATED").map((i: any) => {
    const mine = live.filter((a: any) => a.instanceId === i.id);
    const list = mine.map((a: any) => vnics.get(a.vnicId)).filter(Boolean);
    const primary = list.find((v: any) => v.isPrimary) || list[0];
    return {
      id: i.id, displayName: i.displayName, lifecycleState: i.lifecycleState, shape: i.shape,
      shapeConfig: i.shapeConfig, availabilityDomain: i.availabilityDomain, region: i.region,
      timeCreated: i.timeCreated, imageId: i.imageId,
      faultDomain: i.faultDomain || null, freeformTags: i.freeformTags || {}, definedTags: i.definedTags || {},
      publicIp: primary?.publicIp || null, privateIp: primary?.privateIp || null,
      ipv6: primary?.ipv6Addresses || [], vnicCount: mine.length, subnetId: primary?.subnetId || null
    };
  });
}

/* ------------------------------------------------------------ 自动建网络（VCN + IGW + 路由 + 安全列表 + 子网） */
async function ensureNetwork(env: FeatureEnv, c: AccountConfig) {
  const comp = c.compartmentOCID;
  const subnets = await listAll(c, "/20160918/subnets?compartmentId=" + enc(comp));
  const existing = subnets.find((s: any) => !s.prohibitPublicIpOnVnic && s.lifecycleState === "AVAILABLE");
  if (existing) return { created: false, subnet: existing };
  const vcn = await oci(c, "POST", "/20160918/vcns", { compartmentId: comp, displayName: "ounerk-vcn", cidrBlocks: ["10.0.0.0/16"], dnsLabel: "ounerk" + hexid(2) });
  const igw = await oci(c, "POST", "/20160918/internetGateways", { compartmentId: comp, vcnId: vcn.id, isEnabled: true, displayName: "ounerk-igw" });
  await oci(c, "PUT", "/20160918/routeTables/" + enc(vcn.defaultRouteTableId), { routeRules: [{ destination: "0.0.0.0/0", destinationType: "CIDR_BLOCK", networkEntityId: igw.id }] });
  await oci(c, "PUT", "/20160918/securityLists/" + enc(vcn.defaultSecurityListId), {
    ingressSecurityRules: [{ protocol: "all", source: "0.0.0.0/0", isStateless: false, description: "Ounerk allow all" }],
    egressSecurityRules: [{ protocol: "all", destination: "0.0.0.0/0", isStateless: false }]
  });
  const subnet = await oci(c, "POST", "/20160918/subnets", {
    compartmentId: comp, vcnId: vcn.id, displayName: "ounerk-subnet", cidrBlock: "10.0.0.0/24",
    routeTableId: vcn.defaultRouteTableId, securityListIds: [vcn.defaultSecurityListId], dhcpOptionsId: vcn.defaultDhcpOptionsId,
    prohibitPublicIpOnVnic: false
  });
  await audit(env, "NETWORK_BOOTSTRAP", vcn.id, { subnet: subnet.id });
  return { created: true, vcn, subnet };
}

/* ------------------------------------------------------------ 安全列表一键放行 */
async function openAllPorts(env: FeatureEnv, c: AccountConfig, sid: string) {
  const old = await oci(c, "GET", "/20160918/securityLists/" + enc(sid));
  const has = (src: string) => (old.ingressSecurityRules || []).some((r: any) => r.protocol === "all" && r.source === src && !r.tcpOptions && !r.udpOptions);
  const base = (old.ingressSecurityRules || []).slice();
  const add = ["0.0.0.0/0", "::/0"].filter((s) => !has(s));
  if (!add.length) return { changed: false, item: old };
  const mk = (src: string) => ({ protocol: "all", source: src, sourceType: "CIDR_BLOCK", isStateless: false, description: "Ounerk open all" });
  const put = (rules: any[]) => oci(c, "PUT", "/20160918/securityLists/" + enc(sid), { displayName: old.displayName, ingressSecurityRules: rules, egressSecurityRules: old.egressSecurityRules });
  let item;
  try { item = await put([...base, ...add.map(mk)]); }
  catch (e) {
    // VCN 未启用 IPv6 时 ::/0 会被拒绝，退回仅放行 IPv4
    const v4 = add.filter((s) => !s.includes(":"));
    if (!v4.length) throw e;
    item = await put([...base, ...v4.map(mk)]);
  }
  await audit(env, "SECURITY_LIST_OPEN_ALL", sid, { added: add });
  return { changed: true, item };
}

/* ------------------------------------------------------------ SSH 密钥对生成（仅返回给当前登录用户，不落库） */
function randomPassword(len = 16) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%^*_+=";
  const out = new Uint8Array(len); crypto.getRandomValues(out);
  let s = ""; for (const n of out) s += chars[n % chars.length];
  return "A1" + s.slice(2); // 保证含大写字母和数字
}

/* ------------------------------------------------------------ 路由 */
export async function handleExtras(req: Request, env: FeatureEnv, u: URL): Promise<Response | null> {
  try {
    if (u.pathname === "/api/meta" && req.method === "GET") {
      return fjson({
        name: "Ounerk", version: APP_VERSION,
        features: ["accounts", "instances", "tasks", "network", "storage", "reserved-ip", "traffic", "cost", "limits", "iam", "object-storage", "dns", "monitoring", "ssh", "sftp", "vnc", "serial-console", "backup", "totp"],
        tunnels: !!(env as any).SSH_TUNNEL && !!(env as any).VNC_TUNNEL
      });
    }
    if (u.pathname === "/api/tools/ssh-keypair" && req.method === "POST") {
      const want = u.searchParams.get("type") === "rsa" ? "rsa" : "ed25519";
      try {
        if (want === "ed25519") { const k = await generateEd25519Keypair(); return fjson({ type: "ed25519", privateKey: k.privatePem, publicKey: k.publicOpenSsh }); }
      } catch { /* 运行时不支持 Ed25519 时退回 RSA */ }
      const k = await generateRsaKeypair();
      return fjson({ type: "rsa", privateKey: k.privatePem, publicKey: k.publicOpenSsh });
    }
    if (u.pathname === "/api/tools/random-password" && req.method === "GET") return fjson({ password: randomPassword(16) });

    if (u.pathname === "/api/logs/tail" && req.method === "GET") {
      const after = Math.max(0, Number(u.searchParams.get("after")) || 0);
      const taskId = u.searchParams.get("taskId");
      const where = (taskId ? " AND task_id=?" : "");
      const bind = taskId ? [taskId] : [];
      const r = after
        ? await env.DB.prepare("SELECT * FROM task_logs WHERE id>?" + where + " ORDER BY id ASC LIMIT 200").bind(after, ...bind).all()
        : await env.DB.prepare("SELECT * FROM (SELECT * FROM task_logs WHERE 1=1" + where + " ORDER BY id DESC LIMIT 100) ORDER BY id ASC").bind(...bind).all();
      return fjson({ items: r.results || [] });
    }

    const am = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/(.+)$/);
    if (!am) return null;
    const id = am[1]!, sub = am[2]!;
    const needsAccount = ["overview", "images", "ensure-network", "clone", "boot-volume-quota"].includes(sub) || /^security-lists\/[^/]+\/open-all$/.test(sub) || /^iam\/users\/[^/]+\/action$/.test(sub) || sub === "availability-domains";
    if (!needsAccount) return null;

    if (sub === "clone" && req.method === "POST") {
      const b = await req.json() as any;
      const region = String(b.region || "").trim();
      if (!/^[a-z0-9-]+$/.test(region)) return fjson({ error: "Region 无效" }, 400);
      const row = await env.DB.prepare("SELECT * FROM oci_accounts WHERE id=?").bind(id).first<any>();
      if (!row) return fjson({ error: "OCI 配置不存在" }, 404);
      const nid = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,plan_type,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(nid, String(b.name || row.name + "-" + region).slice(0, 80), row.tenancy_ocid, row.user_ocid, row.fingerprint, region, row.compartment_ocid, row.private_key_ciphertext, row.private_key_iv, row.plan_type, "unknown", now, now).run();
      await env.DB.prepare("INSERT INTO proxy_bindings(account_id,proxy_id) SELECT ?,proxy_id FROM proxy_bindings WHERE account_id=? ON CONFLICT(account_id) DO NOTHING").bind(nid, id).run().catch(() => {});
      await audit(env, "OCI_ACCOUNT_CLONE", nid, { from: id, region });
      return fjson({ ok: true, id: nid }, 201);
    }

    const c = await readAccount(env, id);
    if (!c) return fjson({ error: "OCI 配置不存在" }, 404);

    if (sub === "boot-volume-quota" && req.method === "GET") {
      const [bootVolumes, blockVolumes] = await Promise.all([
        listAll(c, "/20160918/bootVolumes?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100"),
        listAll(c, "/20160918/volumes?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100")
      ]);
      const activeBoot = bootVolumes.filter((v: any) => v.lifecycleState !== "TERMINATED");
      const activeBlock = blockVolumes.filter((v: any) => v.lifecycleState !== "TERMINATED");
      const usedStorageGb = [...activeBoot, ...activeBlock].reduce((sum: number, v: any) => sum + Math.max(0, Number(v.sizeInGBs) || 0), 0);
      return fjson({ source:"cloud", cloudChecked:true, usedStorageGb, freeTierReferenceGb:200, remainingFreeGb:Math.max(0,200-usedStorageGb), activeVolumeCount:activeBoot.length+activeBlock.length });
    }

    if (sub === "overview" && req.method === "GET") return fjson({ items: await overview(c) });
    if (sub === "availability-domains" && req.method === "GET") {
      return fjson({ items: await listAll(c, "/20160918/availabilityDomains?compartmentId=" + enc(c.tenancyOCID), "identity") });
    }
    if (sub === "images" && req.method === "GET") {
      const q = new URLSearchParams({ compartmentId: c.compartmentOCID, sortBy: "TIMECREATED", sortOrder: "DESC", lifecycleState: "AVAILABLE", limit: "60" });
      for (const k of ["operatingSystemVersion", "shape"]) { const v = u.searchParams.get(k); if (v) q.set(k, v); }
      const items = await listAll(c, "/20160918/images?" + q.toString());
      return fjson({ items: items.slice(0, 1000) });
    }
    if (sub === "ensure-network" && req.method === "POST") return fjson(await ensureNetwork(env, c), 201);

    const sec = sub.match(/^security-lists\/([^/]+)\/open-all$/);
    if (sec && req.method === "POST") {
      if (!ocidOk(sec[1]!, "securitylist")) return fjson({ error: "安全列表 OCID 无效" }, 400);
      const b = await req.json().catch(() => ({})) as any;
      if (b.confirm !== true) return fjson({ error: "放行所有端口会让该安全列表对公网完全开放，需要 confirm=true 二次确认" }, 400);
      return fjson(await openAllPorts(env, c, sec[1]!));
    }

    const iam = sub.match(/^iam\/users\/([^/]+)\/action$/);
    if (iam && req.method === "POST") {
      const uid = iam[1]!;
      if (!ocidOk(uid, "user")) return fjson({ error: "用户 OCID 无效" }, 400);
      const b = await req.json() as any;
      const hc = await identityWriteAccount(env, c);
      const base = "/20160918/users/" + enc(uid);
      switch (b.action) {
        case "reset-password": {
          if (b.confirm !== true) return fjson({ error: "重置密码需要二次确认" }, 400);
          let r: any;
          try { r = await oci(hc, "POST", base + "/uiPassword", undefined, "identity"); }
          catch (e) { throw new Error("重置密码失败（带 Identity Domain 的新租户可能不支持经典接口，请到 OCI 控制台重置）：" + (e instanceof Error ? e.message : String(e))); }
          await audit(env, "IAM_USER_RESET_PASSWORD", uid, {});
          return fjson({ ok: true, password: r?.password || null });
        }
        case "list-mfa": return fjson({ items: await listAll(c, base + "/mfaTotpDevices", "identity") });
        case "clear-mfa": {
          if (b.confirm !== true) return fjson({ error: "清除 MFA 需要二次确认" }, 400);
          const devs = await listAll(c, base + "/mfaTotpDevices", "identity");
          for (const d of devs) await oci(hc, "DELETE", base + "/mfaTotpDevices/" + enc(d.id), undefined, "identity");
          await audit(env, "IAM_USER_CLEAR_MFA", uid, { count: devs.length });
          return fjson({ ok: true, removed: devs.length });
        }
        case "list-keys": return fjson({ items: await listAll(c, base + "/apiKeys", "identity") });
        case "delete-key": {
          const fp = String(b.fingerprint || "");
          if (!/^[0-9a-f:]{47}$/i.test(fp)) return fjson({ error: "指纹格式无效" }, 400);
          if (b.confirm !== true) return fjson({ error: "删除 API Key 需要二次确认" }, 400);
          await oci(hc, "DELETE", base + "/apiKeys/" + enc(fp), undefined, "identity");
          await audit(env, "IAM_USER_DELETE_API_KEY", uid, { fingerprint: fp });
          return fjson({ ok: true });
        }
        case "unblock": {
          // UpdateUserState：PUT /20160918/users/{userId}/state，body {blocked:false}（仅支持 false）。
          // 旧代码路径多了尾斜杠 /state/，OCI 返回 404 NotAuthorizedOrNotFound。
          await oci(hc, "PUT", base + "/state", { blocked: false }, "identity");
          await audit(env, "IAM_USER_UNBLOCK", uid, {});
          return fjson({ ok: true });
        }
        case "clear-keys": {
          if (b.confirm !== true) return fjson({ error: "清除全部 API Key 需要二次确认" }, 400);
          const keys = await listAll(hc, base + "/apiKeys", "identity");
          let removed = 0;
          for (const k of keys) { await oci(hc, "DELETE", base + "/apiKeys/" + enc(k.fingerprint), undefined, "identity"); removed++; }
          await audit(env, "IAM_USER_CLEAR_API_KEYS", uid, { count: removed });
          return fjson({ ok: true, removed });
        }
        default: return fjson({ error: "不支持的用户操作" }, 400);
      }
    }
    return null;
  } catch (e) {
    return fjson({ error: e instanceof Error ? e.message : "请求失败" }, 502);
  }
}

export { secretGet };
