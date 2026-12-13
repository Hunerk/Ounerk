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
  const CIDR_RE = /^\d{1,3}(\.\d{1,3}){3}\/\d{1,2}$/;
  const addVcn = async () => { await formDialog("创建 VCN", [{ name: "displayName", label: "名称", required: true, value: "ounerk-vcn" }, { name: "cidrBlock", label: "CIDR", value: "10.0.0.0/16", required: true, placeholder: "10.0.0.0/16", hint: "需与现有 VCN 不重叠", pattern: CIDR_RE, patternMsg: "CIDR 格式不正确，如 10.0.0.0/16" }, { name: "dnsLabel", label: "DNS 标签（可空）", placeholder: "可选", hint: "字母开头、仅字母数字、最多 15 位" }], { submit: "创建", onSubmit: async (v) => { await api(acc() + "/vcns", "POST", v); toast("已创建", "ok"); load(); } }); };
  const addSubnet = async () => {
    const d = await api(acc() + "/network");
    if (!d.vcns.length) return toast("没有 VCN，请先创建 VCN", "err");
    await formDialog("创建子网", [{ name: "vcnId", label: "VCN", type: "select", required: true, options: d.vcns.map((x) => [x.id, x.displayName]) }, { name: "displayName", label: "名称", required: true, value: "ounerk-subnet" }, { name: "cidrBlock", label: "CIDR", value: "10.0.0.0/24", required: true, placeholder: "10.0.0.0/24", hint: "需在所属 VCN 的 CIDR 范围内且不与已有子网重叠", pattern: CIDR_RE, patternMsg: "CIDR 格式不正确，如 10.0.0.0/24" }, { name: "prohibit", label: "私有子网（禁止公网 IP）", type: "checkbox", full: true }], { submit: "创建", onSubmit: async (v) => { await api(acc() + "/subnets", "POST", { vcnId: v.vcnId, displayName: v.displayName, cidrBlock: v.cidrBlock, prohibitPublicIpOnVnic: v.prohibit }); toast("已创建", "ok"); load(); } });
  };
  const PROTO = { all: "全部", "6": "TCP", "17": "UDP", "1": "ICMP", "58": "ICMPv6" };
  const rules = async (id) => {
    const body = h("div", null, h("div", { class: "empty" }, h("span", { class: "spin" }), " 加载中…")); const m = modal({ title: "安全列表规则", size: "wide", body });
    let sl;
    const save = async (patch) => { await api(acc() + "/security-lists/" + id, "PATCH", patch); toast("已保存", "ok"); await draw(); load(); };
    const portOf = (r) => { const o = r.tcpOptions || r.udpOptions; const p = o?.destinationPortRange; return p ? (p.min === p.max ? p.min : p.min + "-" + p.max) : "全部"; };
    const addRuleBtn = (dir) => h("button", { class: "btn", onclick: act(async () => {
      const v = await formDialog(dir === "in" ? "添加入站规则" : "添加出站规则", [
        { name: "protocol", label: "协议", type: "select", options: Object.entries(PROTO) },
        { name: "addr", label: dir === "in" ? "来源 CIDR" : "目标 CIDR", value: "0.0.0.0/0", required: true, placeholder: "0.0.0.0/0", pattern: CIDR_RE, patternMsg: "CIDR 格式不正确，如 0.0.0.0/0" },
        { name: "min", label: "起始端口（TCP/UDP 用，空=全部）", type: "number", min: 0, max: 65535 },
        { name: "max", label: "结束端口（空=同起始）", type: "number", min: 0, max: 65535 },
        { name: "desc", label: "说明", placeholder: "可选" }], { submit: "添加" });
      if (!v) return;
      if (v.min !== "" && v.max !== "" && v.max < v.min) return toast("结束端口不能小于起始端口", "err");
      const rule = dir === "in"
        ? { protocol: v.protocol, source: v.addr, sourceType: "CIDR_BLOCK", isStateless: false, description: v.desc || undefined }
        : { protocol: v.protocol, destination: v.addr, destinationType: "CIDR_BLOCK", isStateless: false, description: v.desc || undefined };
      if ((v.protocol === "6" || v.protocol === "17") && v.min !== "") { const opt = { destinationPortRange: { min: v.min, max: v.max === "" ? v.min : v.max } }; rule[v.protocol === "6" ? "tcpOptions" : "udpOptions"] = opt; }
      const key = dir === "in" ? "ingressSecurityRules" : "egressSecurityRules";
      if (sl[key].some((r) => JSON.stringify(r) === JSON.stringify(rule))) return toast("已存在相同规则", "err");
      await save({ [key]: [...sl[key], rule] });
    }) }, dir === "in" ? "＋ 入站规则" : "＋ 出站规则");
    const draw = async () => {
      sl = (await api(acc() + "/security-lists/" + id)).item;
      const tbl = (list, key, dir) => table([{ title: "协议", render: (r) => PROTO[r.protocol] || r.protocol }, { title: dir === "in" ? "来源" : "目标", render: (r) => r.source || r.destination }, { title: "端口", render: portOf }, { title: "说明", render: (r) => r.description || "-" },
        { title: "", render: (r) => h("button", { class: "btn sm dan", onclick: act(async () => {
          if (await confirmBox("删除该" + (dir === "in" ? "入站" : "出站") + "规则（" + (PROTO[r.protocol] || r.protocol) + " " + (r.source || r.destination) + ":" + portOf(r) + "）？", { label: "删除规则" }))
            await save({ [key]: list.filter((x) => x !== r) });
        }) }, "删除") }], list, { empty: "无规则" });
      mount(body, h("p", { class: "mono" }, sl.displayName), h("h2", null, "入站"), tbl(sl.ingressSecurityRules.map((r, i) => r), "ingressSecurityRules", "in"),
        h("div", { class: "row", style: "margin:10px 0" }, addRuleBtn("in")),
        h("h2", null, "出站"), tbl(sl.egressSecurityRules, "egressSecurityRules", "out"),
        h("div", { class: "row", style: "margin:10px 0" }, addRuleBtn("out")));
    };
    draw().catch((e) => { mount(body, h("div", { class: "empty" }, "加载失败：" + (e.message || e), h("div", null, h("button", { class: "btn", onclick: () => draw().catch(fail) }, "重试")))); });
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
      await formDialog("调整" + (boot ? "启动卷" : "块存储卷") + "「" + r.displayName + "」", [
        { name: "sizeInGBs", label: "新容量 GB", type: "number", value: r.sizeInGBs, min: r.sizeInGBs, hint: "只能增大（当前 " + r.sizeInGBs + " GB）；启动卷调整后需在系统内扩展分区" },
        { name: "vpusPerGB", label: "性能 VPU/GB", type: "number", value: r.vpusPerGB, min: 0, max: 120, hint: "0 极低成本 / 10 均衡 / 20 高性能 / 30–120 超高性能" }], { submit: "保存", onSubmit: async (v) => { await api(acc() + "/" + (boot ? "boot-volumes/" : "volumes/") + r.id, "PATCH", v); toast("已提交", "ok"); load(); } });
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
            : h("button", { class: "btn sm", onclick: act(async () => {
              if (!ov.items.length) return toast("没有可用实例", "err");
              await formDialog("挂载「" + r.displayName + "」到实例", [
                { name: "instanceId", label: "实例", type: "select", required: true, options: ov.items.map((i) => [i.id, i.displayName]) },
                { name: "type", label: "类型", type: "select", options: [["iscsi", "iSCSI"], ["paravirtualized", "半虚拟化"]], hint: "iSCSI 需在系统内配置挂载；半虚拟化免配置" }], { submit: "挂载", onSubmit: async (v) => { await api(acc() + "/volume-attachments", "POST", { ...v, volumeId: r.id }); toast("已提交挂载", "ok"); load(); } });
            }) }, "挂载"),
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
    mount(box, h("h1", null, "预留 IP", h("button", { class: "btn pri", onclick: act(async () => {
        const ranges = await api(acc() + "/reserved-ip-cidrs");
        if (!ranges.items?.length) return toast("当前区域没有可选的 OCI IPv4 网段", "err");
        await formDialog("创建预留 IPv4", [
          { name: "displayName", label: "名称", value: "ounerk-reserved", hint: "未绑定的预留 IP 可能产生费用" },
          { name: "targetCidr", label: "目标网段（" + ranges.region + "）", type: "select", required: true, options: ranges.items.map((x) => [x.cidr, x.cidr]) },
          { name: "maxAttempts", label: "最大自动尝试次数", type: "select", value: "20", options: [["5", "5 次"], ["10", "10 次"], ["20", "20 次"], ["30", "30 次"], ["50", "50 次"]] },
          { type: "note", label: "只列出 Oracle 官方标记为 OCI 的当前区域 IPv4 网段。分配不命中时会自动删除本次新建且未绑定的 IP，再重新申请；已有 IP 不受影响。" }
        ], { submit: "开始创建", onSubmit: async (v) => {
          const r = await api(acc() + "/reserved-ips", "POST", v);
          toast("已创建 " + r.item.ipAddress + "（命中 " + r.targetCidr + "，尝试 " + r.attempts + " 次）", "ok");
          load();
        } });
      }) }, "＋ 创建")),
      h("p", { class: "muted small" }, "预留 IP 在账号内独立存在，可绑定到实例的主 VNIC；配合「换 IP」可保留满意的 IP。未绑定的预留 IP 可能产生费用。"),
      table([{ title: "IP", render: (r) => copyable(r.ipAddress) }, { title: "名称", key: "displayName" }, { title: "状态", render: (r) => stateBadge(r.lifecycleState) }, { title: "绑定", render: (r) => r.privateIpId ? badge("已绑定", "ok") : badge("空闲", "warn") },
        { title: "", render: (r) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: act(async () => {
            if (!ov.items.length) return toast("没有可用实例", "err");
            const v = await formDialog("绑定预留 IP 到实例", [{ name: "instanceId", label: "实例", type: "select", required: true, options: ov.items.map((i) => [i.id, i.displayName + (i.publicIp ? " · 当前 " + i.publicIp : "")]) },
              { type: "note", label: "绑定会替换该实例当前的公网 IP，现有连接（SSH/网站）可能中断。" }], { submit: "绑定" }); if (!v) return;
            const inst = ov.items.find((i) => i.id === v.instanceId);
            if (!await confirmBox("将预留 IP " + r.ipAddress + " 绑定到「" + (inst?.displayName || v.instanceId) + "」？", { danger: false, label: "绑定", hint: inst?.publicIp ? "会替换其当前公网 IP " + inst.publicIp + "，连接可能中断。" : "" })) return;
            const ips = await api(acc() + "/instances/" + v.instanceId + "/ips"); const p = ips.privateIps.find((x) => x.isPrimary) || ips.privateIps[0];
            if (!p) return toast("该实例没有私网 IP，无法绑定", "err");
            await api(acc() + "/reserved-ips/" + r.id, "POST", { privateIpId: p.id }); toast("已绑定", "ok"); load();
          }) }, "绑定"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除预留 IP " + r.ipAddress + "？", { hint: r.privateIpId ? "该 IP 正绑定在实例上，删除后实例将失去公网 IP。" : "" })) { await api(acc() + "/reserved-ips/" + r.id + "?confirm=true", "DELETE"); toast("已删除", "ok"); load(); } }) }, "删除")) }], items, { empty: "没有预留 IP" }));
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
    mount(box, h("h1", null, h("span", { class: "object-storage-icon", "aria-hidden": "true" }, "📦"), "对象存储", h("span", { class: "badge" }, "namespace: " + namespace), h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("创建 Bucket", [{ name: "name", label: "名称", required: true, hint: "小写字母、数字、连字符；同一 namespace 内唯一" }, { name: "publicAccessType", label: "公开访问", type: "select", options: [["NoPublicAccess", "不公开"], ["ObjectRead", "公开读取对象"]], hint: "公开读取意味着任何人无需登录即可下载对象" }], { submit: "创建" }); if (v) { await api("/api/object-storage/buckets", "POST", { accountId: aid, namespace, ...v }); toast("已创建", "ok"); loadBuckets(); } }) }, "＋ Bucket")),
      table([{ title: "名称", render: (b) => h("a", { href: "#", onclick: (e) => { e.preventDefault(); bucket = b.name; loadObjects(); } }, b.name) }, { title: "创建时间", render: (b) => fmtTime(b.timeCreated) },
        { title: "", render: (b) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除 Bucket「" + b.name + "」？必须为空。")) { await api("/api/object-storage/buckets" + q({ bucket: b.name, confirm: "true" }), "DELETE"); toast("已删除", "ok"); loadBuckets(); } }) }, "删除") }], d.items, { empty: "没有 Bucket" }));
  };
  const loadObjects = async () => {
    const d = await api("/api/object-storage/objects" + q({ bucket }));
    mount(box, h("h1", null, h("a", { href: "#", onclick: (e) => { e.preventDefault(); loadBuckets(); } }, "Buckets"), " / " + bucket,
      h("button", { class: "btn pri", onclick: () => { const i = h("input", { type: "file" }); i.onchange = act(async () => { const f = i.files[0]; if (f.size > 4 * 1024 * 1024) throw new Error("单文件上限 4 MB"); const buf = new Uint8Array(await f.arrayBuffer()); let s = ""; buf.forEach((b) => (s += String.fromCharCode(b))); await api("/api/object-storage/object", "PUT", { accountId: aid, namespace, bucket, objectName: f.name, dataBase64: btoa(s), contentType: f.type || "application/octet-stream" }); toast("已上传", "ok"); loadObjects(); }); i.click(); } }, "上传（≤4MB）")),
      table([{ title: "对象", key: "name" }, { title: "大小", render: (o) => fmtBytes(o.size) }, { title: "修改时间", render: (o) => fmtTime(o.timeModified) },
        { title: "", render: (o) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: act(async () => { const r = await api("/api/object-storage/object" + q({ bucket, objectName: o.name })); const bin = atob(r.dataBase64); const u8 = Uint8Array.from(bin, (c) => c.charCodeAt(0)); download(o.name.split("/").pop(), u8, r.contentType); }) }, "下载"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除对象 " + o.name + "？")) { await api("/api/object-storage/object" + q({ bucket, objectName: o.name }), "DELETE"); toast("已删除", "ok"); loadObjects(); } }) }, "删除")) }], d.items?.objects || d.items || [], { empty: "Bucket 为空" }));
  };
  await loadBuckets();
}

/* ============================================================== 配额（参照 oci-start：服务筛选 + 总量/已用/可用 + 用量条 + 分页） */
const QUOTA_SERVICES = [
  ["计算与存储", [["compute", "计算（Compute）"], ["block-storage", "块存储"], ["object-storage", "对象存储"]]],
  ["数据库", [["mysql", "MySQL"], ["database", "数据库（DBCS）"], ["autonomous-database", "自治数据库"], ["nosql", "NoSQL"]]]
];
const QUOTA_TYPES = [
  [/-a[12]-/, "Ampere ARM"], [/-e5-/, "AMD E5"], [/-e4-/, "AMD E4"], [/-e3-/, "AMD E3"], [/-e2-|e2-1-micro/, "AMD E2"], [/gpu/, "GPU"], [/hpc/, "HPC"],
  [/optimized3/, "Intel 高频"], [/x9-/, "Intel X9"], [/-x8-/, "Intel X8"], [/-x7-/, "Intel X7"], [/standard3/, "Intel"], [/standard2/, "Intel（旧）"],
  [/dense-?io/, "Dense IO"], [/autonomous-|-adb-|^adb-/, "自治数据库"], [/mysql/, "MySQL"], [/nosql/, "NoSQL"], [/exadata/, "Exadata"], [/db-system|db-vcpu|db-node/, "DBCS"]
];
const quotaType = (name) => {
  const n = String(name || "").toLowerCase();
  const hit = QUOTA_TYPES.find(([re]) => re.test(n))?.[1] || "";
  const bm = n.startsWith("bm-") || n.includes("-bm-");
  return bm ? "裸金属" + (hit ? " · " + hit : "") : hit;
};

export async function quotas(box) {
  if (!requireAccount(box)) return;
  const st = { service: "compute", page: 0, pageSize: 20, data: null, loading: false, error: "" };
  const svcSel = h("select", null, QUOTA_SERVICES.map(([g, opts]) => h("optgroup", { label: g }, opts.map(([v, l]) => h("option", { value: v }, l)))));
  const sizeSel = h("select", null, [10, 20, 50].map((n) => h("option", { value: n, selected: n === st.pageSize }, n + " 条/页")));
  const out = h("div");
  const usagePct = (r) => (r.total > 0 && r.used != null ? Math.min(100, Math.max(0, Math.round((r.used / r.total) * 100))) : null);
  const usageCls = (p) => (p >= 90 ? "err" : p >= 60 ? "warn" : "ok");
  const draw = () => {
    if (st.loading) return mount(out, h("div", { class: "empty" }, h("span", { class: "spin" }), " 正在查询限额与可用量…"));
    if (st.error) return mount(out, h("div", { class: "card" }, h("b", null, "查询失败"), h("p", { class: "small", style: "word-break:break-all" }, st.error)));
    const d = st.data;
    if (!d) return mount(out, h("div", { class: "card empty" }, "选择服务类型后点击「查询」"));
    const hasType = d.items.some((r) => quotaType(r.name));
    const hasAd = d.items.some((r) => r.availabilityDomain);
    const svcLabel = QUOTA_SERVICES.flatMap(([, o]) => o).find(([v]) => v === d.service)?.[1] || d.service;
    const cols = [
      { title: "限额名称", render: (r) => h("div", null, h("span", { class: "mono" }, r.name), r.description ? h("div", { class: "small muted" }, r.description) : null) },
      hasType ? { title: "实例类型", render: (r) => quotaType(r.name) || "—" } : null,
      hasAd ? { title: "可用域", render: (r) => (r.availabilityDomain || "—").split(":").pop() } : null,
      { title: "总量", render: (r) => String(r.total ?? 0) },
      { title: "已用", render: (r) => (r.used == null ? "—" : String(r.used)) },
      { title: "可用", render: (r) => r.available == null ? "—" : h("b", { style: "color:var(--" + (Number(r.available) <= 0 ? "err" : "ok") + ")" }, String(r.available)) },
      { title: "用量", render: (r) => { const p = usagePct(r); return p == null ? h("span", { class: "muted small" }, "—") : h("div", { class: "share" }, h("div", { class: "progress " + usageCls(p), style: "flex:1;margin:0;height:8px;min-width:80px" }, h("i", { style: "width:" + p + "%" })), h("span", { class: "small" }, p + "%")); } }
    ].filter(Boolean);
    mount(out, h("p", { class: "small muted", style: "margin:2px 2px 8px" }, "区域 " + d.region + " · " + svcLabel + " · 共 " + d.count + " 项，当前第 " + (d.page + 1) + " 页（" + d.items.length + " 条）"),
      table(cols, d.items, { empty: "该服务下没有限额数据" }),
      h("div", { class: "task-pager" },
        h("button", { class: "btn sm", disabled: d.page <= 0, onclick: () => query(d.page - 1) }, "上一页"),
        h("span", { class: "small muted" }, "第 " + (d.page + 1) + " / " + Math.max(1, Math.ceil(d.count / d.pageSize)) + " 页"),
        h("button", { class: "btn sm", disabled: !d.hasNextPage, onclick: () => query(d.page + 1) }, "下一页")));
  };
  const query = async (page = 0) => {
    if (st.loading) return;
    st.service = svcSel.value; st.pageSize = Number(sizeSel.value) || 20; st.loading = true; st.error = ""; draw();
    try { st.data = await api(acc() + "/quotas?" + new URLSearchParams({ service: st.service, page: String(page), pageSize: String(st.pageSize) })); }
    catch (e) { st.error = e?.message || String(e); st.data = null; }
    st.loading = false; draw();
  };
  svcSel.onchange = () => { st.data = null; st.error = ""; draw(); };
  sizeSel.onchange = () => query(0);
  mount(box, h("h1", null, "配额 / 服务限额", h("span", { class: "small muted", style: "font-weight:400" }, "限额总量 · 已用 · 可用")),
    h("div", { class: "card filters" }, h("div", { class: "filter-row" },
      h("label", { class: "f wide" }, h("span", null, "服务类型"), svcSel),
      h("label", { class: "f" }, h("span", null, "每页数量"), sizeSel),
      h("button", { class: "btn pri", style: "align-self:flex-end;margin-bottom:10px", onclick: () => query(0) }, "查询"))),
    out);
  query(0);
}

/* ============================================================== 租户 / IAM */
export async function tenant(box) {
  if (!requireAccount(box)) return;
  let reveal = false; // 租户名称 / OCID 默认隐藏，点「显示」后才可见
  const maskName = (s) => (s ? "•".repeat(Math.min(10, Math.max(6, String(s).length))) : "-");
  const maskOcid = (s) => { s = String(s || ""); const i = s.indexOf(".."); return i > 0 ? s.slice(0, i + 2) + "••••••••••" : (s ? "••••••••••" : "-"); };
  const load = async () => {
    const d = await api(acc() + "/tenant");
    mount(box, h("h1", null, "租户 / IAM", h("button", { class: "btn pri", onclick: act(async () => {
      await formDialog("新增管理员用户", [
        { name: "name", label: "用户名", required: true, full: true, placeholder: "例如 admin02", hint: "OCI 控制台登录名，创建后不可修改" },
        { name: "email", label: "邮箱", required: true, full: true, placeholder: "admin02@example.com", hint: "租户内必须唯一" },
        { name: "description", label: "描述", full: true, placeholder: "可选" },
        { name: "admin", label: "加入 Administrators 管理员组（拥有租户全部权限）；不勾选则只创建普通用户", type: "checkbox", value: true, full: true },
        { type: "note", label: "这里创建的是 OCI IAM 用户（用于登录控制台），不会为本工具生成 API Key；新用户首次登录需按 OCI 提示设置密码。" }
      ], { submit: "创建用户", size: "narrow", onSubmit: async (v) => {
        const r = await api(acc() + "/iam/users", "POST", v);
        if (r.adminError) toast("用户已创建，但加入 Administrators 组失败：" + r.adminError, "err");
        else toast(r.admin ? "已创建并加入 Administrators 组" : "已创建普通用户", "ok");
        load();
      } });
    }) }, "＋ 用户")),
      d.errors?.length ? h("div", { class: "note-box", style: "background:color-mix(in srgb,var(--err) 12%,transparent);color:var(--err)" }, "部分租户信息加载失败：" + d.errors.join("；")) : null,
      (() => {
        const nameEl = h("b", null), idEl = h("div", { class: "mono" });
        const btn = h("button", { class: "btn sm", type: "button" });
        const paint = () => {
          nameEl.textContent = reveal ? (d.tenancy?.name || "Tenancy") : maskName(d.tenancy?.name || "Tenancy");
          idEl.textContent = reveal ? (d.tenancy?.id || "-") : maskOcid(d.tenancy?.id);
          btn.textContent = reveal ? "🙈 隐藏" : "👁 显示";
          btn.title = reveal ? "隐藏租户名称与 OCID" : "显示租户名称与 OCID";
        };
        btn.onclick = () => { reveal = !reveal; paint(); };
        paint();
        return h("div", { class: "card" }, h("div", { class: "row sp" }, nameEl, btn), idEl, h("div", { class: "small muted" }, "主区域：" + (d.tenancy?.homeRegionKey || "-") + "（IAM 写操作自动走主区域）"));
      })(),
      h("h2", null, "已订阅区域"), table([{ title: "Region", key: "regionName" }, { title: "Key", key: "regionKey" }, { title: "状态", render: (r) => stateBadge(r.status) }, { title: "主区域", render: (r) => r.isHomeRegion ? badge("Home", "info") : "" }], d.regions),
      h("h2", null, "用户"),
      table([{ title: "名称", render: (u) => h("div", null, h("b", null, u.name), h("div", { class: "small muted" }, u.email || ""), u.description ? h("div", { class: "small muted" }, u.description) : null) }, { title: "状态", render: (u) => stateBadge(u.lifecycleState) }, { title: "MFA", render: (u) => u.isMfaActivated ? badge("已启用", "ok") : badge("未启用") },
        { title: "创建时间", render: (u) => fmtTime(u.timeCreated) }, { title: "最后登录", render: (u) => fmtTime(u.lastSuccessfulLoginTime) },
        { title: "操作", render: (u) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("重置「" + u.name + "」的控制台密码？", { danger: false })) { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "reset-password", confirm: true }); modal({ title: "新登录密码", body: h("div", null, h("p", null, copyable(r.password)), h("p", { class: "small muted" }, "点击密码可复制。请登录后立即修改，此密码仅显示这一次；OCI 会要求首次登录时修改。")), actions: [{ label: "完成", cls: "pri", run: (c) => c() }] }); } }) }, "重置密码"),
          h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("清除该用户所有 MFA 设备？")) { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "clear-mfa", confirm: true }); toast("已清除 " + r.removed + " 个设备", "ok"); load(); } }) }, "清除 MFA"),
          h("button", { class: "btn sm", onclick: act(async () => {
            const body = h("div");
            const drawKeys = async () => { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "list-keys" });
              mount(body, table([{ title: "指纹", render: (k) => h("span", { class: "mono" }, k.fingerprint) }, { title: "状态", render: (k) => stateBadge(k.lifecycleState) }, { title: "创建时间", render: (k) => fmtTime(k.timeCreated) },
                { title: "", render: (k) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除该 API Key？若是面板当前使用的 Key，面板将失去访问权限。")) { await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "delete-key", fingerprint: k.fingerprint, confirm: true }); toast("已删除", "ok"); drawKeys(); } }) }, "删除") }], r.items, { empty: "没有 API Key" }),
                r.items.length ? h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "btn sm dan", onclick: act(async () => {
                  if (await confirmBox("确定清除「" + u.name + "」的所有 API Key？不可恢复。", { label: "清除全部", hint: "若包含面板当前使用的 Key，面板将失去访问权限。" })) {
                    const x = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "clear-keys", confirm: true });
                    toast("已清除 " + x.removed + " 个 API Key", "ok"); drawKeys();
                  } }) }, "清除全部 Key")) : null); };
            modal({ title: "API Keys — " + u.name, size: "wide", body });
            await drawKeys();
          }) }, "API Keys"),
          h("button", { class: "btn sm", onclick: act(async () => {
            await formDialog("编辑用户：" + u.name, [
              { name: "email", label: "邮箱", required: true, full: true, value: u.email || "", placeholder: "admin02@example.com", hint: "租户内必须唯一", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: "请填写有效的邮箱" },
              { name: "description", label: "描述", full: true, value: u.description || "", placeholder: "可选" }], { submit: "保存", size: "narrow", onSubmit: async (v) => { await api(acc() + "/iam/users/" + u.id, "PATCH", v); toast("用户资料已更新", "ok"); load(); } });
          }) }, "编辑"),
          h("button", { class: "btn sm", title: "解除因多次输错控制台密码导致的账号锁定", onclick: act(async () => { if (await confirmBox("解除「" + u.name + "」的登录锁定？\n用户多次输错 OCI 控制台密码会被锁定、无法登录，此操作解除该锁定。若用户并未被锁定，OCI 可能返回错误，可忽略。", { danger: false, label: "解锁" })) { await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "unblock" }); toast("已解除锁定", "ok"); } }) }, "解锁"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("确定删除用户「" + u.name + "」？", { label: "删除用户", hint: "删除用户后该账号将无法登录 OCI 控制台，此操作不可恢复。" })) { await api(acc() + "/iam/users/" + u.id + "?confirm=true", "DELETE"); toast("用户已删除", "ok"); load(); } }) }, "删除")) }], d.users));
  };
  await load();
}
