import { api, h, mount, store, toast, fail, act, modal, confirmBox, formDialog, table, tabs, badge, stateBadge, fmtTime, fmtBytes, short, copyable, download, requireAccount, acc } from "./core.js";

const reloadAccounts = () => window.__reloadAccounts?.();
const ociStatusBadge = (status) => status === "valid" ? badge("有效", "ok") : status === "invalid" ? badge("失效", "err") : stateBadge(status);
const ALL_ADS = "__ALL__";
/** 可用域显示短名：去掉租户前缀（dCsL:US-SANJOSE-1-AD-1 → US-SANJOSE-1-AD-1），提交仍用全名。 */
const adShort = (name) => String(name || "").split(":").pop() || String(name || "");
const PW_RE = /^[A-Za-z0-9!@#%^*_+=.,:-]{6,64}$/;
/** 重试间隔输入：固定秒数（90）或区间（69-99，每轮随机取值）。 */
const parseIntervalInput = (raw) => {
  const s = String(raw ?? "").trim().replace(/[～~–—－]/g, "-").replace(/\s+/g, "");
  const m = /^(\d{1,4})(?:-(\d{1,4}))?$/.exec(s);
  if (!m) throw new Error("重试间隔格式应为固定秒数（如 90）或区间（如 69-99）");
  const min = Number(m[1]), max = m[2] != null ? Number(m[2]) : min;
  if (min < 30) throw new Error("重试间隔不能少于 30 秒");
  if (max < min) throw new Error("重试间隔区间的最大值不能小于最小值");
  if (max > 3600) throw new Error("重试间隔不能超过 3600 秒");
  return { min, max, spec: min === max ? String(min) : min + "-" + max };
};

/* 登录配置（root 密码 / SSH 密钥页签切换），开机对话框与快速开机共用。keepPassword：编辑任务时留空表示不修改已保存的 root 密码。 */
function loginConfig(prefill = {}, { pwHint = "通过 cloud-init 设置，并写入实例标签 root-password；长度 6-64", keepPassword = false } = {}) {
  const pw = h("input", { type: "text", placeholder: keepPassword ? "留空表示不修改已保存的 root 密码" : "请输入 root 密码", autocomplete: "off" });
  pw.value = prefill.rootPassword || "";
  if (!pw.value && !keepPassword) api("/api/tools/random-password").then((r) => { if (!pw.value) pw.value = r.password; }).catch(() => { /* 允许手动填写 */ });
  const key = h("textarea", { placeholder: "ssh-ed25519 AAAA… 或 ssh-rsa AAAA…" });
  key.value = prefill.sshPublicKey || "";
  let mode = key.value && !pw.value && !keepPassword ? "key" : "pw";
  const pwBox = h("div", null,
    h("label", { class: "f" }, h("span", null, "root 密码 *"),
      h("div", { class: "login-row" }, pw,
        h("button", { type: "button", class: "btn login-gen", title: "随机生成", onclick: act(async () => { pw.value = (await api("/api/tools/random-password")).password; }) }, "随机生成"))),
    h("div", { class: "small muted" }, pwHint));
  const keyBox = h("div", null,
    h("label", { class: "f" }, h("span", null, "SSH 公钥 *"), key),
    h("div", { class: "row" }, h("button", { type: "button", class: "btn sm", onclick: act(async () => {
      const k = await api("/api/tools/ssh-keypair", "POST"); key.value = k.publicKey;
      download("ounerk_" + (prefill.nameForKey || "instance") + "_" + k.type + ".pem", k.privateKey, "text/plain");
      toast("私钥已下载，请妥善保存（服务器不保留）", "ok");
    }) }, "生成密钥对并下载私钥")),
    h("div", { class: "small muted", style: "margin-top:6px" }, "粘贴已有 SSH 公钥，或点上方按钮生成新密钥对（私钥仅下载到本地，服务器不保留）。"));
  const seg = h("div", { class: "seg" });
  const sync = () => { pwBox.classList.toggle("hide", mode !== "pw"); keyBox.classList.toggle("hide", mode !== "key"); };
  const renderSeg = () => mount(seg,
    h("button", { type: "button", class: mode === "pw" ? "on" : "", onclick: () => { mode = "pw"; renderSeg(); sync(); } }, "root 密码"),
    h("button", { type: "button", class: mode === "key" ? "on" : "", onclick: () => { mode = "key"; renderSeg(); sync(); } }, "SSH 密钥"));
  renderSeg(); sync();
  const el = h("div", null, h("div", { class: "login-head" }, h("span", null, "登录方式 *"), seg), pwBox, keyBox);
  const collect = () => {
    if (mode === "pw") {
      const v = pw.value.trim();
      if (!v && keepPassword) return { keepRootPassword: true };
      if (!PW_RE.test(v)) throw new Error("root 密码需 6-64 位，仅允许字母数字及 !@#%^*_+=.,:-");
      return { rootPassword: v };
    }
    const v = key.value.trim();
    if (!/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp(256|384|521))\s+\S+/.test(v)) throw new Error("请填写有效的 SSH 公钥");
    return keepPassword ? { sshPublicKey: v, clearRootPassword: true } : { sshPublicKey: v };
  };
  return { el, collect };
}

/** 拉取某 Shape 兼容的 Ubuntu 官方镜像并按版本去重（与开机对话框相同的展示口径）。 */
async function loadUbuntuImages(base, shape) {
  const d = await api(base + "/images?" + new URLSearchParams({ shape }));
  const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
  const latest = new Map();
  const candidates = [...(d.items || [])].sort((a, b) => new Date(b.timeCreated || 0).getTime() - new Date(a.timeCreated || 0).getTime());
  for (const image of candidates) {
    const name = String(image.displayName || "").trim();
    if (!name || /GPU|OKE|Cloud-Developer/i.test(name)) continue;
    if (!/ubuntu/i.test(String(image.operatingSystem || "") + " " + name)) continue;
    const version = name.match(/Ubuntu[-_ ](\d{2}\.\d{2})/i)?.[1] || String(image.operatingSystemVersion || "").match(/^(\d{2}\.\d{2})$/)?.[1];
    if (!version) continue;
    const minimal = /minimal/i.test(name);
    const flavor = minimal && /aarch64|arm64/i.test(name) ? "minimal-arm64" : minimal ? "minimal" : "standard";
    const k = version + "|" + flavor;
    if (!latest.has(k)) latest.set(k, { id: image.id, version, flavor, label: "Canonical Ubuntu " + version + (flavor === "minimal-arm64" ? " Minimal aarch64" : flavor === "minimal" ? " Minimal" : "") });
  }
  const order = { standard: 0, minimal: 1, "minimal-arm64": 2 };
  return [...latest.values()].sort((a, b) => collator.compare(a.version, b.version) || (order[a.flavor] ?? 9) - (order[b.flavor] ?? 9) || collator.compare(a.label, b.label));
}

/* ============================================================== 仪表盘 */
export async function dashboard(box) {
  const [a, t, l] = await Promise.all([api("/api/accounts"), api("/api/tasks"), api("/api/logs/tail")]);
  const tasks = t.items || [], accounts = a.items || [];
  const names = Object.fromEntries(accounts.map((x) => [x.id, x.name]));
  const running = tasks.filter((x) => x.status === "running");
  const runningLaunch = running.filter((x) => x.task_type === "launch");
  const failed = tasks.filter((x) => x.status === "failed");
  const completed = tasks.filter((x) => x.status === "completed");
  const valid = accounts.filter((x) => x.status === "valid");
  const invalid = accounts.filter((x) => x.status && x.status !== "valid");
  const cur = accounts.find((x) => x.id === store.accountId) || accounts[0];
  const stat = (n, label, href, sub, kind = "") => h("a", { href, class: "card stat-card " + kind, style: "text-decoration:none;color:inherit" },
    h("div", { class: "stat" }, n), h("div", { class: "muted" }, label), sub ? h("div", { class: "small muted stat-sub" }, sub) : null);
  const trafficBox = h("div", { class: "dash-half" }, h("div", { class: "card muted" }, "本月流量加载中…"));
  const costBox = h("div", { class: "dash-half" }, h("div", { class: "card muted" }, "本月费用加载中…"));
  const planLabel = (r) => ({ free: "Free Tier", trial: "Trial", paid: "Pay As You Go / Paid", unknown: "需手动设置" }[r.plan_type || "unknown"] || "需手动设置");
  mount(box, h("h1", null, "仪表盘", cur ? h("span", { class: "small muted", style: "font-weight:400" }, "当前账号：" + cur.name + "（" + (regionLabel(cur.home_region || cur.region) || cur.region) + "）") : null),
    h("div", { class: "grid" },
      stat(accounts.length, "OCI 账号", "#/accounts", valid.length + " 个有效" + (invalid.length ? " · " + invalid.length + " 个异常" : "")),
      stat(running.length, "运行中的任务", "#/tasks", runningLaunch.length + " 个抢机任务进行中"),
      stat(completed.length, "已完成任务", "#/tasks"),
      stat(failed.length, "失败任务", "#/tasks", failed.length ? "需要处理" : "暂无失败", failed.length ? "alert" : "")),
    failed.length ? h("div", { class: "card alert-card" }, h("b", null, "有 " + failed.length + " 个任务失败"),
      h("div", { class: "small", style: "margin-top:6px" }, failed.slice(0, 3).map((x) => h("div", null, (names[x.account_id] || "未知账号") + " · " + x.name + "：" + short(x.last_error || x.last_message || "", 70)))),
      h("div", { style: "margin-top:8px" }, h("a", { href: "#/tasks" }, "去任务页处理 →"))) : null,
    h("div", { class: "card" }, h("h2", { style: "margin-top:0" }, "快捷入口"),
      h("div", { class: "row" },
        h("button", { class: "btn pri", onclick: act(async () => { if (!store.accountId) return toast("请先在右上角选择账号", "err"); if (await launchDialog({ mode: "task" })) dashboard(box); }) }, "＋ 新建抢机任务"),
        h("button", { class: "btn", onclick: () => { if (!cur) return toast("请先添加 OCI 账号", "err"); directBootDialog(cur, () => dashboard(box)); } }, "快速开机"),
        h("a", { class: "btn", href: "#/instances" }, "实例管理"),
        h("a", { class: "btn", href: "#/dns" }, "Cloudflare DNS"),
        h("a", { class: "btn", href: "#/settings" }, "系统设置"),
        h("a", { class: "btn", href: "#/tasks" }, "任务列表"))),
    h("div", { class: "grid" }, trafficBox, costBox),
    h("h2", null, "运行中的抢机任务"),
    table([{ title: "任务", render: (r) => h("div", null, h("b", null, r.name), h("div", { class: "small muted" }, names[r.account_id] || short(r.account_id))) },
      { title: "进度", render: (r) => r.success_count + " / " + r.target_count + "（尝试 " + r.attempt_count + "）" },
      { title: "间隔", render: (r) => (r.intervalSpec || r.interval_sec) + "s" },
      { title: "下次执行", render: (r) => fmtTime(r.next_run_at) },
      { title: "最近消息", render: (r) => h("span", { class: "small", title: r.last_error || "" }, short(r.last_message || "-", 40)) },
      { title: "", render: (r) => h("a", { class: "btn sm", href: "#/tasks?taskId=" + encodeURIComponent(r.id) }, "查看") }], runningLaunch, { empty: "暂无运行中的抢机任务，点击上方「新建抢机任务」开始。" }),
    h("h2", null, "账号健康"),
    table([{ title: "名称", key: "name" }, { title: "区域", render: (r) => regionLabel(r.home_region || r.region) || r.region }, { title: "套餐", render: planLabel },
      { title: "状态", render: (r) => h("span", null, ociStatusBadge(r.status), r.last_error ? h("div", { class: "small muted", title: r.last_error }, short(r.last_error, 30)) : null) },
      { title: "最近检测", render: (r) => fmtTime(r.last_checked_at) }], accounts, { empty: "尚未添加 OCI 账号，点击左侧「OCI 账号」开始。" }),
    h("h2", null, "最近日志"),
    table([{ title: "时间", render: (r) => fmtTime(r.created_at) }, { title: "级别", render: (r) => stateBadge(r.level) }, { title: "内容", key: "message" }], (l.items || []).slice(-10).reverse(), { empty: "暂无日志" }));
  if (!cur) {
    mount(trafficBox, h("div", { class: "card muted" }, "添加 OCI 账号后这里显示本月流量额度。"));
    mount(costBox, h("div", { class: "card muted" }, "添加 OCI 账号后这里显示本月费用概览。"));
    return;
  }
  const base = "/api/accounts/" + cur.id;
  // 流量/费用打开仪表盘不自动查（少发 API 请求）：显示上次查询结果，点「查询」才发请求并更新缓存。
  const cacheKey = "ounerk-dash-" + cur.id;
  let dashCache = {};
  try { dashCache = JSON.parse(localStorage.getItem(cacheKey) || "{}"); } catch { dashCache = {}; }
  const renderTraffic = () => {
    const t = dashCache.traffic;
    if (!t) { mount(trafficBox, h("div", { class: "card" },
      h("div", null, h("b", null, "本月出站流量（" + cur.name + "）")),
      h("div", { style: "margin-top:6px" }, h("button", { class: "btn sm", onclick: act(queryDash) }, "查询")),
      h("div", { class: "progress", style: "visibility:hidden" }, h("i", { style: "width:0" })),
      h("div", { class: "small muted", style: "margin-top:6px;min-height:40px" }, "尚未查询，点「查询」获取本月流量。"),
      h("div", { style: "margin-top:8px" }, h("a", { href: "#/traffic" }, "流量统计 →")),
      h("div", { class: "small muted", style: "margin-top:8px;min-height:28px" }, "尚未查询"))); return; }
    const used = t.used || 0, FREE = 10e12, pct = Math.min(100, (used / FREE) * 100);
    const tone = pct >= 90 ? "err" : pct >= 70 ? "warn" : "ok";
    mount(trafficBox, h("div", { class: "card" },
      h("div", null, h("b", null, "本月出站流量（" + cur.name + "）")),
      h("div", { style: "margin-top:6px" }, h("span", { class: "badge " + tone }, pct.toFixed(1) + "%")),
      h("div", { class: "progress " + tone }, h("i", { style: "width:" + pct.toFixed(2) + "%" })),
      h("div", { class: "small muted", style: "margin-top:6px;min-height:40px" },
        h("div", null, "已用 " + fmtBytes(used) + " / 免费额度 10 TB"),
        h("div", null, "预计月底 " + fmtBytes(t.proj || 0))),
      h("div", { style: "margin-top:8px" }, h("a", { href: "#/traffic" }, "流量统计 →")),
      h("div", { class: "small muted", style: "margin-top:8px;min-height:28px" }, "上次查询 " + fmtTime(t.at) + " ", h("button", { class: "btn sm", onclick: act(queryDash) }, "查询"))));
  };
  const renderCost = () => {
    const cst = dashCache.cost;
    const money = (v) => (cst?.currency ? cst.currency + " " : "") + Number(v || 0).toFixed(2);
    if (!cst) { mount(costBox, h("div", { class: "card" },
      h("div", null, h("b", null, "本月费用（" + cur.name + "）")),
      h("div", { style: "margin-top:6px" }, h("button", { class: "btn sm", onclick: act(queryDash) }, "查询")),
      h("div", { class: "progress", style: "visibility:hidden" }, h("i", { style: "width:0" })),
      h("div", { class: "small muted", style: "margin-top:6px;min-height:40px" }, "尚未查询，点「查询」获取本月费用。"),
      h("div", { style: "margin-top:8px" }, h("a", { href: "#/cost" }, "费用分析 →")),
      h("div", { class: "small muted", style: "margin-top:8px;min-height:28px" }, "尚未查询"))); return; }
    mount(costBox, h("div", { class: "card" },
      h("div", null, h("b", null, "本月费用（" + cur.name + "）")),
      h("div", { style: "margin-top:6px" }, h("span", { class: "badge " + (cst.total > 0 ? "warn" : "ok") }, cst.count ? money(cst.total) : "无记录")),
      h("div", { class: "progress", style: "visibility:hidden" }, h("i", { style: "width:0" })),
      h("div", { class: "small muted", style: "margin-top:6px;min-height:40px" }, cst.count ? ("最高项：" + (cst.topLabel || "-") + " " + money(cst.topAmount) + " · 共 " + cst.count + " 项") : "本月暂无费用记录（Free Tier 常见）。"),
      h("div", { style: "margin-top:8px" }, h("a", { href: "#/cost" }, "费用分析 →")),
      h("div", { class: "small muted", style: "margin-top:8px;min-height:28px" }, "上次查询 " + fmtTime(cst.at) + " ", h("button", { class: "btn sm", onclick: act(queryDash) }, "查询"))));
  };
  const queryDash = async () => {
    const now = new Date();
    try {
      const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
      const d = await api(base + "/traffic", "POST", { interval: "1d", start: start.toISOString(), end: now.toISOString() });
      const used = d.totals?.outboundBytes || 0;
      const daysIn = new Date(now.getUTCFullYear(), now.getUTCMonth() + 1, 0).getDate(), elapsed = Math.max(1, now.getUTCDate() - 1 + now.getUTCHours() / 24);
      dashCache.traffic = { used, proj: (used / elapsed) * daysIn, at: Math.floor(Date.now() / 1000) };
    } catch (e) { toast("本月流量获取失败：" + e.message, "err"); }
    try {
      const ymd = (d) => d.toISOString().slice(0, 10);
      const d = await api(base + "/cost", "POST", { report: "service", granularity: "TOTAL", queryType: "COST", startDate: ymd(new Date(now.getFullYear(), now.getMonth(), 1)), endDate: ymd(now) });
      const rows = d.rows || [];
      const top = [...rows].sort((x, y) => (Number(y.amount) || 0) - (Number(x.amount) || 0))[0];
      dashCache.cost = { total: rows.reduce((n, r) => n + (Number(r.amount) || 0), 0), count: rows.length,
        topLabel: top?.label || "", topAmount: Number(top?.amount) || 0, currency: d.currency || "", at: Math.floor(Date.now() / 1000) };
    } catch (e) { toast("本月费用获取失败：" + e.message, "err"); }
    try { localStorage.setItem(cacheKey, JSON.stringify(dashCache)); } catch { /* 隐私模式忽略 */ }
    renderTraffic(); renderCost();
  };
  renderTraffic(); renderCost();
}

/* ============================================================== OCI 账号 */

// 区域 → 中文城市名，用于自动生成账号名称（如 us-sanjose-1 → OCI-圣何塞）
const REGION_CITY = {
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
const regionLabel = (id) => { const value = String(id || "").trim().toLowerCase(); if (!/^[a-z]{2}-[a-z0-9-]+-[0-9]+$/.test(value)) return ""; return REGION_CITY[value] || value; };
const ACCOUNT_TYPE = { PERSONAL: "个人", CORPORATE: "公司", CORPORATE_SUBMITTED: "公司审核中" };
const daysSince = (iso) => { const t = Date.parse(iso || ""); return isNaN(t) ? null : Math.max(0, Math.floor((Date.now() - t) / 86400000)); };
const planTried = new Set();
const planErr = new Map();

function accountForm(edit) {
  let lastAutoName = "";
  const autoName = (inputs, preferred) => {
    const cur = inputs.name.value.trim();
    if (cur && cur !== lastAutoName) return;           // 用户手动填过的名称不覆盖
    const r = inputs.region.value.trim();
    const next = preferred || (r ? "OCI-" + regionLabel(r) : "OCI账号");
    inputs.name.value = next; lastAutoName = next;
  };
  const regionOptions = Object.entries(REGION_CITY).map(([id, city]) => [id, id + " · " + city]);
  if (edit?.region && !REGION_CITY[edit.region]) regionOptions.unshift([edit.region, edit.region]);
  const f = [
    { name: "importText", label: "✦ 智能导入 config 文件 / 控制台片段 / 含私钥的整段文本", type: "textarea", value: "", cls: "import-box", hint: "支持 key=value 或 XML 片段，含 PEM 会自动填入私钥", placeholder: "[DEFAULT]\nuser=ocid1.user.oc1..xxxx\nfingerprint=aa:bb:cc:dd:ee:ff:00:11:22:33:44:55:66:77:88:99\nkey_file=/Users/me/.oci/oci_api_key.pem\ntenancy=ocid1.tenancy.oc1..xxxx", full: true },
    { name: "name", label: "配置名称", value: edit?.name, required: true, placeholder: "例如：新加坡主账号" },
    { name: "region", label: "区域", type: "select", options: regionOptions, value: edit?.region || "ap-singapore-1", required: true, hint: "来自 OCI 官方 SDK 的全部区域；可输入关键字筛选" },
    { name: "tenancyOCID", label: "Tenancy OCID", value: edit?.tenancy_ocid, required: !edit, full: true, placeholder: "ocid1.tenancy.oc1..aaaa" },
    { name: "userOCID", label: "User OCID", value: edit?.user_ocid, required: !edit, full: true, placeholder: "ocid1.user.oc1..aaaa" },
    { name: "fingerprint", label: "Fingerprint", value: edit?.fingerprint, required: !edit, placeholder: "aa:bb:cc:…" },
    { name: "compartmentOCID", label: "Compartment OCID", value: edit?.compartment_ocid, placeholder: "可选", hint: "留空则使用根 compartment（= tenancy）" },
    { name: "privateKey", label: edit ? "API 私钥（PEM，留空则不修改）" : "API 私钥（PEM）", type: "textarea", required: !edit, placeholder: "-----BEGIN PRIVATE KEY-----", hint: "可从上面的导入框自动识别，也可以粘贴 / 选择文件；私钥加密后存入 D1", full: true }
  ];
  const parseImport = (raw, inputs) => {
    const text = String(raw || "").replace(/^\uFEFF/, "").replace(/\r/g, "");
    const values = {};
    const normKey = (key) => String(key).toLowerCase().replace(/[\s_.-]/g, "");
    const aliases = {
      name: ["name", "accountname", "账号名称"], region: ["region", "regionidentifier", "区域"],
      tenancyOCID: ["tenancy", "tenancyocid", "租户ocid"],
      userOCID: ["user", "userocid", "用户ocid"],
      fingerprint: ["fingerprint", "keyfingerprint", "apikeyfingerprint", "指纹"],
      compartmentOCID: ["compartment", "compartmentocid", "区间ocid"]
    };
    let obj = null;
    try { obj = JSON.parse(text); } catch {}
    const sources = [];
    if (obj && typeof obj === "object") {
      sources.push(obj);
      if (obj.config && typeof obj.config === "object") sources.push(obj.config);
      if (obj.credentials && typeof obj.credentials === "object") sources.push(obj.credentials);
    }
    let profileName = "";
    for (const line of text.split("\n")) {
      const section = line.match(/^\s*\[([^\]]+)\]\s*$/);
      if (section) { if (!profileName && section[1].trim().toLowerCase() !== "default") profileName = section[1].trim(); continue; }
      const m = line.match(/^\s*([\w .-]+)\s*=\s*(.*?)\s*$/);
      if (m && !m[1].startsWith("#")) values[normKey(m[1])] = m[2].replace(/^["']|["']$/g, "");
      const c = line.match(/^\s*(?:export\s+)?([\w .-]+)\s*:\s*(.*?)\s*$/);
      if (c) values[normKey(c[1])] = c[2].replace(/^["']|["']$/g, "");
    }
    for (const source of sources) for (const [k,v] of Object.entries(source)) {
      if (typeof v === "string") values[normKey(k)] = v;
      else if (v != null && typeof v !== "object") values[normKey(k)] = String(v);
    }
    for (const [field, keys] of Object.entries(aliases)) {
      const hit = keys.map(k => values[normKey(k)]).find(v => v && v.trim());
      if (hit) inputs[field].value = hit.trim();
    }
    const key = text.match(/-----BEGIN (?:RSA )?PRIVATE KEY-----[\s\S]+?-----END (?:RSA )?PRIVATE KEY-----|-----BEGIN ENCRYPTED PRIVATE KEY-----[\s\S]+?-----END ENCRYPTED PRIVATE KEY-----/);
    const jsonKey = values.privatekey || values.apiprivatekey;
    if (key) inputs.privateKey.value = key[0].trim();
    else if (jsonKey && jsonKey.includes("-----BEGIN")) inputs.privateKey.value = jsonKey.trim();
    autoName(inputs, profileName);
    const count = Object.values(aliases).filter(keys => keys.some(k => values[normKey(k)])).length + ((key || (jsonKey && jsonKey.includes("-----BEGIN"))) ? 1 : 0);
    if (!count) throw new Error("未识别到 OCI 配置。请粘贴 config/控制台片段，或同时选择 config 与 PEM 私钥文件。");
    if (values.keyfile && !inputs.privateKey.value.trim()) throw new Error("识别到 key_file 路径，但浏览器无法读取服务器本地路径；请同时选择对应的 .pem 私钥文件。");
    return count;
  };
  const extraVals = {};
  return formDialog(edit ? "编辑 OCI 配置" : "新增 OCI 配置", f, {
    size: "account", description: "把 OCI 官方 config 配置整段粘贴进来，会自动识别并填好下面所有字段",
    extra: (inputs) => {
      const source = inputs.importText;
      inputs.region.addEventListener("input", () => autoName(inputs));
      inputs.region.addEventListener("change", () => autoName(inputs));
      const picker = h("input", { type: "file", accept: ".pem,.key,.txt,.config,.json", multiple: true });
      const parse = () => {
        const n = parseImport(source.value, inputs);
        toast("已自动识别并填入 " + n + " 项 OCI 配置", "ok");
      };
      let lastImportCount = 0;
      const autoParse = () => {
        if (!source.value.trim()) return;
        try {
          const n = parseImport(source.value, inputs);
          if (n > lastImportCount) { lastImportCount = n; toast("已识别并填入 " + n + " 项 OCI 配置", "ok"); }
        } catch { /* 输入尚未完整时继续等待后续内容 */ }
      };
      source.addEventListener("input", autoParse);
      source.addEventListener("paste", () => queueMicrotask(autoParse));
      picker.onchange = act(async () => {
        const files = Array.from(picker.files || []);
        if (!files.length) return;
        let joined = source.value.trim();
        for (const file of files) joined += (joined ? "\n\n" : "") + "# " + file.name + "\n" + await file.text();
        source.value = joined;
        try { const n = parseImport(source.value, inputs); lastImportCount = n; toast("已从所选文件识别并填入 " + n + " 项 OCI 配置", "ok"); }
        catch (e) { fail(e); }
      });
      picker.style.display = "none";
      const fileBtn = h("button", { type: "button", class: "btn", onclick: () => picker.click() }, "⤒ 选择私钥 / config 文件");
      const passEl = h("input", { type: "password", placeholder: "私钥口令（可留空）", autocomplete: "off", style: "flex:1;min-width:150px" });
      const skipEl = h("input", { type: "checkbox" });
      extraVals.read = () => ({ passphrase: passEl.value, skipTest: skipEl.checked });
      // 区域筛选框：插到区域下拉上方，输入关键字过滤选项
      const regionSel = inputs.region;
      const filter = h("input", { type: "text", placeholder: "筛选区域：如 tokyo / 东京 / ap-", autocomplete: "off", style: "margin-bottom:6px" });
      filter.addEventListener("input", () => {
        const q = filter.value.trim().toLowerCase();
        for (const o of regionSel.options) o.hidden = !!q && !o.textContent.toLowerCase().includes(q);
        const first = [...regionSel.options].find((o) => !o.hidden);
        if (first && regionSel.selectedOptions[0]?.hidden) { regionSel.value = first.value; autoName(inputs); }
      });
      regionSel.parentElement.insertBefore(filter, regionSel);
      return h("div", { class: "row", style: "margin-top:4px;align-items:center;gap:10px;flex-wrap:wrap" },
        fileBtn, picker, passEl,
        h("label", { class: "row", style: "gap:5px;align-items:center;cursor:pointer" }, skipEl, h("span", null, "跳过连通性校验")));
    }
  }).then((v) => v ? { ...v, ...(extraVals.read ? extraVals.read() : {}) } : v);
}

export async function accounts(box) {
  const load = async () => {
    const [{ items }, { items: taskItems = [] }] = await Promise.all([api("/api/accounts"), api("/api/tasks")]);
    mount(box, h("h1", null, "OCI 账号", h("button", { class: "btn pri", onclick: add }, "＋ 添加"), h("button", { class: "btn", onclick: act(importBackup) }, "导入备份"), h("button", { class: "btn", onclick: act(exportBackup) }, "导出账号"), h("button", { class: "btn", onclick: act(testAll) }, "一键测活")),
      table([
        { title: "名称/排序", render: (r) => h("span", null, h("span", { class: "drag-handle", title: "拖动排序" }, "⠿ "), h("b", null, r.name), r.proxy_id ? h("div", { class: "small muted" }, "代理：" + (r.proxy_name || "已绑定")) : null) }, { title: "活跃/区域", render: (r) => {
          const d = daysSince(r.plan_time_start);
          const firstLine = d !== null ? "已开通 " + d + " 天" : "";
          const secondLine = regionLabel(r.home_region) || regionLabel(r.region);
          const err = planErr.get(r.id);
          return h("div", { class: "small muted", style: "white-space:normal;min-width:0;text-align:left" },
            firstLine ? h("div", { style: "white-space:nowrap" }, firstLine) : (!r.plan_checked_at ? (err ? "套餐识别失败：" + short(err, 60) : "套餐未识别") : null),
            secondLine ? h("div", { style: "white-space:nowrap;text-align:left" }, secondLine) : null);
        } },
        { title: "账号类型", render: (r) => {
          const type = String(r.account_type || "").toUpperCase();
          const typeLabel = ACCOUNT_TYPE[type] || (type ? type : "未识别");
          const planLabel = ({ free: "免费账号", paid: "付费账号", trial: "试用账号", unknown: "方案未识别" })[r.plan_type || "unknown"];
          const row = (label, value) => h("div", { class: "kv-row" }, h("span", { class: "kv-k" }, label), h("span", { class: "kv-v" }, value || "未获取"));
          const utc = (iso) => { const d = new Date(iso || ""); return isNaN(d) ? null : h("span", null, d.toISOString().slice(0, 19).replace("T", " "), h("span", { class: "small muted" }, " UTC")); };
          const address = () => {
            const raw = r.registration_address || r.address; if (!raw) return null;
            let o = null; try { o = JSON.parse(raw); } catch { /* 旧格式：逗号拼接字符串，原样显示 */ }
            if (!o || typeof o !== "object") return String(raw);
            return [o.country, o.city, [o.line1, o.line2, o.line3].filter(Boolean).join(" ")].filter(Boolean).join(" · ") || null;
          };
          return h("button", { class: "btn sm", style: "white-space:nowrap", onclick: () => modal({
            title: "账号详情",
            size: "detail",
            body: h("div", { class: "acct-detail" },
              h("div", { class: "small muted" }, (r.name || "OCI 账号") + " · " + regionLabel(r.region)),
              h("div", { class: "kv-hero" }, h("div", { class: "small muted" }, "账号类型与方案"), h("div", { class: "kv-hero-val" }, typeLabel + " • " + planLabel)),
              row("主区域", regionLabel(r.home_region || r.region)),
              row("注册时间", utc(r.plan_time_start)),
              row("订阅编号", r.subscription_plan_number || r.subscription_id || r.subscription_number),
              row("电子邮箱", r.email_address || r.email),
              row("注册地址", address())),
            actions: [{ label: "识别套餐", cls: "pri", run: async (c, setLabel) => {
              setLabel("识别中…");
              try { await api("/api/accounts/" + r.id + "/detect-plan", "POST"); toast("套餐识别完成", "ok"); }
              catch (e) { planErr.set(r.id, e?.message || String(e)); toast("套餐识别失败：" + (e?.message || String(e)), "err"); }
              c(); await load();
            } }, { label: "关闭", run: (c) => c() }]
          }) }, typeLabel + "·" + planLabel);
        } },
        { title: "状态/测试", render: (r) => h("span", null,
          h("button", { class: "badge " + (r.status === "valid" ? "ok" : r.status === "invalid" ? "err" : ""), style: "cursor:pointer;border:0;font:inherit;min-width:52px;text-align:center", title: "点击测试",
            onclick: async (ev) => {
              const b = ev.currentTarget;
              if (b.disabled) return;
              b.disabled = true; b.className = "badge testing"; b.textContent = "测试中…"; b.title = "正在测试";
              try { await api("/api/accounts/" + r.id + "/test", "POST"); b.className = "badge ok"; b.textContent = "有效"; toast("OCI API 认证成功", "ok"); }
              catch (e) { b.className = "badge err"; b.textContent = "失效"; fail(e); }
              finally { b.disabled = false; b.title = "点击测试"; }
            } },
            r.status === "valid" ? "有效" : r.status === "invalid" ? "失效" : (r.status || "未测试")),
          r.last_error ? h("div", { class: "small muted", title: r.last_error }, short(r.last_error, 30)) : null) },
        { title: "开机任务", render: (r) => {
          const active = taskItems.filter((t) => t.account_id === r.id && t.task_type === "launch" && ["running", "paused"].includes(t.status));
          return active.length ? h("div", null, active.map((t) => h("div", { class: "small", title: t.name },
            h("a", { href: "#/tasks?taskId=" + encodeURIComponent(t.id), style: "text-decoration:none" }, short(t.name, 28)),
            h("span", { class: "muted" }, " · " + (t.status === "running" ? "运行中" : "已暂停"))))) : h("span", { class: "small muted" }, "无");
        } },
        { title: "操作", render: (r) => h("div", { class: "row", style: "flex-wrap:nowrap;white-space:nowrap;gap:4px;min-width:max-content" },
          h("button", { class: "btn sm", onclick: act(() => edit(r)) }, "编辑"),
          h("button", { class: "btn sm", onclick: act(() => proxyDialog(r)) }, "代理"),
          h("button", { class: "btn sm", onclick: act(() => clone(r)) }, "克隆"),
          h("button", { class: "btn sm", onclick: act(() => compartments(r)) }, "区间"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除账号「" + r.name + "」？相关任务将无法继续执行。")) { await api("/api/accounts/" + r.id, "DELETE"); toast("账号已删除", "ok"); await load(); await reloadAccounts(); } }) }, "删除")) },
        { title: "快速开机", render: (r) => h("button", { class: "btn sm pri", onclick: () => directBootDialog(r, load) }, "快速开机") },
        { title: "Tenancy", render: (r) => copyable(r.tenancy_ocid, short(r.tenancy_ocid)) }
      ], items, { empty: "还没有 OCI 账号。点击「添加」，填写租户 OCID、用户 OCID、指纹、Region 与私钥。" }));
    const rows = [...box.querySelectorAll("tbody tr")];
    let dragIdx = null;
    rows.forEach((tr, i) => {
      tr.draggable = true;
      tr.addEventListener("dragstart", () => { dragIdx = i; tr.style.opacity = ".45"; });
      tr.addEventListener("dragend", () => { tr.style.opacity = ""; });
      tr.addEventListener("dragover", (e) => e.preventDefault());
      tr.addEventListener("drop", async (e) => {
        e.preventDefault();
        if (dragIdx === null || dragIdx === i) return;
        const ids = items.map((x) => x.id);
        const [moved] = ids.splice(dragIdx, 1); ids.splice(i, 0, moved);
        try { await api("/api/accounts/order", "POST", { ids }); toast("顺序已保存", "ok"); } catch (err) { fail(err); }
        await load(); await reloadAccounts();
      });
    });
  };


  // 每账号代理框（参照 oci-start 代理编辑框）：新建并绑定 / 绑定已有 / 解除绑定，当前绑定可直接编辑。
  const proxyDialog = async (r) => {
    const proxies = (await api("/api/proxies")).items || [];
    const bound = proxies.find((x) => x.id === r.proxy_id) || null;
    const fields = [
      { name: "mode", label: "代理设置", type: "select", full: true, value: bound ? "edit" : "new",
        options: [...(bound ? [["edit", "编辑当前绑定代理（" + (bound.name || bound.host) + "）"]] : []),
          ["new", "新建代理并绑定此账号"], ["existing", "绑定已有代理"], ...(bound ? [["unbind", "解除绑定（走全局共享池/直连）"]] : [])] },
      { name: "existingId", label: "已有代理", type: "select", full: true, value: bound?.id || "",
        options: proxies.map((x) => [x.id, (x.name || x.host) + " · " + x.type.toLowerCase() + "://" + x.host + ":" + x.port + (x.forceProxy ? " · 强制" : "")]) },
      { name: "name", label: "自定义名称（可选）", value: bound?.name || "", placeholder: "如 圣何塞出口" },
      { name: "type", label: "代理类型", type: "select", options: [["HTTP", "HTTP"], ["HTTPS", "HTTPS"], ["SOCKS5", "SOCKS5"]], value: bound?.type || "SOCKS5" },
      { name: "host", label: "主机地址", value: bound?.host || "", placeholder: "IP 或主机名", hint: "不包含协议、端口或路径" },
      { name: "port", label: "端口", type: "number", value: bound?.port ?? "", min: 1, max: 65535, placeholder: "如 1080" },
      { name: "username", label: "用户名（可选）", value: bound?.username || "" },
      ...(bound ? [{ name: "passwordMode", label: "密码处理", type: "select", options: [["keep", "保留已保存密码"], ["replace", "填写新密码"], ["clear", "清除密码"]], value: "keep" }] : []),
      { name: "password", label: bound ? "新密码（密码处理选「填写新密码」时填）" : "密码（可选）", type: "password", trim: false },
      { name: "availableStatus", label: "可用状态", type: "select", options: [["1", "可用"], ["0", "不可用"]], value: String(bound?.availableStatus ?? 1), hint: "手动设置会影响代理选用；连接检测也会更新此状态" },
      { name: "forceProxy", label: "强制代理（失败拒绝请求，绝不直连）", type: "checkbox", value: !!bound?.forceProxy, full: true, hint: "不勾选则允许直连回退" }
    ];
    await formDialog("代理设置 · " + r.name, fields, { size: "wide", submit: "保存", extra: (inputs) => {
      const groups = { existing: ["existingId"], edit: ["name", "type", "host", "port", "username", "passwordMode", "password", "availableStatus", "forceProxy"],
        new: ["name", "type", "host", "port", "username", "password", "availableStatus", "forceProxy"], unbind: [] };
      const apply = () => {
        const show = new Set(groups[inputs.mode.value] || []);
        for (const [name, el] of Object.entries(inputs)) {
          if (name === "mode") continue;
          const label = el.closest?.("label");
          if (label) label.style.display = show.has(name) ? "" : "none";
        }
      };
      inputs.mode.addEventListener("change", apply); apply();
      return null;
    }, onSubmit: async (v) => {
      if (v.mode === "unbind") { await api("/api/accounts/" + r.id, "PATCH", { proxyId: "" }); }
      else if (v.mode === "existing") {
        if (!v.existingId) throw new Error("请选择已有代理");
        await api("/api/accounts/" + r.id, "PATCH", { proxyId: v.existingId });
      } else {
        if (!v.host || !v.port) throw new Error("请填写代理主机和端口");
        const body = { name: v.name, type: v.type, host: v.host, port: v.port, username: v.username,
          passwordMode: bound && v.mode === "edit" ? v.passwordMode : "replace", password: v.password,
          availableStatus: Number(v.availableStatus), forceProxy: v.forceProxy ? 1 : 0, accountIds: [r.id] };
        if (bound && v.mode === "edit") await api("/api/proxies/" + bound.id, "PATCH", body);
        else await api("/api/proxies", "POST", body);
      }
      toast("代理已保存", "ok"); await load();
    } });
  };
  const add = async () => {
    const v = await accountForm(); if (!v) return;
    delete v.importText;
    let created;
    try { created = await api("/api/accounts", "POST", v); }
    catch (e) { toast("账号添加失败：" + (e?.message || String(e)), "err"); return; }
    if (v.skipTest) { toast("账号已保存（已跳过连通性校验）", "ok"); await load(); await reloadAccounts(); return; }
    try {
      await api("/api/accounts/" + created.id + "/test", "POST");
      toast("账号已保存，OCI 认证校验成功", "ok");
    } catch (e) {
      toast("账号已保存，但自动校验未通过（凭证可能失效或网络异常）：" + (e?.message || String(e)), "err");
    }
    await load(); await reloadAccounts();
  };
  const edit = async (r) => { const v = await accountForm(r); if (!v) return; delete v.importText; delete v.skipTest; if (!v.privateKey) delete v.privateKey; if (!v.passphrase) delete v.passphrase; try { await api("/api/accounts/" + r.id, "PATCH", v); toast("账号已更新", "ok"); await load(); await reloadAccounts(); } catch (e) { fail(e); } };
  const clone = async (r) => {
    let regions = [];
    try { regions = ((await api("/api/accounts/" + r.id + "/regions")).items || []).map((x) => x.regionName).filter(Boolean); } catch { /* 忽略，允许手输 */ }
    await formDialog("克隆账号到其他区域", [
      { name: "region", label: "目标 Region", type: regions.length ? "select" : "text", options: regions.map((x) => [x, x]), required: true, placeholder: "如 ap-tokyo-1", hint: regions.length ? "来自租户已订阅区域" : "未能读取已订阅区域，请手动填写 Region" },
      { name: "name", label: "名称（可空）", placeholder: "留空自动生成" }], { submit: "克隆", onSubmit: async (v) => { await api("/api/accounts/" + r.id + "/clone", "POST", v); toast("已克隆", "ok"); await load(); await reloadAccounts(); } });
  };
  const compartments = async (r) => {
    const d = await api("/api/accounts/" + r.id + "/compartments");
    const list = [{ id: r.tenancy_ocid, name: "（根区间 / Tenancy）" }, ...(d.items || []).filter((c) => c.lifecycleState === "ACTIVE")];
    await formDialog("选择默认区间", [{ name: "compartmentOCID", label: "区间（Compartment）", type: "select", full: true, options: list.map((c) => [c.id, c.name + " — " + short(c.id, 10)]), value: r.compartment_ocid }], { submit: "保存", onSubmit: async (v) => { await api("/api/accounts/" + r.id, "PATCH", { compartmentOCID: v.compartmentOCID }); toast("已更新", "ok"); load(); } });
  };
  const testAll = async (ev) => {
    const b = ev?.currentTarget;
    const { items } = await api("/api/accounts");
    if (!items.length) { toast("还没有账号", "err"); return; }
    const badges = box.querySelectorAll("button.badge");
    let valid = 0; const failed = [];
    for (let i = 0; i < items.length; i++) {
      if (b) b.textContent = "测活中 " + (i + 1) + "/" + items.length;
      const badge = badges[i];
      if (badge) { badge.className = "badge testing"; badge.textContent = "测试中…"; }
      try { await api("/api/accounts/" + items[i].id + "/test", "POST"); valid++; if (badge) { badge.className = "badge ok"; badge.textContent = "有效"; } }
      catch (e) { failed.push(items[i].name); if (badge) { badge.className = "badge err"; badge.textContent = "失效"; } }
    }
    if (!failed.length) toast("测活完成：" + items.length + " 个账号全部有效", "ok");
    else toast("测活完成：有效 " + valid + " 个，失效 " + failed.length + " 个（" + failed.join("、") + "）", "err");
    await load(); await reloadAccounts();
  };
  const exportBackup = async () => {
    await formDialog("导出账号备份", [
      { name: "mode", label: "导出方式", type: "select", full: true, value: "plain", options: [["plain", "明文备份（推荐：恢复到任何面板，自动用新密钥重新加密）"], ["enc", "加密备份（恢复需与当前相同的 KEY_ENCRYPTION_SECRET）"]] },
    ], { submit: "导出", note: "导出前会逐项试解密检查，全部通过才生成文件。明文备份含明文私钥与密码，务必妥善保管、不要外传。", onSubmit: async (v) => {
      const plain = v.mode === "plain";
      const d = await api("/api/backup/export" + (plain ? "?plain=1" : ""));
      const blob = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" });
      const a = h("a", { href: URL.createObjectURL(blob), download: "ounerk-backup-" + (plain ? "plain-" : "") + new Date().toISOString().slice(0, 10) + ".json" });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      toast("备份已导出（账号 " + (d.accounts?.length || 0) + " 个）", "ok");
    } });
  };
  const importBackup = async () => {
    const i = h("input", { type: "file", accept: ".json" });
    i.onchange = act(async () => { const d = JSON.parse(await i.files[0].text());
      if (!await confirmBox("导入备份？备份中的账号/任务将合并写入面板。", { danger: false, label: "导入", hint: "明文备份会自动用当前面板密钥重新加密；加密备份需相同 KEY_ENCRYPTION_SECRET，导入前会试解密校验，密钥不匹配整份拒绝、不改动面板。任务与监控恢复后默认停用，需手动启用。" })) return;
      const r = await api("/api/backup/import", "POST", d); toast("恢复完成：" + Object.entries(r).map(([k, v]) => k + " " + v).join("、"), "ok"); await load(); await reloadAccounts(); });
    i.click();
  };
  await load();
}

/* ============================================================== 快速开机（批量开机弹窗） */
async function directBootDialog(account, onDone) {
  const base = "/api/accounts/" + account.id;
  let opt;
  try { opt = await api(base + "/launch-options"); } catch (e) { fail(e); return; }
  const shapes = [...new Set((opt.shapes || []).map((x) => x.shape))];
  const armShape = shapes.find((x) => /VM\.Standard\.A1\.Flex/i.test(x)) || "";
  const amdShape = shapes.find((x) => /VM\.Standard\.E2\.1\.Micro/i.test(x)) || "";
  let arch = armShape ? "arm" : "amd";
  const shapeOf = () => (arch === "arm" ? armShape : amdShape);
  const region = account.home_region || account.region || "";
  const ocpus = h("input", { type: "number", value: "1", min: "1", max: "2" });
  const mem = h("input", { type: "number", value: "6", min: "1", max: "12" });
  const imageSel = h("select", null);
  const login = loginConfig({}, { pwHint: "所有实例统一使用该密码，可点右侧随机生成；通过 cloud-init 设置，并写入实例标签 root-password；长度 6-64" });
  const archCards = h("div", { class: "arch-grid" });
  const syncSpec = () => { const amd = arch === "amd"; ocpus.disabled = amd; mem.disabled = amd; if (amd) { ocpus.value = "1"; mem.value = "1"; } };
  const refreshImages = async () => {
    mount(imageSel, h("option", { value: "" }, "加载中…"));
    try {
      const items = await loadUbuntuImages(base, shapeOf());
      if (!items.length) { mount(imageSel, h("option", { value: "" }, "当前架构没有兼容的 Ubuntu 镜像")); return; }
      const def = items.find((i) => i.label === "Canonical Ubuntu 22.04") || items[items.length - 1];
      mount(imageSel, items.map((i) => h("option", { value: i.id, selected: i.id === def.id }, i.label)));
    } catch (e) { mount(imageSel, h("option", { value: "" }, "加载失败：" + e.message)); }
  };
  const renderArch = () => mount(archCards,
    h("button", { type: "button", class: "arch-card" + (arch === "arm" ? " on" : ""), disabled: !armShape, onclick: () => { arch = "arm"; renderArch(); syncSpec(); refreshImages(); } },
      h("strong", null, "ARM · A1.Flex"), h("span", null, armShape ? "免费额度最多 2 OCPU / 12GB" : "当前账号不可用")),
    h("button", { type: "button", class: "arch-card" + (arch === "amd" ? " on" : ""), disabled: !amdShape, onclick: () => { arch = "amd"; renderArch(); syncSpec(); refreshImages(); } },
      h("strong", null, "AMD · E2.1.Micro"), h("span", null, amdShape ? "固定 1 OCPU / 1GB" : "当前账号不可用")));
  renderArch(); syncSpec(); refreshImages();
  const body = h("div", { class: "launch-form" },
    h("p", { class: "small muted", style: "margin-top:0" }, "为当前账号开一台免费实例（50 GB 引导卷、随机实例名）"),
    h("div", { class: "card soft" }, h("div", { class: "small muted" }, "已选配置（区域默认各配置的主区）"),
      h("div", { style: "margin-top:6px" }, h("span", { class: "chip static" }, (regionLabel(region) || region) + " " + region))),
    h("label", { class: "f" }, h("span", null, "系统镜像"), imageSel),
    h("label", { class: "f" }, h("span", null, "架构（仅免费） *"), archCards),
    h("div", { class: "fgrid" },
      h("label", { class: "f" }, h("span", null, "OCPU"), ocpus, h("span", { class: "small muted" }, "1-2")),
      h("label", { class: "f" }, h("span", null, "内存 (GB)"), mem, h("span", { class: "small muted" }, "1-12"))),
    login.el,
    h("div", { class: "notice" }, "每个配置使用其主区；网络取该区域第一个子网（公有优先），没有子网时自动创建默认网络。"));
  modal({ title: "快速开机", size: "wide launch-dialog", body, actions: [
    { label: "关闭", run: (c) => c() },
    { label: "开始开机", cls: "pri", run: async (c) => {
      const shape = shapeOf();
      if (!shape) throw new Error("当前账号没有可用的免费 Shape");
      if (!imageSel.value) throw new Error("请选择系统镜像");
      const oc = Number(ocpus.value), mm = Number(mem.value);
      if (arch === "arm" && (!(oc >= 1 && oc <= 2) || !(mm >= 1 && mm <= 12))) throw new Error("ARM 免费规格：OCPU 1-2，内存 1-12 GB");
      const cred = login.collect();
      const subs = (opt.subnets || []).filter((x) => !x.lifecycleState || x.lifecycleState === "AVAILABLE");
      const pub = subs.find((x) => !x.prohibitPublicIpOnVnic && !x.availabilityDomain) || subs.find((x) => !x.prohibitPublicIpOnVnic) || subs[0];
      let subnetId = pub?.id || "";
      if (!subnetId) {
        const r = await api(base + "/ensure-network", "POST");
        subnetId = r.subnet?.id || "";
        toast(r.created ? "已自动创建默认网络" : "已选用可用子网", "ok");
      }
      if (!subnetId) throw new Error("没有可用子网且自动创建网络失败");
      const payload = { availabilityDomain: ALL_ADS, shape, imageId: imageSel.value, subnetId,
        displayName: "ounerk-free-" + Math.random().toString(36).slice(2, 6), bootVolumeSizeInGBs: 50, assignPublicIp: true, assignIpv6: false, ...cred };
      if (arch === "arm") { payload.ocpus = oc; payload.memoryInGBs = mm; }
      try {
        await api(base + "/instances", "POST", payload);
        toast("开机请求已提交，OCI 正在创建实例", "ok");
      } catch (e) {
        if (!/capacity|outofhost|insufficientcapacity|out of host|容量不足/i.test(e?.message || String(e))) throw e;
        if (await confirmBox("当前区域容量不足（或已触发 OCI 限流）。是否转为抢机任务，容量释放后自动开机？", { danger: false, label: "转为抢机任务" })) {
          await api("/api/tasks", "POST", { accountId: account.id, taskType: "launch", name: "抢机 " + payload.displayName, payload, targetCount: 1, intervalSec: 60 });
          toast("已转为抢机任务，可在任务页查看日志", "ok");
        } else { toast("已取消，可稍后再试或改用抢机任务", "err"); return; }
      }
      c(); onDone && onDone();
    } }
  ] });
}

/* ============================================================== 开机对话框（实例页与任务页共用） */
export async function launchDialog(prefill = {}) {
  const [opt, ] = await Promise.all([api(acc() + "/launch-options")]);
  const ads = (opt.availabilityDomains || []).map((a) => a.name);
  const shapes = [...new Set((opt.shapes || []).map((s) => s.shape))].sort();
  const templateDefs = [
    {id:"arm-basic",label:"ARM 基础配置",shape:/VM\.Standard\.A1\.Flex/i,cpu:1,mem:6,disk:50},
    {id:"arm-standard",label:"ARM 标准配置",shape:/VM\.Standard\.A1\.Flex/i,cpu:2,mem:12,disk:50},
    {id:"arm-performance",label:"ARM 高性能配置",shape:/VM\.Standard\.A1\.Flex/i,cpu:4,mem:24,disk:50},
    {id:"arm-a2",label:"ARM A2",shape:/VM\.Standard\.A2\.Flex/i,cpu:4,mem:24,disk:200,paid:true,cpuRate:.014,memRate:.002},
    {id:"amd-basic",label:"AMD 基础配置",shape:/VM\.Standard\.E2\.1\.Micro/i,cpu:1,mem:1,disk:50,fixed:true},
    {id:"amd-e3",label:"AMD E3",shape:/VM\.Standard3\.Flex/i,cpu:4,mem:24,disk:50,paid:true,cpuRate:.04,memRate:.0015},
    {id:"amd-e4",label:"AMD E4",shape:/VM\.Standard\.E4\.Flex/i,cpu:4,mem:24,disk:50,paid:true,cpuRate:.025,memRate:.0015},
    {id:"amd-e5",label:"AMD E5",shape:/VM\.Standard\.E5\.Flex/i,cpu:4,mem:24,disk:50,paid:true,cpuRate:.03,memRate:.002}
  ].map(t=>({...t,shapeName:shapes.find(s=>t.shape.test(s))||""})).filter(t=>t.shapeName);
  const shapeOptionLabel = (s) => {
    const names = [["VM.Standard.A1.Flex","ARM 免费 A1 Flex"],["VM.Standard.A2.Flex","ARM A2（付费）"],["VM.Standard.E2.1.Micro","AMD 免费 E2 Micro"],["VM.Standard3.Flex","AMD E3（付费）"],["VM.Standard.E4.Flex","AMD E4（付费）"],["VM.Standard.E5.Flex","AMD E5（付费）"]];
    const match=names.find(([key])=>s.includes(key));
    return match ? match[1]+" · "+s : s;
  };
  const templatePrice = (t) => {
    if(!t.paid) return "";
    const hourly=t.cpu*t.cpuRate+t.mem*t.memRate+t.disk*.0255/744;
    return "≈ $"+hourly.toFixed(3)+"/h · ≈ $"+(hourly*744).toFixed(2)+"/月";
  };

  const subnets = opt.subnets || [];
  let bootQuota = null;
  try { bootQuota = await api(acc() + "/boot-volume-quota"); } catch { /* optional live quota */ }
  const S = {};
  const sel = (opts, val) => h("select", null, opts.map(([v, l]) => h("option", { value: v, selected: v === val }, l)));
  const inp = (v = "", type = "text", ph = "") => h("input", { type, value: v, placeholder: ph });
  const editing = !!prefill.editTaskId;
  S.mode = sel([["now", "立即创建一次"], ["task", "抢机任务（循环重试直到成功）"]], editing ? "task" : prefill.mode || "now");
  if (editing) S.mode.disabled = true;
  S.name = inp(prefill.displayName || "ounerk-" + Math.random().toString(36).slice(2, 6));
  S.ad = sel([[ALL_ADS, "全部可用域（轮询）"], ...ads.map((a) => [a, adShort(a)])], prefill.availabilityDomain || (prefill.mode === "task" ? ALL_ADS : ads[0]));
  S.shape = sel(shapes.map((s) => [s, shapeOptionLabel(s)]), prefill.shape || shapes.find((s) => /A1\.Flex/.test(s)) || shapes[0]);
  S.ocpus = inp(prefill.ocpus || 4, "number"); S.mem = inp(prefill.memoryInGBs || 24, "number");
  S.boot = inp(prefill.bootVolumeSizeInGBs || 50, "number");
  S.dayGap = inp(prefill.dayGap || "", "text", "例如 1-8，留空全天");
  S.os = sel([["Canonical Ubuntu", "Ubuntu"], ["Oracle Linux", "Oracle Linux"], ["Oracle Autonomous Linux", "Autonomous Linux"], ["CentOS", "CentOS"], ["", "全部镜像（含自定义）"]], editing ? (prefill.osName || "") : "Canonical Ubuntu");
  S.image = h("select", null);
  S.subnet = sel(subnets.map((s) => [s.id, s.displayName + " (" + s.cidrBlock + ")"]), prefill.subnetId);
  const login = loginConfig({ ...prefill, nameForKey: S.name.value }, { keepPassword: editing && !!prefill.hasRootPassword });
  S.ipv6 = h("input", { type: "checkbox" }); S.pub = h("input", { type: "checkbox" }); S.pub.checked = prefill.assignPublicIp !== false; S.ipv6.checked = !!prefill.assignIpv6;
  S.interval = inp(prefill.intervalRange || prefill.intervalSec || 60, "text", "固定 90，或区间 69-99"); S.interval.setAttribute("inputmode", "text"); S.count = inp(prefill.targetCount || 1, "number");
  S.ladder = h("input", { type: "checkbox" }); S.ladder.checked = prefill.specLadder !== false;
  const flexRows = h("div", { class: "fgrid full" });
  const taskRows = h("div", { class: "fgrid full" });
  const templateCards = h("div", { class:"boot-template-grid" });
  const renderTemplateCards = () => mount(templateCards, templateDefs.map(t => h("button", {
    type:"button",
    class:"boot-template-card"+(t.shapeName===S.shape.value&&t.cpu===Number(S.ocpus.value)&&t.mem===Number(S.mem.value)&&t.disk===Number(S.boot.value)?" selected":""),
    onclick:()=>{S.shape.value=t.shapeName;S.ocpus.value=t.cpu;S.mem.value=t.mem;S.boot.value=t.disk;refreshShape();}
  },h("strong",null,t.label),h("span",null,t.cpu+" OCPU · "+t.mem+" GB 内存 · "+t.disk+" GB 引导卷"),
    h("span",{class:t.paid?"template-paid":"template-free"},t.paid?"付费模板 · "+templatePrice(t):"免费配置"))));
  const quickSpecs = h("div", { class: "launch-presets" },
    ...[[1,6],[2,12],[4,24],[8,48]].map(([cpu,mem]) => h("button", { type:"button", class:"btn sm", onclick: () => { S.ocpus.value=cpu; S.mem.value=mem; } }, cpu + " OCPU · " + mem + " GB")));
  const lab = (t, el, cls = "") => h("label", { class: "f " + cls }, h("span", null, t), el);
  const refreshImages = async () => {
    mount(S.image, h("option", { value: "" }, "加载中…"));
    try {
      const q = new URLSearchParams();
      if (S.os.value) q.set("operatingSystem", S.os.value);
      q.set("shape", S.shape.value);
      const d = await api(acc() + "/images?" + q);
      const selectedOs = String(S.os.value || "").trim();
      const isUbuntu = /ubuntu/i.test(selectedOs);
      const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
      const latest = new Map();
      const candidates = [...(d.items || [])].sort((a, b) =>
        new Date(b.timeCreated || 0).getTime() - new Date(a.timeCreated || 0).getTime()
      );
      for (const image of candidates) {
        const officialName = String(image.displayName || "").trim();
        if (!officialName || /GPU|OKE|Cloud-Developer/i.test(officialName)) continue;
        const rawOs = String(image.operatingSystem || "").trim();
        if (selectedOs && !(isUbuntu ? /ubuntu/i.test(rawOs + " " + officialName) :
          selectedOs === "Oracle Autonomous Linux" ? /autonomous/i.test(rawOs + " " + officialName) :
          selectedOs === "CentOS" ? /centos/i.test(rawOs + " " + officialName) :
          rawOs.toLowerCase() === selectedOs.toLowerCase())) continue;

        if (isUbuntu) {
          // OCI 原始名称示例：Canonical-Ubuntu-22.04-aarch64-2026.11.05-0
          // 下拉框按官方名称展示，不显示架构构建日期和构建序号。
          const version = officialName.match(/Ubuntu[-_ ](\d{2}\.\d{2})/i)?.[1]
            || String(image.operatingSystemVersion || "").match(/^(\d{2}\.\d{2})$/)?.[1];
          if (!version || Number(version.slice(0, 2)) < 20 || Number(version.slice(0, 2)) > 26) continue;
          const minimal = /minimal/i.test(officialName);
          const armMinimal = minimal && /aarch64|arm64/i.test(officialName);
          const flavor = armMinimal ? "minimal-arm64" : minimal ? "minimal" : "standard";
          const key = version + "|" + flavor;
          if (!latest.has(key)) {
            const label = "Canonical Ubuntu " + version +
              (flavor === "minimal-arm64" ? " Minimal aarch64" : flavor === "minimal" ? " Minimal" : "");
            latest.set(key, { image, version, flavor, label });
          }
        } else {
          const version = String(image.operatingSystemVersion || "").trim();
          const key = version + "|" + officialName.replace(/-\d{4}\.\d{2}\.\d{2}-\d+$/, "");
          if (!latest.has(key)) latest.set(key, { image, version, flavor: "standard", label: officialName });
        }
      }
      const flavorOrder = { standard: 0, minimal: 1, "minimal-arm64": 2 };
      const items = [...latest.values()].sort((a, b) =>
        collator.compare(a.version, b.version) ||
        (flavorOrder[a.flavor] ?? 9) - (flavorOrder[b.flavor] ?? 9) ||
        collator.compare(a.label, b.label)
      );
      const options = items.map(({ image, label }) =>
        h("option", { value: image.id }, label)
      );
      mount(S.image, options.length ? options :
        h("option", { value: "" }, isUbuntu ? "当前 Shape 没有兼容的 Ubuntu 20.04–26.04 官方镜像" : "没有兼容镜像"));
      if (prefill.imageId && [...S.image.options].some((o) => o.value === prefill.imageId)) S.image.value = prefill.imageId;
    } catch (e) { mount(S.image, h("option", { value: "" }, "加载失败：" + e.message)); }
  };
  const refreshShape = () => { const flex = /\.Flex$/i.test(S.shape.value); flexRows.style.display = flex ? "" : "none"; refreshImages(); renderTemplateCards(); };
  let taskFields = null, submitBtn = null;
  const refreshMode = () => {
    const isTask = S.mode.value === "task";
    taskRows.style.display = isTask ? "" : "none";
    if (taskFields) taskFields.style.display = isTask ? "" : "none";
    if (submitBtn && !editing) submitBtn.textContent = isTask ? "创建抢机任务" : "提交创建";
  };
  S.shape.onchange = refreshShape; S.os.onchange = refreshImages; S.mode.onchange = refreshMode;
  mount(flexRows, lab("OCPU 数量", S.ocpus), lab("内存 GB", S.mem), h("div", { class: "launch-spec-presets" }, quickSpecs));
  mount(taskRows, lab("每日开机时段（UTC 服务器时间）", S.dayGap, "full"),
    h("label", { class: "f full" }, h("div", { class: "row" }, S.ladder, "规格阶梯：盲探时轮换小规格（4C/24G→2C/12G→1C/6G），抢到后用「配置升降」升到目标规格")));
  const netBtn = h("button", { class: "btn sm", onclick: act(async () => {
    const r = await api(acc() + "/ensure-network", "POST");
    const sn = r.subnet; mount(S.subnet, h("option", { value: sn.id }, sn.displayName + " (" + sn.cidrBlock + ")")); toast(r.created ? "已自动创建 VCN 与子网" : "已有可用公网子网", "ok");
  }) }, "没有子网？自动创建网络");
  const section = (title, hint, content) => h("section", { class: "launch-section" },
    h("div", { class: "launch-section-head" }, h("strong", null, title), hint ? h("span", { class: "small muted" }, hint) : null), content);
  const body = h("div", { class: "launch-form" },
    section("任务设置", "选择立即创建或持续重试", h("div", { class: "fgrid" },
      lab("执行模式", S.mode, "full"), lab("任务 / 实例名称", S.name), lab("可用域", S.ad),
      taskFields = h("div", { class: "fgrid full" }, h("label", { class: "f" }, h("span", null, "重试间隔（秒，≥30）"), S.interval, h("span", { class: "small muted" }, "固定值如 90，或区间如 69-99（每轮在区间内随机取值）")), lab("需要开出的数量", S.count))),
      h("div", { class: "small muted", style: "margin-top:4px" }, "可用域显示已去掉租户前缀；选择「全部可用域（轮询）」时，抢机任务会按顺序轮询该区域所有可用域，容量不足自动换下一个。")),
    section("选择实例模板", "可按需自定义 CPU、内存与引导卷容量，再设置系统镜像、数量和开机时间。", h("div", null,
      templateCards, h("div", { class:"fgrid boot-custom-shape" }, lab("Shape（可手动选择）", S.shape), h("div", { class:"full boot-disk-presets" }, h("div", { class:"small muted" }, "引导卷容量（GB） · 免费账号 200 GB 参考额度"), bootQuota ? h("div", { class:"small muted" }, "云端实时已用 "+bootQuota.usedStorageGb+" GB · 参考剩余 "+bootQuota.remainingFreeGb+" GB / 200 GB") : h("div", { class:"small muted" }, "暂时无法读取云端引导卷用量"), h("div", { class:"launch-presets" }, ...[47,50,100,150,200].map(v=>h("button",{type:"button",class:"btn sm",onclick:()=>{S.boot.value=v;renderTemplateCards();}},v+" GB"))), lab("自定义容量",S.boot)), flexRows))),
    section("抢机策略", "仅在抢机任务模式下生效；容量不足时按间隔自动重试", taskRows),
    section("操作系统与网络", "镜像必须与所选 Shape 兼容", h("div", { class: "fgrid" },
      lab("操作系统", S.os), lab("镜像版本", S.image), lab("子网", S.subnet, "full"),
      h("div", { class: "full row launch-tools" }, netBtn),
      h("label", { class: "f" }, h("div", { class: "row" }, S.pub, "分配公网 IPv4")),
      h("label", { class: "f" }, h("div", { class: "row" }, S.ipv6, "分配 IPv6")))),
    section("登录配置", "选择 root 密码或 SSH 密钥登录；root 密码已自动生成，可修改或随机生成。", login.el));
  
  renderTemplateCards(); refreshShape(); refreshMode();
  return new Promise((resolve) => {
    let done = false;
    const dlg = modal({ title: editing ? "编辑抢机任务" : prefill.mode === "task" ? "新建抢机任务" : "创建 OCI 实例", size: "wide launch-dialog", body, onClose: () => { if (!done) resolve(false); },
      actions: [{ label: "取消", run: (c) => { done = true; resolve(false); c(); } }, { label: editing ? "保存修改" : S.mode.value === "task" ? "创建抢机任务" : "提交创建", cls: "pri", run: async (c) => {
        const flex = /\.Flex$/i.test(S.shape.value);
        const cred = login.collect();
        const payload = { availabilityDomain: S.ad.value, shape: S.shape.value, imageId: S.image.value, subnetId: S.subnet.value, displayName: S.name.value.trim(),
          bootVolumeSizeInGBs: Number(S.boot.value), ...cred, dayGap: S.dayGap.value.trim(),
          assignPublicIp: S.pub.checked, assignIpv6: S.ipv6.checked, specLadder: S.ladder.checked,
          osName: S.os.value || "", osVersion: (S.image.selectedOptions?.[0]?.textContent || "").match(/(\d{2}\.\d{2})/)?.[1] || "" };
        if (!payload.displayName) throw new Error("请输入实例名称");
        if (!payload.availabilityDomain || !payload.shape) throw new Error("请选择可用域和 Shape");
        if (!payload.imageId || !payload.subnetId) throw new Error("请选择镜像与子网");
        if (Number(payload.bootVolumeSizeInGBs) < 47 || Number(payload.bootVolumeSizeInGBs) > 32768) throw new Error("启动卷容量需在 47–32768 GB 之间");
        if (payload.dayGap && !/^(?:[0-9]|1[0-9]|2[0-3])-(?:[1-9]|1[0-9]|2[0-4])$/.test(payload.dayGap)) throw new Error("每日开机时段格式应为 1-8，留空表示全天");
        if (flex) {
          payload.ocpus = Number(S.ocpus.value); payload.memoryInGBs = Number(S.mem.value);
          if (!(payload.ocpus > 0) || !(payload.memoryInGBs > 0)) throw new Error("Flex 规格的 OCPU 与内存必须大于 0");
        }
        const readInterval = () => { try { return parseIntervalInput(S.interval.value); } catch (e) { if (S.mode.value === "task" || editing) throw e; return { min: 60, max: 60, spec: "60" }; } };
        const createRetryTask = async () => { const iv = readInterval(); return api("/api/tasks", "POST", { accountId: store.accountId, taskType: "launch", name: "抢机 " + payload.displayName, payload, targetCount: Number(S.count.value) || 1, intervalSec: iv.min, intervalSpec: iv.spec }); };
        if (editing) {
          if (!Number.isInteger(Number(S.count.value)) || Number(S.count.value) < 1 || Number(S.count.value) > 100) throw new Error("目标数量需为 1–100");
          parseIntervalInput(S.interval.value);
          { const iv = parseIntervalInput(S.interval.value); await api("/api/tasks/" + prefill.editTaskId, "PATCH", { name: "抢机 " + payload.displayName, payload, targetCount: Number(S.count.value) || 1, intervalSec: iv.min, intervalSpec: iv.spec }); }
          toast("抢机任务已更新，下一轮按新配置执行", "ok");
        } else if (S.mode.value === "now") {
          try {
            await api(acc() + "/instances", "POST", payload);
            toast("OCI 已接受创建请求", "ok");
          } catch (e) {
            if (!/out of host capacity|outofhostcapacity|insufficientcapacity|capacity|容量不足/i.test(e?.message || String(e))) throw e;
            await createRetryTask();
            toast("当前 OCI 主机容量不足，已自动转为抢机任务，稍后按间隔重试", "ok");
          }
        } else {
          if (!Number.isInteger(Number(S.count.value)) || Number(S.count.value) < 1 || Number(S.count.value) > 100) throw new Error("目标数量需为 1–100");
          parseIntervalInput(S.interval.value);
          await createRetryTask();
          toast("抢机任务已创建：容量不足时会自动重试，可在任务页查看日志", "ok");
        }
        done = true; resolve(true); c();
      } }] });
    submitBtn = dlg.el.querySelector("footer .btn.pri");
    refreshMode();
  });
}

/** 预留 IP 下拉选项：["", "不绑定（刷临时 IP）"] + 已有预留 IP（标注已绑定）。 */
async function reservedIpOptions(accountId) {
  try {
    const d = await api("/api/accounts/" + accountId + "/reserved-ips");
    const items = (d.items || []).filter((i) => String(i.lifetime).toUpperCase() === "RESERVED");
    return [["", "不绑定（刷临时 IP）"], ...items.map((i) => [i.id, i.ipAddress + " · " + (i.displayName || "预留 IP") + (i.privateIpId ? "（已绑定）" : "")])];
  } catch { return [["", "不绑定（刷临时 IP）"]]; }
}

/* ============================================================== 实例 */
export async function instances(box) {
  if (!requireAccount(box)) return;
  let timer = null, alive = true;
  const load = async (quiet) => {
    if (!quiet) mount(box, h("div", { class: "empty" }, h("span", { class: "spin" })));
    let items;
    try { items = (await api(acc() + "/overview")).items; } catch (e) { mount(box, h("div", { class: "card" }, h("b", null, "无法读取实例"), h("p", null, e.message))); return; }
    if (!alive) return;
    mount(box, h("h1", null, "实例", h("button", { class: "btn pri", onclick: act(async () => { if (await launchDialog()) load(); }) }, "＋ 创建实例"), h("button", { class: "btn", onclick: () => load() }, "刷新")),
      table([
        { title: "名称", render: (r) => h("b", null, r.displayName) },
        { title: "状态", render: (r) => stateBadge(r.lifecycleState) },
        { title: "规格", render: (r) => h("span", null, r.shape, r.shapeConfig ? h("div", { class: "small muted" }, r.shapeConfig.ocpus + " OCPU / " + r.shapeConfig.memoryInGBs + " GB") : null) },
        { title: "IPv4", render: (r) => r.publicIp ? copyable(r.publicIp) : h("span", { class: "muted" }, "无公网 IP"), },
        { title: "内网 / IPv6", render: (r) => h("div", { class: "mono" }, r.privateIp || "-", r.ipv6?.length ? h("div", null, r.ipv6[0]) : null) },
        { title: "可用域", render: (r) => h("span", { class: "small" }, (r.availabilityDomain || "").split(":").pop()) },
        { title: "操作", render: (r) => h("div", { class: "row" },
          r.lifecycleState === "STOPPED" ? h("button", { class: "btn sm", onclick: act(() => power(r, "START"), { ok: "已发送开机" }) }, "开机") : h("button", { class: "btn sm", disabled: r.lifecycleState !== "RUNNING", onclick: act(() => power(r, "STOP"), { ok: "已发送关机" }) }, "关机"),
          h("button", { class: "btn sm", onclick: () => menu(r) }, "更多")) }
      ], items, { empty: "该区间没有实例。" }));
    if (items.some((i) => ["STARTING", "STOPPING", "PROVISIONING", "TERMINATING"].includes(i.lifecycleState))) timer = setTimeout(() => load(true), 8000);
  };
  const power = async (r, a) => { if (a === "STOP" && !(await confirmBox("关机「" + r.displayName + "」？"))) return; await api(acc() + "/instances/" + r.id + "/action", "POST", { action: a }); setTimeout(() => load(true), 1500); };
  const menu = (r) => {
    const item = (label, fn, cls = "") => h("button", { class: "btn " + cls, style: "justify-content:flex-start", onclick: () => { m.close(); fn(); } }, label);
    const m = modal({ title: r.displayName, body: h("div", { class: "grid", style: "grid-template-columns:repeat(auto-fill,minmax(200px,1fr))" },
      item("📋 实例详情", () => detail(r)),
      item("🔁 软重启（优雅重启）", act(async () => { if (await confirmBox("软重启「" + r.displayName + "」？系统会正常关机再开机，服务短暂中断。", { danger: false, label: "软重启" })) await power(r, "SOFTRESET"); }, { ok: "已发送" })),
      item("⚡ 强制重启", act(async () => { if (await confirmBox("强制重启相当于断电重启，可能丢失数据。继续？")) await power(r, "RESET"); })),
      item("🌍 更换 IPv4", () => changeIp(r)), item("🌐 IPv6 开关", () => ipv6(r)), item("✏️ 重命名", () => rename(r)), item("📐 调整规格", () => resize(r)),
      item("🔌 网卡 VNIC", () => vnics(r)), item("⌨️ SSH 连接", () => goSsh(r)), item("📺 VNC 控制台", () => { location.hash = "#/console?i=" + encodeURIComponent(r.id); }),
      item("🗑️ 终止实例", () => terminate(r), "dan")) });
  };
  const detail = (r) => {
    const row = (k, v) => h("div", { class: "kv-row" }, h("span", { class: "kv-k" }, k), h("span", { class: "kv-v" }, v ?? "-"));
    const rootPw = r.freeformTags?.["root-password"];
    const tags = Object.entries(r.freeformTags || {}).filter(([k]) => k !== "root-password");
    modal({ title: "实例详情 — " + r.displayName, size: "wide", body: h("div", { class: "acct-detail" },
      row("状态", r.lifecycleState), row("规格", r.shape + (r.shapeConfig ? " · " + r.shapeConfig.ocpus + " OCPU / " + r.shapeConfig.memoryInGBs + " GB" : "")),
      row("可用域", (r.availabilityDomain || "").split(":").pop()), row("故障域", r.faultDomain),
      row("公网 IPv4", r.publicIp ? copyable(r.publicIp) : "无"), row("内网 IP", r.privateIp),
      row("IPv6", r.ipv6?.length ? r.ipv6.join(", ") : "无"),
      row("创建时间", fmtTime(r.timeCreated)),
      row("实例 OCID", copyable(r.id, short(r.id, 28))),
      row("镜像 OCID", r.imageId ? copyable(r.imageId, short(r.imageId, 28)) : "-"),
      row("root 密码（标签记录）", rootPw ? copyable(rootPw, "点击复制 root 密码") : "未记录（非面板 root 密码方式创建）"),
      tags.length ? row("标签", tags.map(([k, v]) => k + "=" + v).join("；")) : null),
      actions: [{ label: "关闭", run: (c) => c() }] });
  };
  const goSsh = async (r) => {
    if (!r.publicIp) return toast("该实例没有公网 IPv4", "err");
    const v = await formDialog("保存 SSH 连接", [{ name: "name", label: "名称", value: r.displayName, required: true, hint: "留空则使用用户名与主机" }, { name: "host", label: "主机", value: r.publicIp, required: true, placeholder: "1.2.3.4 或 example.com" }, { name: "port", label: "端口", type: "number", value: 22, min: 1, max: 65535 }, { name: "username", label: "用户名", value: "ubuntu", required: true, placeholder: "root" }, { name: "authType", label: "认证", type: "select", options: [["password", "密码"], ["key", "私钥"]] }, { name: "secret", label: "密码 / 私钥内容", type: "textarea", required: true, full: true, placeholder: "密码，或粘贴 PEM 私钥（-----BEGIN … PRIVATE KEY-----）", trim: false }], { submit: "保存并打开" });
    if (!v) return;
    const body = { name: v.name, host: v.host, port: v.port, username: v.username, authType: v.authType, accountId: store.accountId, instanceId: r.id, ...(v.authType === "key" ? { privateKey: v.secret } : { password: v.secret }) };
    try { const d = await api("/api/ssh/connections", "POST", body); toast("已保存，正在打开 SSH 页面", "ok"); location.hash = "#/ssh?open=" + d.id; } catch (e) { fail(e); }
  };
  const rename = async (r) => { const v = await formDialog("重命名实例", [{ name: "displayName", label: "新名称", value: r.displayName, required: true, full: true }], { submit: "保存", size: "narrow" }); if (!v) return; try { await api(acc() + "/instances/" + r.id + "/rename", "PATCH", v); toast("已重命名", "ok"); load(true); } catch (e) { fail(e); } };
  const resize = async (r) => {
    const v = await formDialog("调整规格 — " + r.displayName, [
      { type: "note", label: "仅 Flex 规格可改 CPU/内存；运行中调整 OCI 会自动重启实例，已停止的实例保持停止。" },
      { name: "ocpus", label: "OCPU", type: "number", value: r.shapeConfig?.ocpus, min: 0 },
      { name: "memoryInGBs", label: "内存 GB", type: "number", value: r.shapeConfig?.memoryInGBs, min: 0 },
      { name: "shape", label: "目标 Shape（可空）", value: "", full: true, placeholder: "如 VM.Standard.A1.Flex（留空不改 Shape）" },
      { name: "task", label: "创建定时任务（按间隔自动重试直到成功，不先立即尝试）", type: "checkbox", full: true },
      { name: "interval", label: "任务重试间隔（秒，≥30）", type: "number", value: 60, min: 30, hint: "仅勾选创建定时任务时生效；Cron 每半分钟检查一次" }
    ], { submit: "保存" });
    if (!v) return;
    if (!v.ocpus && !v.memoryInGBs && !v.shape) return toast("至少填写 OCPU、内存或目标 Shape 之一", "err");
    const payload = { instanceId: r.id, ocpus: v.ocpus || undefined, memoryInGBs: v.memoryInGBs || undefined, shape: v.shape || undefined };
    try {
      if (v.task) { await api("/api/tasks", "POST", { accountId: store.accountId, taskType: "resize", name: "调整规格 " + r.displayName, payload, intervalSec: Math.max(30, Number(v.interval) || 60) }); toast("配置升降任务已创建", "ok"); }
      else { await api(acc() + "/instances/" + r.id + "/spec", "PATCH", payload); toast("已提交调整", "ok"); }
      load(true);
    } catch (e) { fail(e); }
  };
  const terminate = async (r) => {
    const v = await formDialog("终止实例「" + r.displayName + "」", [
      { type: "note", label: "终止后实例不可恢复；保留启动卷时数据仍在卷中（可能产生费用），不保留则启动卷一并删除。" },
      { name: "confirmName", label: "输入实例名称确认", required: true, full: true, placeholder: r.displayName },
      { name: "keep", label: "保留启动卷", type: "checkbox", value: true, full: true }], { submit: "终止实例", danger: true, size: "narrow" });
    if (!v) return; if (v.confirmName !== r.displayName) return toast("名称不匹配", "err");
    try { await api(acc() + "/instances/" + r.id + "/terminate", "POST", { confirm: true, preserveBootVolume: v.keep }); toast("已提交终止", "ok"); load(true); } catch (e) { fail(e); }
  };
  const ipv6 = async (r) => {
    const has = !!(r.ipv6 && r.ipv6.length);
    const ok = await confirmBox(has ? "关闭「" + r.displayName + "」的 IPv6？现有 IPv6 地址将被移除。" : "为「" + r.displayName + "」启用 IPv6？",
      { danger: has, label: has ? "关闭 IPv6" : "启用 IPv6", hint: has ? "" : "需要子网已开启 IPv6 且路由/安全列表已放行。" });
    if (!ok) return;
    try { const d = await api(acc() + "/instances/" + r.id + "/ipv6", "POST", { enabled: !has }); toast(!has ? "IPv6：" + (d.ipv6[0]?.ipAddress || d.ipv6[0]?.ip || "已分配") : "IPv6 已移除", "ok"); load(true); } catch (e) { fail(e); }
  };
  const changeIp = async (r) => {
    const cur = store.accounts.find((a) => a.id === store.accountId);
    const reserved = await reservedIpOptions(store.accountId);
    const v = await formDialog("更换 IPv4 — " + r.displayName, [
      { type: "note", label: "更换期间公网地址短暂不可用，SSH/网站连接可能中断；需要子网路由与安全列表已放行。" },
      { name: "mode", label: "执行方式", type: "select", options: [["now", "立即换一次（最多尝试 2 次）"], ["task", "循环任务：直到换到指定 CIDR"]] },
      { name: "cidr", label: "目标 CIDR（不选 = 任意）", type: "cidr", region: cur?.region || cur?.home_region || "", hint: "从该区域支持的网段中选择；循环任务会持续重试直到命中；也可手动添加" },
      { name: "reservedIpId", label: "改为绑定已有预留 IP", type: "select", options: reserved, full: true, hint: "选择预留 IP 后不再刷临时 IP；已绑定的会从原实例解绑迁移" },
      { name: "dnsRecord", label: "换 IP 后更新 Cloudflare DNS 记录（域名，可空）", placeholder: "如 home.example.com" }, { name: "zoneId", label: "Zone ID（可空，自动匹配）" },
      { name: "proxied", label: "DNS 开启 Cloudflare 代理", type: "checkbox" }, { name: "interval", label: "任务间隔（秒，≥30）", type: "number", value: 60, min: 30, hint: "仅循环任务模式生效" }
    ], { size: "wide", submit: "确定更换" });
    if (!v) return;
    const payload = { instanceId: r.id, cidrList: v.cidr || [], reservedIpId: v.reservedIpId || undefined, dnsRecord: v.dnsRecord || undefined, zoneId: v.zoneId || undefined, proxied: v.proxied };
    try {
      if (v.mode === "now") { const d = await api(acc() + "/instances/" + r.id + "/change-ip", "POST", { ...payload, cidrList: payload.cidrList.length ? payload.cidrList : undefined }); toast("新 IPv4：" + d.ip + (d.attempts > 1 ? "（尝试 " + d.attempts + " 次）" : ""), "ok"); load(true); }
      else { await api("/api/tasks", "POST", { accountId: store.accountId, taskType: "change-ip", name: "换 IP " + r.displayName, payload, targetCount: 1, intervalSec: Math.max(30, Number(v.interval) || 60) }); toast("换 IP 任务已创建", "ok"); }
    } catch (e) { fail(e); }
  };
  const vnics = async (r) => {
    const body = h("div", null, h("div", { class: "empty" }, h("span", { class: "spin" }), " 加载中…")); const m = modal({ title: "网卡 — " + r.displayName, size: "wide", body });
    const draw = async () => {
      const d = await api(acc() + "/instances/" + r.id + "/vnics");
      const net = await api(acc() + "/subnets").catch(() => ({ items: [] }));
      mount(body, table([{ title: "附件", render: (x) => short(x.id) }, { title: "状态", render: (x) => stateBadge(x.lifecycleState) }, { title: "VNIC", render: (x) => short(x.vnicId) }, { title: "VLAN tag", key: "vlanTag" },
        { title: "", render: (x) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("分离网卡 " + short(x.vnicId) + "？分离后该网卡的 IP 将不可用。")) { await api(acc() + "/instances/" + r.id + "/vnics/" + x.id, "DELETE"); toast("已提交分离", "ok"); draw(); } }) }, "分离") }], d.items),
        h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "btn", onclick: act(async () => {
          const o = await api(acc() + "/launch-options"); const v = await formDialog("附加网卡", [{ name: "subnetId", label: "子网", type: "select", required: true, full: true, options: o.subnets.map((s) => [s.id, s.displayName + " (" + s.cidrBlock + ")" + (s.availabilityDomain ? " · " + s.availabilityDomain.split(":").pop() : "")]) }, { name: "assignPublicIp", label: "分配公网 IP", type: "checkbox", value: true, full: true }], { submit: "附加" });
          if (v) { await api(acc() + "/instances/" + r.id + "/vnics", "POST", v); toast("已提交", "ok"); draw(); }
        }) }, "＋ 附加网卡")));
    };
    draw().catch((e) => { mount(body, h("div", { class: "empty" }, "加载失败：" + (e.message || e), h("div", null, h("button", { class: "btn", onclick: () => draw().catch(fail) }, "重试")))); });
  };
  await load();
  return () => { alive = false; clearTimeout(timer); };
}

/* ============================================================== 任务 */
const TYPE = { launch: "开机", "change-ip": "换 IPv4", "change-ipv6": "IPv6", resize: "调整规格" };

/* ============================================================== 新建换 IP 任务（任务页入口） */
export async function changeIpTaskDialog(edit = null) {
  const accountId = edit?.account_id || store.accountId;
  const ov = await api("/api/accounts/" + accountId + "/overview");
  const items = (ov.items || []).filter((i) => i.lifecycleState !== "TERMINATED");
  const p0 = edit?.payload || {};
  if (p0.instanceId && !items.some((i) => i.id === p0.instanceId)) {
    items.unshift({ id: p0.instanceId, displayName: edit?.summary?.instanceName || String(edit?.name || "").replace(/^换 IP\s+/, "") || "原实例", publicIp: null });
  }
  if (!items.length) { toast("当前账号没有可用实例", "err"); return false; }
  const cur = store.accounts.find((a) => a.id === accountId);
  const reserved = await reservedIpOptions(accountId);
  if (p0.reservedIpId && !reserved.some(([id]) => id === p0.reservedIpId)) reserved.push([p0.reservedIpId, "原预留 IP（" + short(p0.reservedIpId, 18) + "）"]);
  const v = await formDialog(edit ? "编辑换 IP 任务" : "新建换 IP 任务", [
    { type: "note", label: "更换期间公网地址短暂不可用；需要子网路由与安全列表已放行。" },
    ...(edit ? [{ name: "name", label: "任务名称", value: edit.name || "", full: true }] : []),
    { name: "instanceId", label: "实例", type: "select", value: p0.instanceId || items[0].id, options: items.map((i) => [i.id, i.displayName + (i.publicIp ? " · " + i.publicIp : " · 无公网 IP")]), full: true },
    { name: "cidr", label: "目标 CIDR（不选 = 换到任意新 IP 即算成功）", type: "cidr", value: p0.cidrList || [], region: cur?.region || cur?.home_region || "", hint: "从该区域支持的网段中选择，选了会持续重试直到命中网段；也可手动添加" },
    { name: "reservedIpId", label: "改为绑定已有预留 IP", type: "select", options: reserved, value: p0.reservedIpId || "", full: true, hint: "选择预留 IP 后不再刷临时 IP" },
    { name: "dnsRecord", label: "成功后更新 Cloudflare DNS 记录（域名，可空）", value: p0.dnsRecord || "", placeholder: "如 home.example.com" }, { name: "zoneId", label: "Zone ID（可空，自动匹配）", value: p0.zoneId || "" },
    { name: "proxied", label: "DNS 开启 Cloudflare 代理", type: "checkbox", value: !!p0.proxied },
    { name: "interval", label: "重试间隔（秒，≥30）", type: "number", value: edit?.interval_sec || 60, min: 30 }, { name: "targetCount", label: "需要成功的次数", type: "number", value: edit?.target_count || 1, min: 1 }
  ], { size: "wide", submit: edit ? "保存" : "创建任务" });
  if (!v) return false;
  const inst = items.find((i) => i.id === v.instanceId);
  // 编辑时清空字段要传空字符串覆盖旧值（undefined 会被 JSON 丢弃、旧值残留）。
  const payload = { instanceId: v.instanceId, cidrList: v.cidr || [], reservedIpId: v.reservedIpId || (edit ? "" : undefined), dnsRecord: v.dnsRecord || (edit ? "" : undefined), zoneId: v.zoneId || (edit ? "" : undefined), proxied: !!v.proxied };
  if (edit) {
    await api("/api/tasks/" + edit.id, "PATCH", { name: v.name || edit.name, payload, targetCount: Number(v.targetCount) || 1, intervalSec: Math.max(30, Number(v.interval) || 60) });
    toast("换 IP 任务已保存，下一轮按新配置执行", "ok");
  } else {
    await api("/api/tasks", "POST", { accountId, taskType: "change-ip", name: "换 IP " + (inst?.displayName || ""), payload, targetCount: Number(v.targetCount) || 1, intervalSec: Math.max(30, Number(v.interval) || 60) });
    toast("换 IP 任务已创建，可在下方查看日志", "ok");
  }
  return true;
}

/** 编辑配置升降任务（此前只能删了重建）。 */
export async function resizeTaskDialog(edit) {
  const accountId = edit.account_id;
  const ov = await api("/api/accounts/" + accountId + "/overview").catch(() => ({ items: [] }));
  const items = (ov.items || []).filter((i) => i.lifecycleState !== "TERMINATED");
  const p0 = edit.payload || {};
  if (p0.instanceId && !items.some((i) => i.id === p0.instanceId)) items.unshift({ id: p0.instanceId, displayName: edit.summary?.instanceName || "原实例" });
  if (!items.length) { toast("当前账号没有可用实例", "err"); return false; }
  const v = await formDialog("编辑配置升降任务", [
    { type: "note", label: "仅 Flex 规格可改 CPU/内存；运行中调整 OCI 会自动重启实例。任务会按间隔重试直到成功。" },
    { name: "name", label: "任务名称", value: edit.name || "", full: true },
    { name: "instanceId", label: "实例", type: "select", value: p0.instanceId || items[0].id, options: items.map((i) => [i.id, i.displayName + (i.shape ? " · " + i.shape : "")]), full: true },
    { name: "ocpus", label: "目标 OCPU", type: "number", value: p0.ocpus ?? "", min: 0 },
    { name: "memoryInGBs", label: "目标内存 GB", type: "number", value: p0.memoryInGBs ?? "", min: 0 },
    { name: "shape", label: "目标 Shape（可空）", value: p0.shape || "", full: true, placeholder: "如 VM.Standard.A1.Flex（留空不改 Shape）" },
    { name: "interval", label: "重试间隔（秒，≥30）", type: "number", value: edit.interval_sec || 60, min: 30 },
    { name: "targetCount", label: "需要成功的次数", type: "number", value: edit.target_count || 1, min: 1 }
  ], { submit: "保存" });
  if (!v) return false;
  if (!v.ocpus && !v.memoryInGBs && !v.shape) { toast("至少填写 OCPU、内存或目标 Shape 之一", "err"); return false; }
  const payload = { instanceId: v.instanceId, ocpus: v.ocpus || "", memoryInGBs: v.memoryInGBs || "", shape: v.shape || "" };
  await api("/api/tasks/" + edit.id, "PATCH", { name: v.name || edit.name, payload, targetCount: Number(v.targetCount) || 1, intervalSec: Math.max(30, Number(v.interval) || 60) });
  toast("配置升降任务已保存，下一轮按新配置执行", "ok");
  return true;
}

export async function tasks(box) {
  const PAGE_SIZE = 10;
  const TAB_ICONS = {
    launch: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h9M19 18h1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></svg>',
    change: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h13M13 3l4 4-4 4M20 17H7M11 13l-4 4 4 4"/></svg>',
    resize: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v12M7 16l-3-3M7 16l3-3M17 20V8M17 8l-3 3M17 8l3 3"/></svg>',
  };
  const TABS = [["launch", "抢机任务"], ["change", "换IP任务"], ["resize", "配置升降"]];
  const STATUS = { running: ["运行中", "ok"], paused: ["已暂停", "warn"], completed: ["已完成", "ok"], failed: ["已失败", "err"] };
  const TRASH_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7m4 4v6m4-6v6"/></svg>';
  const targetId = new URLSearchParams(location.hash.split("?")[1] || "").get("taskId");
  let alive = true, loading = false, initialized = false, loadError = "";
  let allItems = [], tab = "launch", accountFilter = "", page = 1, lastRefresh = null, targetScrolled = false, accSig = null, accOptionsSig = null;
  let pollTimer = null, lastSig = null, lastCheck = null;

  const tabOf = (r) => r.task_type === "launch" ? "launch" : r.task_type === "resize" ? "resize" : "change";
  const accountOf = (id) => store.accounts.find((a) => a.id === id);
  const pad = (n) => String(n).padStart(2, "0");
  const fmtClock = (d) => d ? pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()) : "--:--:--";
  const fmtDateTime = (sec) => { if (!sec) return "-"; const d = new Date(Number(sec) * 1000); return isNaN(d) ? "-" : d.getFullYear() + "/" + pad(d.getMonth() + 1) + "/" + pad(d.getDate()) + " " + fmtClock(d); };
  const filtered = () => allItems.filter((r) => tabOf(r) === tab && (!accountFilter || r.account_id === accountFilter));

  const accSel = h("select", { class: "task-acc-sel", onchange: (e) => { accountFilter = e.target.value; page = 1; render(); } });
  const REFRESH_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>';
  const LOG_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>';
  const refreshBtn = h("button", { class: "btn", onclick: () => load({ manual: true }) }, h("span", { class: "btn-ic", html: REFRESH_SVG }), "刷新");
  const newBtn = h("button", { class: "btn pri", onclick: act(() => onNew()) }, "＋ 新建抢机任务");
  const tabsBar = h("div", { class: "tabs task-tabs" });
  const statusLine = h("div", { class: "task-status small muted" });
  const grid = h("div", { class: "task-grid" });
  const pager = h("div", { class: "task-pager" });
  mount(box, h("h1", null, "任务管理"), h("div", { class: "page-sub" }, "抢机 / 换 IP / 实时日志"),
    h("div", { class: "task-toolbar" },
      h("label", { class: "task-acc" }, h("span", { class: "small muted" }, "OCI 配置"), accSel),
      h("span", { style: "flex:1" }), refreshBtn,
      h("button", { class: "btn", onclick: () => openLogs({ title: "实时日志", showTask: true }) }, h("span", { class: "btn-ic", html: LOG_SVG }), "实时日志"), newBtn),
    tabsBar, statusLine, grid, pager,
    h("p", { class: "muted small", style: "margin-top:14px" }, "任务由 Worker 的 Cron 调度，每半分钟检查一次到期任务，到「下次执行」时间后的半分钟内执行；本页按任务间隔自动检查，内容有变化才更新。容量不足（Out of host capacity）时按设定间隔持续重试，直到成功或手动停止。"));

  const updateRefreshBtn = () => { refreshBtn.disabled = loading; mount(refreshBtn, loading ? h("span", { class: "spin" }) : h("span", { class: "btn-ic", html: REFRESH_SVG }), loading ? "刷新中…" : "刷新"); };
  // 数据签名：覆盖卡片上会变的内容（状态/进度/尝试次数/消息/下次时间/摘要），签名不变则不重渲染。
  const sigOf = (items) => JSON.stringify(items.map((r) => [r.id, r.status, r.success_count, r.attempt_count, r.target_count, r.interval_sec, r.next_run_at, r.last_message, r.last_error, r.updated_at, JSON.stringify(r.summary || {})]).sort((x, y) => String(x[0]).localeCompare(String(y[0]))));
  // 自动检查按当前视图运行中任务的最小间隔排程：用户设多少秒就每多少秒检查一次，内容变化才重渲染卡片。
  const pollInterval = () => { const ivs = filtered().filter((r) => r.status === "running").map((r) => Number(r.interval_sec) || 0).filter((v) => v > 0); return ivs.length ? Math.max(30, Math.min(...ivs)) : 0; };
  const schedulePoll = () => {
    clearTimeout(pollTimer);
    if (!alive) return;
    const iv = pollInterval();
    if (!iv) return;
    pollTimer = setTimeout(() => { if (document.hidden) schedulePoll(); else load({ poll: true }); }, iv * 1000);
  };
  const onVisible = () => { if (alive && !document.hidden && pollInterval() > 0) load({ poll: true }); };
  document.addEventListener("visibilitychange", onVisible);
  const load = async ({ manual = false, poll = false } = {}) => {
    if (!alive || loading) return false; // 防并发重入：进行中时重复触发直接跳过
    loading = true; if (!poll) updateRefreshBtn();
    try {
      const [t, a] = await Promise.all([api("/api/tasks"), api("/api/accounts").catch(() => null)]);
      if (!alive) return false;
      const items = t.items || [];
      let accChanged = false;
      if (a?.items) {
        const sig = a.items.map((x) => x.id + "|" + x.name + "|" + (x.region || "")).join(",");
        if (sig !== accSig) { accSig = sig; accChanged = true; store.accounts = a.items; window.__refreshAccountSelect?.(); }
      }
      lastCheck = new Date();
      const sig = sigOf(items);
      if (poll && initialized && !accChanged && sig === lastSig) { renderStatus(); return true; } // 内容没变：只更新检查时间，不重渲染卡片
      lastSig = sig;
      allItems = items;
      lastRefresh = new Date(); loadError = "";
      if (!initialized) { initState(); initialized = true; }
      render();
      if (manual) toast("已刷新", "ok");
      return true;
    } catch (e) {
      if (alive) { loadError = e?.message || String(e); if (!poll) toast("刷新失败：" + loadError, "err"); if (!initialized) render(); }
      return false; // 失败保留现有列表，不清空
    } finally { loading = false; if (alive) { updateRefreshBtn(); schedulePoll(); } }
  };
  const initState = () => {
    accountFilter = store.accounts.some((a) => a.id === store.accountId) ? store.accountId : "";
    const target = targetId ? allItems.find((r) => r.id === targetId) : null;
    if (target) {
      tab = tabOf(target); accountFilter = store.accounts.some((a) => a.id === target.account_id) ? target.account_id : "";
      const idx = filtered().findIndex((r) => r.id === targetId);
      if (idx >= 0) page = Math.floor(idx / PAGE_SIZE) + 1;
    }
  };
  const onNew = async () => {
    if (tab === "resize") { if (accountFilter) { store.accountId = accountFilter; reloadAccounts(); } location.hash = "#/instances"; return; }
    const target = accountFilter || store.accountId;
    if (!target) return toast("请先选择账号", "err");
    if (store.accountId !== target) { store.accountId = target; reloadAccounts(); }
    if (tab === "launch") { if (await launchDialog({ mode: "task" })) load(); }
    else if (await changeIpTaskDialog()) load();
  };

  const card = (r) => {
    const s = r.summary || {};
    const acc = accountOf(r.account_id);
    const [stLabel, stKind] = STATUS[r.status] || [r.status || "-", ""];
    const isLaunch = r.task_type === "launch";
    const total = Math.max(0, Number(r.target_count) || 0), done = Math.max(0, Number(r.success_count) || 0);
    const pct = total > 0 ? Math.min(100, Math.round(done / total * 100)) : 0;
    const progKind = (r.status === "completed" || (total > 0 && done >= total)) ? "ok" : r.status === "failed" ? "err" : r.status === "paused" ? "warn" : "";
    const instanceLabel = s.instanceName || (s.instanceId ? short(s.instanceId, 10) : "");
    const metaParts = [acc?.name || short(r.account_id), acc ? (regionLabel(acc.home_region || acc.region) || acc.region) : "", isLaunch ? (s.shape || "") : (instanceLabel || TYPE[r.task_type] || r.task_type)].filter(Boolean);
    const specText = () => {
      if (isLaunch) {
        if (/E2\.1\.Micro/i.test(s.shape || "")) return "1C / 1G";
        if (s.ocpus != null || s.memoryInGBs != null) return (s.ocpus ?? "-") + "C / " + (s.memoryInGBs ?? "-") + "G";
        return s.shape ? short(s.shape, 22) : "规格未知";
      }
      if (r.task_type === "resize") {
        if (s.ocpus != null || s.memoryInGBs != null) return "新规格 " + (s.ocpus ?? "-") + "C / " + (s.memoryInGBs ?? "-") + "G";
        return s.shape ? "新规格 " + short(s.shape, 20) : "规格不变";
      }
      if (r.task_type === "change-ipv6") return "IPv6 " + (s.enabled === false ? "停用" : "启用");
      if (s.hasReservedIp) return "绑定预留 IP";
      return s.cidrList?.length ? "目标网段 " + s.cidrList.length + " 段" : "任意新 IP";
    };
    const chips = [h("span", { class: "task-chip", title: s.shape || "" }, specText())];
    if (isLaunch) {
      if (s.bootVolumeSizeInGBs != null) chips.push(h("span", { class: "task-chip" }, "磁盘 " + s.bootVolumeSizeInGBs + "G"));
      chips.push(h("span", { class: "task-chip" }, "可用域 " + (!s.availabilityDomain || s.availabilityDomain === ALL_ADS ? "全部（轮询）" : adShort(s.availabilityDomain))));
    }
    chips.push(h("span", { class: "task-chip" }, "间隔 " + (r.intervalSpec || r.interval_sec) + "s"));
    chips.push(h("span", { class: "task-chip" }, "尝试 " + (r.attempt_count || 0) + " 次"));
    chips.push(h("span", { class: "task-chip" }, isLaunch ? (s.loginMethod === "root" ? "root 密码" : s.loginMethod === "ssh" ? "SSH 密钥" : "登录方式未记录") : (TYPE[r.task_type] || r.task_type)));
    if (isLaunch && s.specLadder) chips.push(h("span", { class: "task-chip" }, "规格阶梯"));
    if (r.task_type === "change-ip" && s.cidrList?.length) chips.push(h("span", { class: "task-chip", title: s.cidrList.join("\n") }, s.cidrList[0] + (s.cidrList.length > 1 ? " 等" : "")));
    if (r.task_type === "change-ip" && s.dnsRecord) chips.push(h("span", { class: "task-chip" }, "DNS " + s.dnsRecord));
    const msg = r.last_error || r.last_message || "";
    return h("div", { class: "card task-card" + (r.id === targetId ? " task-highlight" : ""), id: "task-target-" + r.id },
      h("div", { class: "task-card-head" },
        h("div", { class: "task-title" },
          h("span", { class: "task-name", title: r.name }, r.name),
          r.created_at ? h("span", { class: "task-created" }, "创建时间:" + fmtDateTime(r.created_at)) : null),
        badge(stLabel, (stKind ? stKind + " " : "") + "task-status-badge")),
      h("div", { class: "task-meta", title: metaParts.join(" · ") }, metaParts.join(" · ")),
      h("div", { class: "task-progress-wrap" },
        h("div", { class: "task-progress-row" }, h("span", null, (isLaunch ? "已开机 " : "已完成 ") + done + "/" + total), h("span", { class: "task-pct" }, pct + "%")),
        h("div", { class: "task-progress " + progKind }, h("i", { style: "width:" + pct + "%" }))),
      h("div", { class: "task-chips" }, chips),
      h("div", { class: "task-msg" + (r.last_error ? " err" : ""), title: msg }, msg ? short(msg, 140) : "暂无消息"),
      r.status === "running" ? h("div", { class: "task-next" }, h("span", { class: "task-next-label" }, "下次执行"), h("span", { class: "task-next-time" }, fmtDateTime(r.next_run_at))) : null,
      h("div", { class: "task-actions" },
        h("button", { class: "btn sm pri", onclick: act(async () => {
          const r0 = await api("/api/tasks/" + r.id + "/run", "POST", {});
          if (r0.throttled) {
            const ok = await confirmBox("限流恢复中，距可重试还有约 " + r0.retryAfterSec + " 秒。立即执行会延长限流，仍要执行？", { label: "仍要执行" });
            if (!ok) return;
            await api("/api/tasks/" + r.id + "/run", "POST", { force: true });
          }
          toast("已排队，下一轮 Cron 执行", "ok"); load();
        }) }, "立即执行"),
        h("button", { class: "btn sm", onclick: () => openLogs({ title: "任务日志 — " + r.name, taskId: r.id }) }, "日志"),
        r.status === "running"
          ? h("button", { class: "btn sm", onclick: act(async () => { await api("/api/tasks/" + r.id, "PATCH", { status: "paused" }); toast("已暂停", "ok"); load(); }) }, "暂停")
          : h("button", { class: "btn sm", disabled: r.status === "completed", onclick: act(async () => { await api("/api/tasks/" + r.id, "PATCH", { status: "running" }); await api("/api/tasks/" + r.id + "/run", "POST"); toast("已恢复", "ok"); load(); }) }, "恢复"),
        (isLaunch || r.task_type === "change-ip" || r.task_type === "resize") ? h("button", { class: "btn sm", onclick: act(async () => {
          const d = await api("/api/tasks/" + r.id);
          store.accountId = r.account_id; reloadAccounts();
          if (isLaunch) { if (await launchDialog({ mode: "task", editTaskId: r.id, ...(d.item.payload || {}), hasRootPassword: d.item.hasRootPassword, intervalSec: r.interval_sec, targetCount: r.target_count })) load(); }
          else if (r.task_type === "resize") { if (await resizeTaskDialog({ ...d.item, summary: r.summary })) load(); }
          else if (await changeIpTaskDialog({ ...d.item, summary: r.summary })) load();
        }) }, "编辑") : null,
        h("button", { class: "btn sm dan task-del", title: "删除任务", "aria-label": "删除任务", html: TRASH_SVG, onclick: act(async () => { if (await confirmBox("删除任务「" + r.name + "」？")) { await api("/api/tasks/" + r.id, "DELETE"); toast("已删除", "ok"); load(); } }) })));
  };

  const emptyText = () => {
    const scope = accountFilter ? "该账号下" : "";
    return tab === "launch" ? scope + "暂无抢机任务，点击「新建抢机任务」开始。"
      : tab === "change" ? scope + "暂无换 IP 任务，点击「新建换 IP 任务」开始。"
      : scope + "暂无配置升降任务，可在实例页「调整规格」时勾选创建循环任务。";
  };
  const renderStatus = () => {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    const p = Math.min(Math.max(1, page), pages);
    const runningOnPage = list.slice((p - 1) * PAGE_SIZE, p * PAGE_SIZE).filter((r) => r.status === "running").length;
    const iv = pollInterval();
    statusLine.textContent = !initialized ? (loadError ? "加载失败：" + loadError : "加载中…")
      : "本页 " + runningOnPage + " 个运行中 · 共 " + list.length + " 个任务 · " + (iv > 0 ? "每 " + iv + "s 自动检查 · " : "无运行中任务 · ") + "上次检查 " + fmtClock(lastCheck || lastRefresh);
  };
  const render = () => {
    // 账号列表未变化时不重建下拉选项，避免刷新时打断正在打开的下拉框。
    const optSig = store.accounts.map((a) => a.id + "|" + a.name + "|" + (a.region || "")).join(",");
    if (optSig !== accOptionsSig) {
      accOptionsSig = optSig;
      mount(accSel, h("option", { value: "" }, "全部账号"),
        store.accounts.map((a) => h("option", { value: a.id }, a.name + " · " + (regionLabel(a.home_region || a.region) || a.region || ""))));
    }
    accSel.value = accountFilter;
    mount(tabsBar, TABS.map(([k, l]) => h("button", { class: k === tab ? "on" : "", onclick: () => { if (tab !== k) { tab = k; page = 1; render(); } } }, h("span", { class: "tab-ic", html: TAB_ICONS[k] }), l)));
    newBtn.textContent = tab === "launch" ? "＋ 新建抢机任务" : tab === "change" ? "＋ 新建换 IP 任务" : "去实例页调整规格";
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (page > pages) page = pages;
    if (page < 1) page = 1;
    const pageItems = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    renderStatus();
    if (!initialized && loadError) mount(grid, h("div", { class: "card empty" }, "任务加载失败：" + loadError, h("div", { style: "margin-top:10px" }, h("button", { class: "btn", onclick: () => load({ manual: true }) }, "重试"))));
    else if (!initialized) mount(grid, h("div", { class: "empty" }, h("span", { class: "spin" })));
    else if (!pageItems.length) mount(grid, h("div", { class: "card empty" }, emptyText()));
    else mount(grid, pageItems.map(card));
    if (list.length) mount(pager, h("span", { class: "small muted" }, "共 " + list.length + " 个任务 · " + PAGE_SIZE + "/页"),
      h("button", { class: "btn sm", disabled: page <= 1, onclick: () => { page--; render(); } }, "上一页"),
      h("span", { class: "small muted" }, "第 " + page + "/" + pages + " 页"),
      h("button", { class: "btn sm", disabled: page >= pages, onclick: () => { page++; render(); } }, "下一页"));
    else mount(pager);
    if (targetId && !targetScrolled) {
      const el = document.getElementById("task-target-" + targetId);
      if (el) { targetScrolled = true; el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    }
    schedulePoll(); // 页签/筛选变化后按新视图的运行间隔重新排程
  };

  const openLogs = ({ title, taskId = "", showTask = false }) => {
    const pre = h("div", { class: "logbox" });
    const waiting = h("div", null, "等待日志…"); pre.append(waiting);
    let after = 0, stop = false, paused = false, fetching = false, logTimer = null;
    const pauseBtn = h("button", { class: "btn sm", onclick: () => { paused = !paused; pauseBtn.textContent = paused ? "继续" : "暂停"; if (!paused) tick(); } }, "暂停");
    const body = h("div", null, h("div", { class: "row", style: "margin-bottom:8px" }, pauseBtn, h("span", { class: "small muted" }, (showTask ? "全部任务日志" : "单任务日志") + " · 每 2.5 秒刷新")), pre);
    modal({ title, size: "wide", body, onClose: () => { stop = true; clearTimeout(logTimer); } });
    const nameOf = (id) => allItems.find((x) => x.id === id)?.name || (id ? short(id, 8) : "系统");
    const tick = async () => {
      if (stop || paused || fetching) return;
      fetching = true;
      try {
        const d = await api("/api/logs/tail?after=" + after + (taskId ? "&taskId=" + encodeURIComponent(taskId) : ""));
        const items = d.items || [];
        if (items.length) waiting.remove();
        for (const l of items) {
          after = Math.max(after, l.id);
          pre.append(h("div", { class: l.level === "error" ? "e" : l.level === "warn" ? "w" : l.level === "success" ? "s" : "" },
            fmtTime(l.created_at) + "  [" + l.level + "]" + (showTask ? " [" + nameOf(l.task_id) + "]" : "") + "  " + l.message + (l.detail ? "  " + String(l.detail).slice(0, 200) : "")));
        }
        while (pre.childNodes.length > 600) pre.firstChild.remove();
        if (items.length) pre.scrollTop = pre.scrollHeight;
      } catch { /* 忽略单次失败，下一轮继续 */ }
      fetching = false;
      if (!stop && !paused) { clearTimeout(logTimer); logTimer = setTimeout(tick, 2500); }
    };
    tick();
  };

  render();
  await load();
  return () => { alive = false; clearTimeout(pollTimer); document.removeEventListener("visibilitychange", onVisible); };
}
