import { api, h, mount, store, toast, fail, act } from "./core.js";
import * as P1 from "./pages-core.js";
import * as P2 from "./pages-infra.js";
import * as P3 from "./pages-tools.js";
import * as P4 from "./pages-stats.js";

const NAV = [
  ["概览", [["dashboard", "🏠", "仪表盘", P1.dashboard], ["accounts", "🔑", "OCI 账号", P1.accounts]]],
  ["计算", [["instances", "🖥️", "实例", P1.instances], ["tasks", "⏱️", "开机 / 换 IP 任务", P1.tasks]]],
  ["资源", [["network", "🌐", "网络", P2.network], ["storage", "💾", "存储卷", P2.storage], ["ips", "📌", "预留 IP", P2.reservedIps], ["objects", "📦", "对象存储", P2.objects]]],
  ["运维", [["ssh", "⌨️", "SSH / SFTP", P3.ssh], ["console", "📺", "VNC / 串行控制台", P3.consolePage], ["dns", "☁️", "Cloudflare DNS", P3.dns]]],
  ["统计", [["traffic", "📈", "流量统计", P4.traffic], ["cost", "💰", "费用分析", P4.cost], ["quotas", "📊", "配额", P2.quotas], ["tenant", "👥", "租户 / IAM", P2.tenant]]],
  ["系统", [["monitor", "🔔", "监控", P3.monitor], ["logs", "📜", "日志", P3.logs], ["settings", "⚙️", "系统设置", P3.settings]]]
];
const ROUTES = Object.fromEntries(NAV.flatMap(([, items]) => items.map(([k, , l, fn]) => [k, { label: l, fn }])));

const root = document.getElementById("root");
let cleanup = null;
let activeNavGroup = "概览";
let setNavGroup = () => {};

function loginView() {
  const pw = h("input", { type: "password", placeholder: "面板密码", autocomplete: "current-password", autofocus: true });
  const code = h("input", { inputmode: "numeric", placeholder: "TOTP 验证码（未开启可留空）", autocomplete: "one-time-code", maxlength: "8" });
  const submit = act(async () => {
    await api("/api/auth/login", "POST", { password: pw.value, code: code.value.trim() });
    boot();
  });
  const onEnter = (e) => { if (e.key === "Enter") submit({ currentTarget: null }); };
  pw.addEventListener("keydown", onEnter); code.addEventListener("keydown", onEnter);
  mount(root, h("div", { class: "login" }, h("div", { class: "card" },
    h("div", { class: "brand" }, h("i", null, "O"), "Ounerk"),
    h("p", { class: "muted small" }, "Oracle Cloud 管理面板 · Cloudflare Workers"),
    h("label", { class: "f" }, h("span", null, "密码"), pw),
    h("label", { class: "f" }, h("span", null, "二步验证"), code),
    h("button", { class: "btn pri", style: "width:100%;justify-content:center", onclick: submit }, "登录"))));
}

async function loadAccounts() {
  try { store.accounts = (await api("/api/accounts")).items || []; } catch { store.accounts = []; }
  if (!store.accounts.find((a) => a.id === store.accountId)) store.accountId = store.accounts[0]?.id || "";
}


// 统一线性图标（24x24，描边风格），不依赖系统 emoji 字体；收起态与展开态共用。
const IC = {
  gServer: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  gDb: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  gTerm: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3M12 15h5"/>',
  gChart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  gSliders: '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  home: '<path d="M3 11.5 12 4l9 7.5M5 10v10h14V10M10 20v-6h4v6"/>',
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  accounts: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.8 12.2 21 2M16 7l3 3M14 9l2 2"/>',
  instances: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  tasks: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  network: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  storage: '<path d="M3 14h18M5 14l2-8h10l2 8v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M7 17h.01M11 17h.01"/>',
  ips: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  objects: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  ssh: '<path d="M7 7h13M16 3l4 4-4 4M17 17H4M8 13l-4 4 4 4"/>',
  console: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  dns: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z"/>',
  traffic: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  cost: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9a3 3 0 0 0-2.8-1.5c-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2a3.2 3.2 0 0 1-3-1.6M12 6v1.5M12 16.5V18"/>',
  quotas: '<path d="M4.5 18a9 9 0 1 1 15 0"/><path d="M12 14l4-5"/><circle cx="12" cy="14" r="1.3"/>',
  tenant: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3a6.5 6.5 0 0 1 3.5 5.7"/>',
  monitor: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 21a2 2 0 0 0 3.4 0"/>',
  logs: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h8M8 9h2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  "g:概览": "home", "g:计算": "gServer", "g:资源": "gDb", "g:运维": "gTerm", "g:统计": "gChart", "g:系统": "gSliders"
};
const svgIcon = (key) => {
  const d = IC[key]; const body = IC[d] || d || IC.dashboard;
  return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + body + "</svg>";
};

function layout() {
  const navSections = new Map();
  const navNodes = NAV.map(([g, items]) => {
    const links = h("div", { class: "nav-items" }, items.map(([k, ic, l]) => h("a", { href: "#/" + k, "data-k": k, title: l, onclick: () => side.classList.remove("open") }, h("span", { class: "nav-icon", html: svgIcon(k) }), h("span", { class: "nav-label" }, l))));
    const header = h("button", { type: "button", class: "grp", title: g, "aria-label": g, "aria-expanded": "false", onclick: () => setNavGroup(activeNavGroup === g ? null : g) }, h("span", { class: "nav-group-left" }, h("span", { class: "nav-group-icon", html: svgIcon("g:" + g) }), h("span", { class: "nav-group-label" }, g)), h("span", { class: "nav-group-chevron" }, "›"));
    const section = h("div", { class: "nav-section" }, header, links);
    navSections.set(g, { section, header, links });
    return section;
  });
  const navGroups = h("div", { class: "nav-groups" }, navNodes);
  const side = h("nav", { class: "side" }, h("div", { class: "brand" }, h("i", null, "O"), h("span", { class: "brand-label" }, "Ounerk"), h("button", { type:"button", class:"side-collapse-btn", title:"折叠菜单", "aria-label":"折叠菜单" }, "‹")), navGroups);
  const initialKey = (location.hash.replace(/^#\//, "").split("?")[0]) || "dashboard";
  activeNavGroup = NAV.find(([, items]) => items.some(([key]) => key === initialKey))?.[0] || "概览";
  setNavGroup = (group) => {
    activeNavGroup = group;
    navSections.forEach(({ section, header, links }, name) => {
      const expanded = name === group;
      section.classList.toggle("expanded", expanded);
      header.setAttribute("aria-expanded", String(expanded));
      links.hidden = !expanded;
    });
  };
  setNavGroup(activeNavGroup);
  const collapsed = localStorage.getItem("ounerk.sidebar.collapsed") === "1";
  const layoutRoot = h("div", { class: "layout" + (collapsed ? " sidebar-collapsed" : "") });
  const sel = h("select", { title: "当前 OCI 账号", onchange: (e) => { store.accountId = e.target.value; route(); } });
  const fillSel = () => mount(sel, store.accounts.length ? store.accounts.map((a) => h("option", { value: a.id, selected: a.id === store.accountId }, a.name + " · " + a.region)) : h("option", { value: "" }, "（尚无账号）"));
  fillSel();
  let toggle;
  const sideToggle = side.querySelector(".side-collapse-btn");
  const applySidebarState = (value) => {
    const isCollapsed = !!value;
    layoutRoot.classList.toggle("sidebar-collapsed", isCollapsed);
    side.classList.toggle("collapsed", isCollapsed);
    layoutRoot.style.gridTemplateColumns = isCollapsed ? "68px minmax(0, 1fr)" : "216px minmax(0, 1fr)";
    side.querySelectorAll(".brand-label,.nav-group-label,.nav-label").forEach((el) => { el.hidden = isCollapsed; });
    side.querySelectorAll("a").forEach((el) => {
      el.style.justifyContent = isCollapsed ? "center" : "";
      el.style.padding = isCollapsed ? "10px 6px" : "";
      el.title = el.querySelector(".nav-label")?.textContent || el.title;
    });
    side.querySelectorAll(".nav-icon").forEach((el) => {
      el.style.width = isCollapsed ? "100%" : "";
      el.style.textAlign = isCollapsed ? "center" : "";
    });
    localStorage.setItem("ounerk.sidebar.collapsed", isCollapsed ? "1" : "0");
    sideToggle.textContent = isCollapsed ? "›" : "‹";
    sideToggle.title = isCollapsed ? "展开菜单" : "折叠菜单";
    sideToggle.setAttribute("aria-label", sideToggle.title);
    if (toggle) {
      toggle.textContent = isCollapsed ? "展开菜单" : "收起菜单";
      toggle.title = isCollapsed ? "展开侧栏" : "折叠侧栏";
      toggle.setAttribute("aria-expanded", String(!isCollapsed));
    }
  };
  toggle = h("button", { type: "button", class: "btn sidebar-toggle", title: collapsed ? "展开侧栏" : "折叠侧栏", "aria-expanded": String(!collapsed) }, collapsed ? "展开菜单" : "收起菜单");
  toggle.addEventListener("click", () => applySidebarState(!layoutRoot.classList.contains("sidebar-collapsed")));
  sideToggle.addEventListener("click", () => applySidebarState(!layoutRoot.classList.contains("sidebar-collapsed")));
  const top = h("div", { class: "top" },
    h("button", { class: "btn menu-btn", onclick: () => side.classList.toggle("open") }, "☰"),
    toggle, sel, h("span", { class: "sp" }),
    h("button", { class: "btn sm", onclick: () => location.reload() }, "刷新"),
    h("button", { class: "btn sm", onclick: act(async () => { await api("/api/auth/logout", "POST"); location.reload(); }) }, "退出"));
  const page = h("div", { class: "page", id: "page" });
  mount(layoutRoot, side, h("div", { class: "main" }, top, page));
  mount(root, layoutRoot);
  applySidebarState(collapsed);
  window.__refreshAccountSelect = () => fillSel();
}
async function route() {
  if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
  const key = (location.hash.replace(/^#\//, "").split("?")[0]) || "dashboard";
  const r = ROUTES[key] || ROUTES.dashboard;
  const activeGroup = NAV.find(([, items]) => items.some(([itemKey]) => itemKey === key))?.[0] || "概览";
  setNavGroup(activeGroup);
  document.querySelectorAll(".side a").forEach((a) => a.classList.toggle("on", a.dataset.k === (ROUTES[key] ? key : "dashboard")));
  const box = document.getElementById("page");
  mount(box, h("div", { class: "empty" }, h("span", { class: "spin" })));
  try { cleanup = (await r.fn(box)) || null; } catch (e) { mount(box, h("div", { class: "card" }, h("b", null, "加载失败"), h("p", null, e.message))); }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
window.__route = route;

async function boot() {
  try {
    const h0 = await fetch("/api/health").then((r) => r.json());
    if (!h0.encryptionSecretReady) {
      mount(root, h("div", { class: "login" }, h("div", { class: "card" }, h("h1", null, "需要配置加密密钥"),
        h("p", null, "请在 Cloudflare 控制台 → Workers → ounerk → Settings → Variables and Secrets 中，以 Secret 类型设置："),
        h("p", { class: "mono" }, "KEY_ENCRYPTION_SECRET（必填；更换后已录入的 OCI 私钥 / Token 需重新添加）"),
        h("p", { class: "small muted" }, "PANEL_PASSWORD 可不设（自动生成初始密码到 Worker 日志，也可在面板内修改）；SESSION_SECRET 可不设（由面板密码自动派生）。"),
        h("button", { class: "btn", onclick: () => location.reload() }, "已配置，重试"))));
      return;
    }
    await api("/api/auth/me");
  } catch { loginView(); return; }
  await loadAccounts();
  layout();
  route();
}
boot();
window.__reloadAccounts = async () => { await loadAccounts(); window.__refreshAccountSelect?.(); };
export { toast, fail };
