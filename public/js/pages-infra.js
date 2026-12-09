import { api, h, mount, store, toast, fail, act, modal, confirmBox, formDialog, table, tabs, badge, stateBadge, fmtBytes, fmtTime, short, copyable, download, requireAccount, acc } from "./core.js";

const gb = (n) => (Number(n) / 1073741824).toFixed(2);

/* ============================================================== 网络 */
export async function network(box) {
  if (!requireAccount(box)) return;
  const load = async () => {
    const d = await api(acc() + "/network");
    const vcnName = Object.fromEntries(d.vcns.map((v) => [v.id, v.displayName]));
    mount(box, h("h1", null, "网络", h("button", { class: "btn pri", onclick: act(addVcn) }, "＋ VCN"), h("button", { class: "btn", onclick: act(addSubnet) }, "＋ 子网"),
      h("button", { class: "btn", onclick: act(async () => { const r = await api(acc() + "/ensure-network", "POST"); toast(r.created ? "已创建完整公网网络" : "已存在可用公网子网", "ok"); load(); }) }, "一键创建公网网络")),
      h("h2", null, "VCN"),
      table([{ title: "名称", key: "displayName" }, { title: "CIDR", render: (v) => (v.cidrBlocks || [v.cidrBlock]).join(", ") }, { title: "状态", render: (v) => stateBadge(v.lifecycleState) },
        { title: "", render: (v) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除 VCN「" + v.displayName + "」？需先删除其子网/网关。")) { await api(acc() + "/vcns/" + v.id + "?confirm=true", "DELETE"); toast("已提交", "ok"); load(); } }) }, "删除") }], d.vcns),
      h("h2", null, "子网"),
      table([{ title: "名称", key: "displayName" }, { title: "VCN", render: (s) => vcnName[s.vcnId] || short(s.vcnId) }, { title: "CIDR", key: "cidrBlock" }, { title: "公网", render: (s) => s.prohibitPublicIpOnVnic ? badge("私有") : badge("公共", "ok") },
        { title: "", render: (s) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除子网「" + s.displayName + "」？")) { await api(acc() + "/subnets/" + s.id + "?confirm=true", "DELETE"); toast("已提交", "ok"); load(); } }) }, "删除") }], d.subnets),
      h("h2", null, "安全列表"),
      table([{ title: "名称", key: "displayName" }, { title: "VCN", render: (s) => vcnName[s.vcnId] || short(s.vcnId) }, { title: "入站/出站规则", render: (s) => (s.ingressSecurityRules?.length ?? "?") + " / " + (s.egressSecurityRules?.length ?? "?") },
        { title: "", render: (s) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => rules(s.id) }, "规则"), h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("放行该安全列表的全部入站端口（0.0.0.0/0 与 ::/0，所有协议）？\n仅建议在已有主机防火墙时使用。", { label: "放行所有" })) { const r = await api(acc() + "/security-lists/" + s.id + "/open-all", "POST", { confirm: true }); toast(r.changed ? "已放行所有端口" : "已是全开状态", "ok"); load(); } }) }, "一键放行所有端口")) }], d.securityLists));
  };
  const addVcn = async () => { const v = await formDialog("创建 VCN", [{ name: "displayName", label: "名称", required: true, value: "ounerk-vcn" }, { name: "cidrBlock", label: "CIDR", value: "10.0.0.0/16", required: true }, { name: "dnsLabel", label: "DNS 标签（可空）" }]); if (v) { await api(acc() + "/vcns", "POST", v); toast("已创建", "ok"); load(); } };
  const addSubnet = async () => {
    const d = await api(acc() + "/network");
    const v = await formDialog("创建子网", [{ name: "vcnId", label: "VCN", type: "select", options: d.vcns.map((x) => [x.id, x.displayName]) }, { name: "displayName", label: "名称", required: true, value: "ounerk-subnet" }, { name: "cidrBlock", label: "CIDR", value: "10.0.0.0/24", required: true }, { name: "prohibit", label: "私有子网（禁止公网 IP）", type: "checkbox" }]);
    if (!v) return; await api(acc() + "/subnets", "POST", { vcnId: v.vcnId, displayName: v.displayName, cidrBlock: v.cidrBlock, prohibitPublicIpOnVnic: v.prohibit }); toast("已创建", "ok"); load();
  };
  const PROTO = { all: "全部", "6": "TCP", "17": "UDP", "1": "ICMP", "58": "ICMPv6" };
  const rules = async (id) => {
    const body = h("div"); const m = modal({ title: "安全列表规则", size: "wide", body });
    let sl;
    const save = async (patch) => { await api(acc() + "/security-lists/" + id, "PATCH", patch); toast("已保存", "ok"); await draw(); load(); };
    const portOf = (r) => { const o = r.tcpOptions || r.udpOptions; const p = o?.destinationPortRange; return p ? (p.min === p.max ? p.min : p.min + "-" + p.max) : "全部"; };
    const draw = async () => {
      sl = (await api(acc() + "/security-lists/" + id)).item;
      const tbl = (list, key, dir) => table([{ title: "协议", render: (r) => PROTO[r.protocol] || r.protocol }, { title: dir === "in" ? "来源" : "目标", render: (r) => r.source || r.destination }, { title: "端口", render: portOf }, { title: "无状态", render: (r) => r.isStateless ? "是" : "否" },
        { title: "", render: (r) => h("button", { class: "btn sm dan", onclick: act(async () => { await save({ [key]: list.filter((x) => x !== r) }); }) }, "删") }], list, { empty: "无规则" });
      mount(body, h("p", { class: "mono" }, sl.displayName), h("h2", null, "入站"), tbl(sl.ingressSecurityRules.map((r, i) => r), "ingressSecurityRules", "in"),
        h("div", { class: "row", style: "margin:10px 0" }, h("button", { class: "btn", onclick: act(async () => {
          const v = await formDialog("添加入站规则", [{ name: "protocol", label: "协议", type: "select", options: Object.entries(PROTO) }, { name: "source", label: "来源 CIDR", value: "0.0.0.0/0" }, { name: "min", label: "起始端口", type: "number" }, { name: "max", label: "结束端口（空=同起始）", type: "number" }, { name: "desc", label: "说明" }]);
          if (!v) return; const rule = { protocol: v.protocol, source: v.source, sourceType: "CIDR_BLOCK", isStateless: false, description: v.desc || undefined };
          if ((v.protocol === "6" || v.protocol === "17") && v.min !== "") { const opt = { destinationPortRange: { min: v.min, max: v.max === "" ? v.min : v.max } }; rule[v.protocol === "6" ? "tcpOptions" : "udpOptions"] = opt; }
          await save({ ingressSecurityRules: [...sl.ingressSecurityRules, rule] });
        }) }, "＋ 入站规则")),
        h("h2", null, "出站"), tbl(sl.egressSecurityRules, "egressSecurityRules", "out"));
    };
    draw().catch(fail);
  };
  await load();
}

/* ============================================================== 存储卷 */
export async function storage(box) {
  if (!requireAccount(box)) return;
  const load = async () => {
    const [d, ov] = await Promise.all([api(acc() + "/volumes"), api(acc() + "/overview").catch(() => ({ items: [] }))]);
    const inst = Object.fromEntries(ov.items.map((i) => [i.id, i]));
    const att = (id, key) => d.attachments.find((a) => a[key] === id && a.lifecycleState !== "DETACHED");
    const resize = async (r, boot) => {
      const v = await formDialog("调整" + (boot ? "启动卷" : "块存储卷"), [{ name: "sizeInGBs", label: "新容量 GB（只能增大；启动卷调整后需在系统内扩展分区）", type: "number", value: r.sizeInGBs }, { name: "vpusPerGB", label: "性能 VPU/GB（0 低成本 / 10 均衡 / 20 高性能）", type: "number", value: r.vpusPerGB }]);
      if (!v) return; await api(acc() + "/" + (boot ? "boot-volumes/" : "volumes/") + r.id, "PATCH", v); toast("已提交", "ok"); load();
    };
    const del = async (r, boot) => { if (await confirmBox("删除" + (boot ? "启动卷" : "块存储卷") + "「" + r.displayName + "」？数据不可恢复。")) { await api(acc() + "/" + (boot ? "boot-volumes/" : "volumes/") + r.id + "?confirm=true", "DELETE"); toast("已提交", "ok"); load(); } };
    mount(box, h("h1", null, "存储卷", h("button", { class: "btn", onclick: load }, "刷新")),
      h("h2", null, "启动卷"),
      table([{ title: "名称", key: "displayName" }, { title: "容量", render: (r) => r.sizeInGBs + " GB" }, { title: "VPU", key: "vpusPerGB" }, { title: "状态", render: (r) => stateBadge(r.lifecycleState) },
        { title: "挂载实例", render: (r) => { const a = att(r.id, "bootVolumeId"); return a ? (inst[a.instanceId]?.displayName || short(a.instanceId)) : h("span", { class: "muted" }, "未挂载"); } },
        { title: "", render: (r) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: act(() => resize(r, true)) }, "调整"), h("button", { class: "btn sm dan", onclick: act(() => del(r, true)) }, "删除")) }], d.bootVolumes),
      h("h2", null, "块存储卷"),
      table([{ title: "名称", key: "displayName" }, { title: "容量", render: (r) => r.sizeInGBs + " GB" }, { title: "VPU", key: "vpusPerGB" }, { title: "状态", render: (r) => stateBadge(r.lifecycleState) },
        { title: "挂载", render: (r) => { const a = att(r.id, "volumeId"); return a ? (inst[a.instanceId]?.displayName || short(a.instanceId)) : h("span", { class: "muted" }, "未挂载"); } },
        { title: "", render: (r) => { const a = att(r.id, "volumeId"); return h("div", { class: "row" },
          a ? h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("分离该卷？请先在系统内卸载。")) { await api(acc() + "/volume-attachments?attachmentId=" + encodeURIComponent(a.id), "DELETE"); toast("已提交", "ok"); load(); } }) }, "分离")
            : h("button", { class: "btn sm", onclick: act(async () => { const v = await formDialog("挂载到实例", [{ name: "instanceId", label: "实例", type: "select", options: ov.items.map((i) => [i.id, i.displayName]) }, { name: "type", label: "类型", type: "select", options: [["iscsi", "iSCSI"], ["paravirtualized", "半虚拟化"]] }]); if (v) { await api(acc() + "/volume-attachments", "POST", v); toast("已提交", "ok"); load(); } }) }, "挂载"),
          h("button", { class: "btn sm", onclick: act(() => resize(r, false)) }, "调整"), h("button", { class: "btn sm dan", onclick: act(() => del(r, false)) }, "删除")); } }], d.volumes, { empty: "没有块存储卷" }));
  };
  await load();
}

/* ============================================================== 预留 IP */
export async function reservedIps(box) {
  if (!requireAccount(box)) return;
  const load = async () => {
    const [d, ov] = await Promise.all([api(acc() + "/reserved-ips"), api(acc() + "/overview").catch(() => ({ items: [] }))]);
    const items = d.items.filter((i) => String(i.lifetime).toUpperCase() === "RESERVED");
    mount(box, h("h1", null, "预留 IP", h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("创建预留 IPv4", [{ name: "displayName", label: "名称", value: "ounerk-reserved" }]); if (v) { const r = await api(acc() + "/reserved-ips", "POST", v); toast("已创建 " + r.item.ipAddress, "ok"); load(); } }) }, "＋ 创建")),
      h("p", { class: "muted small" }, "预留 IP 在账号内独立存在，可绑定到实例的主 VNIC；配合「换 IP」可保留满意的 IP。未绑定的预留 IP 可能产生费用。"),
      table([{ title: "IP", render: (r) => copyable(r.ipAddress) }, { title: "名称", key: "displayName" }, { title: "状态", render: (r) => stateBadge(r.lifecycleState) }, { title: "绑定", render: (r) => r.privateIpId ? badge("已绑定", "ok") : badge("空闲", "warn") },
        { title: "", render: (r) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: act(async () => {
            const v = await formDialog("绑定到实例（会替换该实例当前公网 IP）", [{ name: "instanceId", label: "实例", type: "select", options: ov.items.map((i) => [i.id, i.displayName + (i.publicIp ? " · " + i.publicIp : "")]) }]); if (!v) return;
            const ips = await api(acc() + "/instances/" + v.instanceId + "/ips"); const p = ips.privateIps.find((x) => x.isPrimary) || ips.privateIps[0];
            await api(acc() + "/reserved-ips/" + r.id, "POST", { privateIpId: p.id }); toast("已绑定", "ok"); load();
          }) }, "绑定"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除预留 IP " + r.ipAddress + "？")) { await api(acc() + "/reserved-ips/" + r.id + "?confirm=true", "DELETE"); toast("已删除", "ok"); load(); } }) }, "删除")) }], items, { empty: "没有预留 IP" }));
  };
  await load();
}

/* ============================================================== 对象存储 */
export async function objects(box) {
  if (!requireAccount(box)) return;
  const aid = store.accountId;
  const { namespace } = await api("/api/object-storage/namespace?accountId=" + aid);
  let bucket = "";
  const q = (o) => "?" + new URLSearchParams({ accountId: aid, namespace, ...o });
  const loadBuckets = async () => {
    const d = await api("/api/object-storage/buckets" + q({}));
    mount(box, h("h1", null, h("span", { class: "object-storage-icon", "aria-hidden": "true" }, "📦"), "对象存储", h("span", { class: "badge" }, "namespace: " + namespace), h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("创建 Bucket", [{ name: "name", label: "名称", required: true }, { name: "publicAccessType", label: "公开访问", type: "select", options: [["NoPublicAccess", "不公开"], ["ObjectRead", "公开读取对象"]] }]); if (v) { await api("/api/object-storage/buckets", "POST", { accountId: aid, namespace, ...v }); toast("已创建", "ok"); loadBuckets(); } }) }, "＋ Bucket")),
      table([{ title: "名称", render: (b) => h("a", { href: "#", onclick: (e) => { e.preventDefault(); bucket = b.name; loadObjects(); } }, b.name) }, { title: "创建时间", render: (b) => fmtTime(b.timeCreated) },
        { title: "", render: (b) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除 Bucket「" + b.name + "」？必须为空。")) { await api("/api/object-storage/buckets" + q({ bucket: b.name, confirm: "true" }), "DELETE"); loadBuckets(); } }) }, "删除") }], d.items, { empty: "没有 Bucket" }));
  };
  const loadObjects = async () => {
    const d = await api("/api/object-storage/objects" + q({ bucket }));
    mount(box, h("h1", null, h("a", { href: "#", onclick: (e) => { e.preventDefault(); loadBuckets(); } }, "Buckets"), " / " + bucket,
      h("button", { class: "btn pri", onclick: () => { const i = h("input", { type: "file" }); i.onchange = act(async () => { const f = i.files[0]; if (f.size > 4 * 1024 * 1024) throw new Error("单文件上限 4 MB"); const buf = new Uint8Array(await f.arrayBuffer()); let s = ""; buf.forEach((b) => (s += String.fromCharCode(b))); await api("/api/object-storage/object", "PUT", { accountId: aid, namespace, bucket, objectName: f.name, dataBase64: btoa(s), contentType: f.type || "application/octet-stream" }); toast("已上传", "ok"); loadObjects(); }); i.click(); } }, "上传（≤4MB）")),
      table([{ title: "对象", key: "name" }, { title: "大小", render: (o) => fmtBytes(o.size) }, { title: "修改时间", render: (o) => fmtTime(o.timeModified) },
        { title: "", render: (o) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: act(async () => { const r = await api("/api/object-storage/object" + q({ bucket, objectName: o.name })); const bin = atob(r.dataBase64); const u8 = Uint8Array.from(bin, (c) => c.charCodeAt(0)); download(o.name.split("/").pop(), u8, r.contentType); }) }, "下载"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除对象 " + o.name + "？")) { await api("/api/object-storage/object" + q({ bucket, objectName: o.name }), "DELETE"); loadObjects(); } }) }, "删除")) }], d.items?.objects || d.items || [], { empty: "Bucket 为空" }));
  };
  await loadBuckets();
}

/* ============================================================== 流量 */
export async function traffic(box) {
  if (!requireAccount(box)) return;
  const end = new Date(), start = new Date(Date.now() - 30 * 86400000);
  const s = h("input", { type: "datetime-local", value: start.toISOString().slice(0, 16) }), e = h("input", { type: "datetime-local", value: end.toISOString().slice(0, 16) });
  const out = h("div");
  const run = act(async () => {
    mount(out, h("div", { class: "empty" }, h("span", { class: "spin" })));
    const [d, net, ov] = await Promise.all([api(acc() + "/traffic", "POST", { start: new Date(s.value + "Z").toISOString(), end: new Date(e.value + "Z").toISOString() }), api(acc() + "/network"), api(acc() + "/overview")]);
    const inst = Object.fromEntries(ov.items.map((i) => [i.id, i.displayName])); const v2i = Object.fromEntries(net.vnicAttachments.map((a) => [a.vnicId, a.instanceId]));
    mount(out, h("div", { class: "grid" }, h("div", { class: "card" }, h("div", { class: "stat" }, gb(d.totalBytes) + " GB"), h("div", { class: "muted" }, "区间内总流量（入+出）")),
      h("div", { class: "card" }, h("div", { class: "stat" }, gb(d.items.reduce((a, x) => a + x.outboundBytes, 0)) + " GB"), h("div", { class: "muted" }, "出站（Free Tier 每月 10 TB 出站额度）"))),
      table([{ title: "实例", render: (r) => inst[v2i[r.vnicId]] || short(r.vnicId) }, { title: "入站", render: (r) => gb(r.inboundBytes) + " GB" }, { title: "出站", render: (r) => gb(r.outboundBytes) + " GB" }, { title: "合计", render: (r) => gb(r.totalBytes) + " GB" }], d.items.sort((a, b) => b.totalBytes - a.totalBytes)));
  });
  mount(box, h("h1", null, "流量统计"), h("div", { class: "card row" }, h("label", { class: "f", style: "margin:0" }, h("span", null, "开始（UTC）"), s), h("label", { class: "f", style: "margin:0" }, h("span", null, "结束（UTC）"), e), h("button", { class: "btn pri", onclick: run }, "查询")), out);
  run({ currentTarget: null });
}

/* ============================================================== 费用 */
export async function cost(box) {
  if (!requireAccount(box)) return;
  const iso = (d) => d.toISOString().slice(0, 10);
  const s = h("input", { type: "date", value: iso(new Date(Date.now() - 30 * 86400000)) }), e = h("input", { type: "date", value: iso(new Date()) });
  const out = h("div");
  const run = act(async () => {
    mount(out, h("div", { class: "empty" }, h("span", { class: "spin" })));
    const d = (await api(acc() + "/cost", "POST", { startDate: s.value, endDate: e.value, granularity: "DAILY" })).result;
    const items = d.items || []; const cur = items.find((i) => i.currency)?.currency || "";
    const by = {}; for (const i of items) { const k = (i.service || "-") + " / " + (i.skuName || "-"); by[k] = (by[k] || 0) + Number(i.computedAmount || 0); }
    const rows = Object.entries(by).map(([k, v]) => ({ k, v })).sort((a, b) => b.v - a.v); const total = rows.reduce((a, r) => a + r.v, 0);
    mount(out, h("div", { class: "card" }, h("div", { class: "stat" }, total.toFixed(4) + " " + cur), h("div", { class: "muted" }, "区间总费用（Free Tier 范围内通常为 0）")),
      table([{ title: "服务 / SKU", key: "k" }, { title: "金额", render: (r) => r.v.toFixed(4) + " " + cur }], rows, { empty: "该区间没有计费记录" }));
  });
  mount(box, h("h1", null, "费用分析"), h("div", { class: "card row" }, s, e, h("button", { class: "btn pri", onclick: run }, "查询")), out);
  run({ currentTarget: null });
}

/* ============================================================== 配额 */
export async function quotas(box) {
  if (!requireAccount(box)) return;
  mount(box, h("div", { class: "empty" }, h("span", { class: "spin" })));
  const d = await api(acc() + "/quotas");
  const q = h("input", { placeholder: "搜索服务 / 名称（如 standard-a1-core）" }); const out = h("div");
  const draw = () => { const k = q.value.trim().toLowerCase(); const rows = d.items.filter((r) => !k || (r.service + r.name + r.description).toLowerCase().includes(k)); mount(out, table([{ title: "服务", key: "service" }, { title: "限额名", render: (r) => h("span", { class: "mono" }, r.name) }, { title: "说明", key: "description" }, { title: "可用域", render: (r) => (r.availabilityDomain || "-").split(":").pop() }, { title: "值", key: "value" }], rows.slice(0, 300))); };
  q.oninput = draw; mount(box, h("h1", null, "配额 / 服务限额"), h("div", { class: "card" }, q), out); draw();
}

/* ============================================================== 租户 / IAM */
export async function tenant(box) {
  if (!requireAccount(box)) return;
  const load = async () => {
    const d = await api(acc() + "/tenant");
    mount(box, h("h1", null, "租户 / IAM", h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("创建 IAM 用户", [{ name: "name", label: "用户名", required: true }, { name: "email", label: "邮箱", required: true }, { name: "description", label: "描述" }]); if (v) { await api(acc() + "/iam/users", "POST", v); toast("已创建", "ok"); load(); } }) }, "＋ 用户")),
      h("div", { class: "card" }, h("b", null, d.tenancy?.name || "Tenancy"), h("div", { class: "mono" }, d.tenancy?.id), h("div", { class: "small muted" }, "主区域：" + (d.tenancy?.homeRegionKey || "-"))),
      h("h2", null, "已订阅区域"), table([{ title: "Region", key: "regionName" }, { title: "Key", key: "regionKey" }, { title: "状态", render: (r) => stateBadge(r.status) }, { title: "主区域", render: (r) => r.isHomeRegion ? badge("Home", "info") : "" }], d.regions),
      h("h2", null, "用户"),
      table([{ title: "名称", render: (u) => h("div", null, h("b", null, u.name), h("div", { class: "small muted" }, u.email || "")) }, { title: "状态", render: (u) => stateBadge(u.lifecycleState) }, { title: "MFA", render: (u) => u.isMfaActivated ? badge("已启用", "ok") : badge("未启用") },
        { title: "操作", render: (u) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("重置「" + u.name + "」的控制台密码？", { danger: false })) { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "reset-password", confirm: true }); modal({ title: "新密码（只显示一次）", body: h("div", null, h("p", { class: "mono" }, r.password), h("p", { class: "small muted" }, "OCI 会要求首次登录时修改。")) }); } }) }, "重置密码"),
          h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("清除该用户所有 MFA 设备？")) { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "clear-mfa", confirm: true }); toast("已清除 " + r.removed + " 个设备", "ok"); load(); } }) }, "清除 MFA"),
          h("button", { class: "btn sm", onclick: act(async () => { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "list-keys" }); modal({ title: "API Keys — " + u.name, size: "wide", body: table([{ title: "指纹", render: (k) => h("span", { class: "mono" }, k.fingerprint) }, { title: "状态", render: (k) => stateBadge(k.lifecycleState) }, { title: "", render: (k) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除该 API Key？若是面板当前使用的 Key，面板将失去访问权限。")) { await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "delete-key", fingerprint: k.fingerprint, confirm: true }); toast("已删除", "ok"); } }) }, "删除") }], r.items) }); }) }, "API Keys"),
          h("button", { class: "btn sm", onclick: act(async () => { await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "unblock" }); toast("已解除锁定", "ok"); }) }, "解锁"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除用户「" + u.name + "」？")) { await api(acc() + "/iam/users/" + u.id + "?confirm=true", "DELETE"); load(); } }) }, "删除")) }], d.users));
  };
  await load();
}
