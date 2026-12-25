// Ounerk 前端核心：API、DOM 构造、弹窗、表单、表格。无构建步骤，原生 ES Module。
export const store = {
  get accountId() { return localStorage.getItem("ounerk.account") || ""; },
  set accountId(v) { localStorage.setItem("ounerk.account", v || ""); },
  accounts: []
};

const csrf = () => { const m = document.cookie.match(/(?:^|; )ounerk_csrf=([^;]+)/); return m ? decodeURIComponent(m[1]) : ""; };

export async function api(path, method = "GET", data) {
  const headers = {};
  if (data !== undefined) headers["content-type"] = "application/json";
  if (method !== "GET") headers["X-CSRF-Token"] = csrf();
  const r = await fetch(path, { method, headers, credentials: "same-origin", cache: "no-store", body: data === undefined ? undefined : JSON.stringify(data) });
  let d = {};
  try { d = await r.json(); } catch { /* 非 JSON */ }
  if (r.status === 401 && !path.startsWith("/api/auth/")) { location.reload(); }
  if (!r.ok) throw new Error(d.error || "请求失败 " + r.status);
  return d;
}

export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === "value") el.value = v;
    else if (k === "html") el.innerHTML = v;
    else if (v === true) el.setAttribute(k, "");
    else el.setAttribute(k, v);
  }
  const add = (c) => {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(add);
    else el.append(c.nodeType ? c : document.createTextNode(String(c)));
  };
  kids.forEach(add);
  return el;
}
export const $ = (s, r = document) => r.querySelector(s);
export const mount = (el, ...kids) => { el.replaceChildren(); kids.flat().forEach((k) => k && el.append(k)); };

export function toast(msg, type = "") {
  let box = $("#toasts");
  if (!box) { box = h("div", { id: "toasts" }); document.body.append(box); }
  const t = h("div", { class: "toast " + type }, msg);
  box.append(t);
  setTimeout(() => t.remove(), type === "err" ? 7000 : 3200);
}
export const fail = (e) => toast(e instanceof Error ? e.message : String(e), "err");

/** 包装按钮点击：执行期间禁用，错误自动提示。 */
export function act(fn, { ok } = {}) {
  return async (ev) => {
    const b = ev?.currentTarget; if (b) b.disabled = true;
    try { const r = await fn(ev); if (ok) toast(typeof ok === "function" ? ok(r) : ok, "ok"); return r; }
    catch (e) { fail(e); }
    finally { if (b) b.disabled = false; }
  };
}

export function modal({ title, body, actions = [], size = "", onClose, description }) {
  const ovl = h("div", { class: "ovl" });
  let busy = false;
  const close = () => { if (busy) return; ovl.remove(); document.removeEventListener("keydown", onKey); onClose && onClose(); };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  const btns = actions.map((a) => h("button", { class: "btn " + (a.cls || ""), onclick: async (ev) => {
    if (busy) return; busy = true; btns.forEach((b) => (b.disabled = true));
    const old = ev.currentTarget.textContent;
    try { await a.run(() => { busy = false; close(); }, (t) => { ev.currentTarget.textContent = t; }); }
    catch (e) { fail(e); }
    finally { busy = false; btns.forEach((b) => (b.disabled = false)); ev.currentTarget.textContent = old; }
  } }, a.label));
  const dlg = h("div", { class: "dlg " + size },
    h("header", null, h("div", null, h("span", null, title), description ? h("div", { class: "small muted", style: "font-weight:400" }, description) : null),
      h("button", { class: "btn sm", "aria-label": "关闭", title: "关闭", onclick: close }, "✕")),
    h("div", { class: "bd" }, body),
    actions.length ? h("footer", null, btns) : null);
  ovl.append(dlg);
  // 点击遮罩不关闭，避免误触丢失表单；Esc 可关闭（执行中不可关）。
  document.addEventListener("keydown", onKey);
  document.body.append(ovl);
  setTimeout(() => dlg.querySelector(".bd input:not([type=checkbox]), .bd textarea, .bd select")?.focus(), 30);
  return { close, el: dlg };
}

export function confirmBox(msg, { danger = true, label = "确认", title = "请确认", hint } = {}) {
  return new Promise((resolve) => {
    let done = false;
    const m = modal({ title, body: h("div", null, h("p", { style: "white-space:pre-wrap;margin:0" }, msg),
      hint ? h("p", { class: "small muted", style: "white-space:pre-wrap" }, hint) : null), onClose: () => { if (!done) resolve(false); },
      actions: [{ label: "取消", run: (c) => { done = true; resolve(false); c(); } }, { label, cls: danger ? "dan" : "pri", run: (c) => { done = true; resolve(true); c(); } }] });
    return m;
  });
}

/** fields: {name,label,type(text|password|number|select|textarea|checkbox|cidr|note),value,options:[[v,l]],placeholder,hint,full,required,region(cidr 用)}；note 为蓝色说明框（label 为文案，不收集值） */
export function formDialog(title, fields, { submit = "确定", size = "", extra, description, onSubmit, danger } = {}) {
  return new Promise((resolve) => {
    let done = false;
    const inputs = {};
    const rows = fields.map((f) => {
      if (f.type === "note") return h("div", { class: "note-box full" }, f.label);
      let el;
      if (f.type === "select") el = h("select", null, (f.options || []).map(([v, l]) => h("option", { value: v, selected: String(v) === String(f.value ?? "") }, l)));
      else if (f.type === "textarea") el = h("textarea", { placeholder: f.placeholder || "", value: f.value ?? "" });
      else if (f.type === "checkbox") { el = h("input", { type: "checkbox" }); el.checked = !!f.value; }
      else if (f.type === "cidr") {
        // 目标 CIDR 选择器：已选网段以标签显示，下拉从该区域 OCI 官方网段中选择，也可手动添加自定义网段。
        const selected = [...(f.value || [])];
        let options = [], loading = true, loadFailed = false;
        const chips = h("div", { class: "cidr-chips" });
        const sel = h("select", null);
        const custom = h("input", { type: "text", placeholder: "自定义 CIDR，如 140.238.0.0/16", autocomplete: "off" });
        const addBtn = h("button", { type: "button", class: "btn sm" }, "添加");
        const render = () => {
          mount(chips, selected.length
            ? selected.map((c) => h("span", { class: "cidr-chip" }, c, h("button", { type: "button", title: "移除", onclick: () => { const i = selected.indexOf(c); if (i >= 0) selected.splice(i, 1); render(); } }, "×")))
            : h("span", { class: "small muted" }, "未选择（任意网段）"));
          sel.disabled = loading;
          mount(sel, h("option", { value: "" }, loading ? "加载 OCI 网段…" : loadFailed ? "网段加载失败，可手动添加" : options.length ? "从该区域支持的网段中选择" : "暂无可选网段（可手动添加）"),
            options.filter((c) => !selected.includes(c)).map((c) => h("option", { value: c }, c)));
          sel.value = "";
        };
        sel.addEventListener("change", () => { if (sel.value && !selected.includes(sel.value)) selected.push(sel.value); render(); });
        const addCustom = () => {
          const v = custom.value.trim();
          if (!v) return;
          if (!/^\d{1,3}(\.\d{1,3}){3}\/\d{1,2}$/.test(v)) { toast("CIDR 格式不正确，如 140.238.0.0/16", "err"); return; }
          if (!selected.includes(v)) selected.push(v);
          custom.value = ""; render();
        };
        addBtn.addEventListener("click", addCustom);
        custom.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addCustom(); } });
        api("/api/oci-cidrs?region=" + encodeURIComponent(f.region || ""))
          .then((d) => { options = [...new Set((d.items || []).map((x) => x.cidr).filter(Boolean))]; })
          .catch(() => { options = []; loadFailed = true; })
          .finally(() => { loading = false; render(); });
        el = h("div", { class: "cidr-picker" }, chips, sel, h("div", { class: "row" }, custom, addBtn));
        inputs[f.name] = { get value() { return [...selected]; } };
        render();
        return h("label", { class: "f full" }, h("span", null, f.label), el, f.hint ? h("span", { class: "small" }, f.hint) : null);
      }
      else el = h("input", { type: f.type || "text", placeholder: f.placeholder || "", value: f.value ?? "", autocomplete: f.autocomplete || "off", step: f.step, min: f.min, max: f.max, inputmode: f.inputmode, maxlength: f.maxlength });
      inputs[f.name] = el;
      return h("label", { class: "f " + (f.full || f.type === "textarea" ? "full " : "") + (f.cls || "") },
        f.type === "checkbox" ? h("div", { class: "check-row" }, el, h("span", null, f.label)) : h("span", null, f.label, f.required ? h("i", { class: "req" }, " *") : null),
        f.type === "checkbox" ? null : el, f.hint ? h("span", { class: "small" }, f.hint) : null);
    });
    const collect = () => {
      const out = {};
      for (const f of fields) {
        if (f.type === "note") continue;
        const el = inputs[f.name];
        out[f.name] = f.type === "checkbox" ? el.checked : f.type === "number" ? (el.value === "" ? "" : Number(el.value))
          : f.type === "cidr" ? el.value : (f.trim === false ? el.value : String(el.value).trim());
        if (f.required && (out[f.name] === "" || out[f.name] === undefined)) { el.focus?.(); throw new Error("请填写：" + f.label); }
        if (f.type === "number" && out[f.name] !== "") {
          if (!Number.isFinite(out[f.name])) throw new Error(f.label + " 需为数字");
          if (f.min !== undefined && out[f.name] < f.min) throw new Error(f.label + " 不能小于 " + f.min);
          if (f.max !== undefined && out[f.name] > f.max) throw new Error(f.label + " 不能大于 " + f.max);
        }
        if (f.pattern && out[f.name] && !f.pattern.test(out[f.name])) throw new Error(f.patternMsg || (f.label + " 格式不正确"));
      }
      return out;
    };
    const errBox = h("div", { class: "note-box full hide", style: "background:color-mix(in srgb,var(--err) 12%,transparent);color:var(--err)" });
    modal({ title, size, description, body: h("div", null, errBox, h("div", { class: "fgrid" }, rows), extra ? extra(inputs) : null),
      onClose: () => { if (!done) resolve(null); },
      actions: [{ label: "取消", run: (c) => { done = true; resolve(null); c(); } },
        { label: submit, cls: danger ? "dan" : "pri", run: async (c, setLabel) => {
          let v;
          try { v = collect(); } catch (e) { errBox.textContent = e.message; errBox.classList.remove("hide"); return; }
          // onSubmit 模式：API 失败留在框内保留输入，错误显示在框内顶部；成功才关框。
          if (onSubmit) {
            setLabel?.("保存中…");
            try { const r = await onSubmit(v); done = true; resolve(r === undefined ? v : r); c(); }
            catch (e) { errBox.textContent = e instanceof Error ? e.message : String(e); errBox.classList.remove("hide"); }
            return;
          }
          done = true; resolve(v); c();
        } }] });
  });
}

export function table(cols, rows, { empty = "暂无数据" } = {}) {
  if (!rows || !rows.length) return h("div", { class: "empty card" }, empty);
  return h("div", { class: "twrap" }, h("table", null,
    h("thead", null, h("tr", null, cols.map((c) => h("th", null, c.title)))),
    h("tbody", null, rows.map((r) => h("tr", null, cols.map((c) => h("td", { class: c.cls || "", "data-label": c.title }, c.render ? c.render(r) : r[c.key] ?? "-")))))));
}

export function tabs(items, initial, onChange) {
  const bar = h("div", { class: "tabs" });
  const render = (cur) => mount(bar, items.map(([k, l]) => h("button", { class: k === cur ? "on" : "", onclick: () => { render(k); onChange(k); } }, l)));
  render(initial);
  return bar;
}

export const badge = (text, kind = "") => h("span", { class: "badge " + kind }, text);
const stateKind = (s) => ({ RUNNING: "ok", AVAILABLE: "ok", ACTIVE: "ok", ATTACHED: "ok", valid: "ok", completed: "ok", success: "ok", STOPPED: "warn", STOPPING: "warn", STARTING: "info", PROVISIONING: "info", CREATING_IMAGE: "info", TERMINATING: "warn", TERMINATED: "err", failed: "err", error: "err", invalid: "err", running: "info", paused: "warn", warn: "warn" }[s] || "");
const STATE_LABEL = { RUNNING: "运行中", STOPPED: "已停止", STOPPING: "停止中", STARTING: "启动中", PROVISIONING: "创建中", TERMINATING: "终止中", TERMINATED: "已终止", AVAILABLE: "可用", ACTIVE: "活跃", ATTACHED: "已挂载", CREATING_IMAGE: "创建镜像中", valid: "有效" };
export const stateBadge = (s) => badge(STATE_LABEL[s] || s || "-", stateKind(s));

export const fmtBytes = (n) => { n = Number(n) || 0; const u = ["B", "KB", "MB", "GB", "TB"]; let i = 0; while (n >= 1024 && i < 4) { n /= 1024; i++; } return n.toFixed(i ? 2 : 0) + " " + u[i]; };
export const fmtTime = (t) => { if (!t) return "-"; const d = typeof t === "number" ? new Date(t * 1000) : new Date(t); return isNaN(d) ? "-" : d.toLocaleString(); };
export const short = (s, n = 14) => (s && s.length > n + 6 ? s.slice(0, n) + "…" + s.slice(-6) : s || "-");
export const copyable = (text, label) => h("span", { class: "mono", style: "cursor:pointer", title: "点击复制", onclick: async () => {
  try { await navigator.clipboard.writeText(text); toast("已复制", "ok"); }
  catch { toast("复制失败，请手动选择复制", "err"); }
} }, label ?? text);

export function download(name, content, type = "application/octet-stream") {
  const a = h("a", { href: URL.createObjectURL(new Blob([content], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
}

export function requireAccount(box) {
  if (store.accountId) return true;
  mount(box, h("div", { class: "card empty" }, "请先在「OCI 账号」页添加账号，并在右上角选择当前账号。", h("div", null, h("a", { href: "#/accounts" }, "前往添加"))));
  return false;
}
export const acc = () => "/api/accounts/" + store.accountId;
