import { api, h, mount, store, toast, fail, act } from "./core.js";
import * as P1 from "./pages-core.js";
import * as P2 from "./pages-infra.js";
import * as P3 from "./pages-tools.js";

const NAV = [
  ["概览", [["dashboard", "🏠", "仪表盘", P1.dashboard], ["accounts", "🔑", "OCI 账号", P1.accounts]]],
  ["计算", [["instances", "🖥️", "实例", P1.instances], ["tasks", "⏱️", "开机 / 换 IP 任务", P1.tasks]]],
  ["资源", [["network", "🌐", "网络", P2.network], ["storage", "💾", "存储卷", P2.storage], ["ips", "📌", "预留 IP", P2.reservedIps], ["objects", "📦", "对象存储", P2.objects]]],
  ["运维", [["ssh", "⌨️", "SSH / SFTP", P3.ssh], ["console", "📺", "VNC / 串行控制台", P3.consolePage], ["dns", "☁️", "Cloudflare DNS", P3.dns]]],
  ["统计", [["traffic", "📈", "流量统计", P2.traffic], ["cost", "💰", "费用分析", P2.cost], ["quotas", "📊", "配额", P2.quotas], ["tenant", "👥", "租户 / IAM", P2.tenant]]],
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

function layout() {
  const navSections = new Map();
  const navNodes = NAV.map(([g, items]) => {
    const links = h("div", { class: "nav-items" }, items.map(([k, ic, l]) => h("a", { href: "#/" + k, "data-k": k, title: l, onclick: () => side.classList.remove("open") }, h("span", { class: "nav-icon" }, ic), h("span", { class: "nav-label" }, l))));
    const groupIcons = {
      "概览": '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14.172 7.878 8 2.52 1.828 7.878l-.656-.756 6.5-5.641h.656l6.5 5.641-.656.756Z"/><path fill-rule="evenodd" d="M4 8.101V13h2.125V9.759l.5-.5h2.75l.5.5V13H12V8.101h1V13.5l-.5.5h-9l-.5-.5V8.101h1ZM8.875 13h-1.75v-2.741h1.75V13Z"/></svg>',
      "计算": '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="M5 13L7 11H58L60 13V45L58 47H33.998V52H45.542V56H18.458V52H29.998V47H7L5 45V13ZM56 43H9V15H56V43Z"/></svg>',
      "资源": '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill-rule="evenodd"><path d="M1.5 3l.5-.5h4.75l.419.227.852 1.306H14l.5.5V13l-.5.5H2l-.5-.5V3zm1 .5v9h11V5.033H7.75l-.419-.227L6.48 3.5H2.5z"/><path d="M14 8H2V7h12v1z"/></g></svg>',
      "统计": '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7.75 13A4.749 4.749 0 016.5 3.67V2.638A5.75 5.75 0 1013.363 9.5H12.33A4.769 4.769 0 017.75 13z"/><path d="M8 1.5l-.5.5v6l.5.5h6l.5-.5A6.508 6.508 0 008 1.5zm.5 6V2.522A5.51 5.51 0 0113.478 7.5H8.5z"/></svg>',
      "运维": "⚒",
      "系统": "⚙"
    };
    const header = h("button", { type: "button", class: "grp", title: g, "aria-label": g, "aria-expanded": "false", onclick: () => setNavGroup(activeNavGroup === g ? null : g) }, h("span", { class: "nav-group-left" }, h("span", { class: "nav-group-icon", html: groupIcons[g] || "•" }), h("span", { class: "nav-group-label" }, g)), h("span", { class: "nav-group-chevron" }, "›"));
    const section = h("div", { class: "nav-section" }, header, links);
    navSections.set(g, { section, header, links });
    return section;
  });
  const side = h("nav", { class: "side" }, h("div", { class: "brand" }, h("i", null, "O"), h("span", { class: "brand-label" }, "Ounerk"), h("button", { type:"button", class:"side-collapse-btn", title:"折叠菜单", "aria-label":"折叠菜单" }, "‹")), navNodes);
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
  // Measure every submenu group while visible, then apply the longest group's width globally.
  const navWidths = [...navSections.values()].map(({ links }) => {
    const wasHidden = links.hidden;
    links.hidden = false;
    links.style.position = "absolute";
    links.style.visibility = "hidden";
    const width = links.scrollWidth;
    links.style.position = "";
    links.style.visibility = "";
    links.hidden = wasHidden;
    return width;
  });
  const submenuWidth = Math.max(0, ...navWidths);
  side.style.setProperty("--submenu-width", submenuWidth + "px");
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
    if (!h0.panelPasswordConfigured || !h0.sessionSecretReady || !h0.encryptionSecretReady || !h0.secretsDistinct) {
      mount(root, h("div", { class: "login" }, h("div", { class: "card" }, h("h1", null, "需要配置 Secrets"),
        h("p", null, "请在 Cloudflare 控制台 → Workers → ounerk → Settings → Variables and Secrets 中，以 Secret 类型设置："),
        h("p", { class: "mono" }, "PANEL_PASSWORD\nSESSION_SECRET（≥32 位随机）\nKEY_ENCRYPTION_SECRET（≥32 位随机，且与 SESSION_SECRET 不同）"),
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
