import { api, h, mount, store, toast, fail, act, modal, confirmBox, formDialog, table, tabs, badge, stateBadge, fmtBytes, fmtTime, short, copyable, download, requireAccount, acc } from "./core.js";

const csrf = () => { const m = document.cookie.match(/(?:^|; )ounerk_csrf=([^;]+)/); return m ? decodeURIComponent(m[1]) : ""; };
const wsUrl = (path) => (location.protocol === "https:" ? "wss://" : "ws://") + location.host + path;
const hashParam = (k) => new URLSearchParams((location.hash.split("?")[1] || "")).get(k);

/* ============================================================== 粘贴发送框（VNC / 终端共用，参照 oci-start 发送文本） */
/**
 * 文本 → RFB 按键事件序列（美式键盘布局）。
 * 关键：只发 keysym 不带物理键位时，OCI/QEMU 端把 keysym 映射回键位但不带 Shift，
 * 下划线 _ 会变成 -、大写变小写、| > $ " 等 Shift 符号全部打错（实测 sshd_config 变 sshd-config）。
 * 因此 ASCII 字符一律带物理键位 code，Shift 字符发送时先按住 ShiftLeft 再敲键。
 * 非 ASCII 走 Unicode keysym（无对应物理键位）。含控制字符返回 null。
 */
const SHIFTED_KEYS = { "!": "Digit1", "@": "Digit2", "#": "Digit3", "$": "Digit4", "%": "Digit5", "^": "Digit6", "&": "Digit7", "*": "Digit8", "(": "Digit9", ")": "Digit0", "_": "Minus", "+": "Equal", "{": "BracketLeft", "}": "BracketRight", "|": "Backslash", ":": "Semicolon", '"': "Quote", "<": "Comma", ">": "Period", "?": "Slash", "~": "Backquote" };
const PLAIN_KEYS = { "-": "Minus", "=": "Equal", "[": "BracketLeft", "]": "BracketRight", "\\": "Backslash", ";": "Semicolon", "'": "Quote", ",": "Comma", ".": "Period", "/": "Slash", "`": "Backquote", " ": "Space" };
function textToKeyEvents(text) {
  const out = []; let afterCr = false;
  for (const ch of text) {
    const p = ch.codePointAt(0);
    if (p === 10 && afterCr) { afterCr = false; continue; }
    afterCr = p === 13;
    if (p === 10 || p === 13) out.push({ keysym: 0xff0d, code: "Enter" });
    else if (p === 9) out.push({ keysym: 0xff09, code: "Tab" });
    else if (p === 8) out.push({ keysym: 0xff08, code: "Backspace" });
    else if (p === 27) out.push({ keysym: 0xff1b, code: "Escape" });
    else if (p === 127) out.push({ keysym: 0xffff, code: "Delete" });
    else if (p < 32 || (p >= 0xd800 && p <= 0xdfff)) return null;
    else if (ch >= "a" && ch <= "z") out.push({ keysym: p, code: "Key" + ch.toUpperCase() });
    else if (ch >= "A" && ch <= "Z") out.push({ keysym: p, code: "Key" + ch, shift: true });
    else if (ch >= "0" && ch <= "9") out.push({ keysym: p, code: "Digit" + ch });
    else if (SHIFTED_KEYS[ch]) out.push({ keysym: p, code: SHIFTED_KEYS[ch], shift: true });
    else if (PLAIN_KEYS[ch]) out.push({ keysym: p, code: PLAIN_KEYS[ch] });
    else out.push({ keysym: p <= 0xff ? p : 0x01000000 + p });
  }
  return out;
}

/**
 * 右上角粘贴发送框：粘贴长命令/多行脚本后一键发送，免逐字敲。
 * onSend(text, {enter, onProgress}) 返回 Promise<boolean>（是否完整发送）；cancelRef.current 可被设为取消函数。
 */
function pasteSendBar(onSend, cancelRef) {
  const ta = h("textarea", { class: "send-ta", rows: 2, spellcheck: "false", placeholder: "粘贴要发送的命令 / 文本（多行逐行执行，Ctrl+Enter 发送）" });
  const enterChk = h("input", { type: "checkbox", checked: true });
  const info = h("span", { class: "muted small" });
  let sending = false;
  const sendBtn = h("button", { class: "btn sm pri", onclick: () => (sending ? cancelRef.current?.() : doSend()) }, "发送");
  const sync = () => { info.textContent = sending ? info.textContent : (ta.value ? ta.value.length + " 字" : ""); sendBtn.textContent = sending ? "停止发送" : "发送"; sendBtn.classList.toggle("dan", sending); sendBtn.classList.toggle("pri", !sending); };
  ta.addEventListener("input", sync);
  ta.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); if (!sending) doSend(); } });
  async function doSend() {
    const text = ta.value;
    if (!text) { toast("先粘贴要发送的内容", "err"); ta.focus(); return; }
    sending = true; sync();
    try {
      const ok = await onSend(text, { enter: enterChk.checked, onProgress: (done, total) => { info.textContent = "发送中 " + done + "/" + total; } });
      info.textContent = ok ? "已发送 " + text.length + " 字" : "发送已中断，请核对画面后再发";
      if (ok) toast("已发送到远程画面", "ok");
    } catch (e) { info.textContent = ""; toast("发送失败：" + (e?.message || e), "err"); }
    finally { sending = false; cancelRef.current = null; sync(); }
  }
  const bar = h("div", { class: "sendbar" }, ta,
    h("div", { class: "sendbar-side" },
      h("div", { class: "row" }, sendBtn,
        h("button", { class: "btn sm", title: "从本机剪贴板读入到框内", onclick: async () => { try { ta.value = await navigator.clipboard.readText(); sync(); ta.focus(); } catch { toast("浏览器不让读剪贴板，请在框内按 Ctrl+V 粘贴", "err"); ta.focus(); } } }, "粘贴"),
        h("button", { class: "btn sm", onclick: () => { ta.value = ""; sync(); ta.focus(); } }, "清空")),
      h("label", { class: "small muted sendbar-enter" }, enterChk, " 发送后按回车"),
      info));
  return bar;
}

/* ============================================================== 通用终端（SSH / 串行控制台） */
function openTerminal(title, buildPath) {
  const el = h("div", { class: "term" });
  let ws, ro, ping, term;
  const closeAll = () => { cancelRef.current?.(); clearInterval(ping); try { ro?.disconnect(); } catch { /* */ } try { ws?.close(); } catch { /* */ } try { term?.dispose(); } catch { /* */ } };
  const cancelRef = { current: null };
  const sendText = (text, { enter, onProgress }) => new Promise((resolve) => {
    if (ws?.readyState !== 1) return resolve(false);
    const data = text.replace(/\r\n|\r|\n/g, "\r") + (enter && !text.endsWith("\n") && !text.endsWith("\r") ? "\r" : "");
    let off = 0, stopped = false;
    cancelRef.current = () => { stopped = true; };
    const step = () => {
      if (stopped || ws?.readyState !== 1) return resolve(false);
      const chunk = data.slice(off, off + 8192); off += chunk.length;
      ws.send(new TextEncoder().encode(chunk));
      onProgress(Math.min(off, text.length), text.length);
      if (off >= data.length) { term?.focus(); resolve(true); } else setTimeout(step, 30);
    };
    step();
  });
  const quick = (label, seq) => h("button", { class: "btn sm", onclick: () => { if (ws?.readyState === 1) ws.send(new TextEncoder().encode(seq)); term?.focus(); } }, label);
  const bar = h("div", { class: "row", style: "margin-bottom:8px;align-items:flex-start" },
    h("div", { class: "row" }, quick("Esc", "\x1b"), quick("Tab", "\t"), quick("Ctrl+C", "\x03"), quick("Ctrl+D", "\x04"), quick("Ctrl+L", "\x0c")),
    pasteSendBar(sendText, cancelRef));
  modal({ title, size: "full", body: h("div", null, bar, el), onClose: closeAll });
  term = new window.Terminal({ cursorBlink: true, fontSize: 16, scrollback: 5000, fontFamily: "ui-monospace,Menlo,Consolas,monospace", theme: { background: "#060a12" } });
  const fit = new window.FitAddon.FitAddon(); term.loadAddon(fit); term.open(el);
  try { fit.fit(); } catch { /* */ }
  const enc = new TextEncoder();
  ws = new WebSocket(wsUrl(buildPath(term.cols, term.rows)));
  ws.binaryType = "arraybuffer";
  ws.onmessage = (e) => {
    if (typeof e.data === "string") {
      try { const m = JSON.parse(e.data); if (m.type === "pong") return; term.writeln("\x1b[" + (m.type === "error" ? "31" : "36") + "m[" + m.message + "]\x1b[0m"); } catch { /* */ }
    } else term.write(new Uint8Array(e.data));
  };
  ws.onclose = () => term.writeln("\r\n\x1b[33m[连接已关闭]\x1b[0m");
  ws.onopen = () => { ping = setInterval(() => ws.readyState === 1 && ws.send(JSON.stringify({ type: "ping" })), 25000); term.focus(); };
  term.onData((d) => ws.readyState === 1 && ws.send(enc.encode(d)));
  term.onResize(({ cols, rows }) => ws.readyState === 1 && ws.send(JSON.stringify({ type: "resize", cols, rows })));
  ro = new ResizeObserver(() => { try { fit.fit(); } catch { /* */ } }); ro.observe(el);
}

/* ============================================================== SFTP 文件管理 */
function openFiles(conn) {
  const body = h("div"); let cwd = "";
  const base = "/api/ssh/connections/" + conn.id + "/files";
  const join = (d, n) => (d.replace(/\/$/, "") + "/" + n);
  modal({ title: "文件 — " + conn.name, size: "full", body });
  const raw = async (path, method, data, headers = {}) => { const r = await fetch(path, { method, headers: { "X-CSRF-Token": csrf(), ...headers }, body: data, credentials: "same-origin" }); if (!r.ok) { let e = {}; try { e = await r.json(); } catch { /* */ } throw new Error(e.error || "请求失败 " + r.status); } return r; };
  const load = async (p) => {
    mount(body, h("div", { class: "empty" }, h("span", { class: "spin" })));
    let d; try { d = await api(base + (p ? "?path=" + encodeURIComponent(p) : "")); } catch (e) { mount(body, h("div", { class: "card" }, e.message)); return; }
    cwd = d.path;
    const up = cwd.replace(/\/[^/]+\/?$/, "") || "/";
    const pathIn = h("input", { value: cwd, onkeydown: (e) => { if (e.key === "Enter") load(e.target.value); } });
    mount(body, h("div", { class: "row", style: "margin-bottom:10px" }, h("button", { class: "btn", onclick: () => load(up) }, "↑ 上级"), h("div", { style: "flex:1;min-width:200px" }, pathIn), h("button", { class: "btn", onclick: () => load(cwd) }, "刷新"),
      h("button", { class: "btn", onclick: act(async () => { const v = await formDialog("新建目录", [{ name: "n", label: "名称", required: true, full: true }], { submit: "创建", size: "narrow" }); if (v) { await api(base + "/mkdir?path=" + encodeURIComponent(join(cwd, v.n)), "POST", {}); toast("目录已创建", "ok"); load(cwd); } }) }, "新建目录"),
      h("button", { class: "btn", onclick: act(async () => { const v = await formDialog("新建文件", [{ name: "n", label: "文件名", required: true, full: true, hint: "创建空文件，之后可点「编辑」写入内容" }], { submit: "创建", size: "narrow" }); if (v) { if (d.items.some((x) => x.name === v.n) && !await confirmBox("已存在同名文件，覆盖为空文件？")) return; await api(base + "/write?path=" + encodeURIComponent(join(cwd, v.n)), "POST", { content: "" }); toast("文件已创建", "ok"); load(cwd); } }) }, "新建文件"),
      h("button", { class: "btn pri", onclick: () => { const i = h("input", { type: "file", multiple: true }); i.onchange = act(async () => { let n = 0; for (const f of i.files) { if (f.size > 25 * 1024 * 1024) throw new Error(f.name + " 超过 25 MB"); if (d.items.some((x) => x.name === f.name) && !await confirmBox("已存在同名文件「" + f.name + "」，覆盖？")) continue; await raw(base + "/upload?path=" + encodeURIComponent(join(cwd, f.name)), "POST", await f.arrayBuffer(), { "content-type": "application/octet-stream" }); n++; } toast("上传完成 " + n + " 个文件", "ok"); load(cwd); }); i.click(); } }, "上传")),
      table([{ title: "名称", render: (r) => r.type === "dir" ? h("a", { href: "#", onclick: (e) => { e.preventDefault(); load(join(cwd, r.name)); } }, "📁 " + r.name) : h("span", null, (r.type === "link" ? "🔗 " : "📄 ") + r.name) },
        { title: "大小", render: (r) => r.type === "dir" ? "-" : fmtBytes(r.size) }, { title: "修改", render: (r) => fmtTime(r.mtime) }, { title: "权限", render: (r) => h("span", { class: "mono" }, (r.mode & 0o777).toString(8)) },
        { title: "", render: (r) => h("div", { class: "row" },
          r.type !== "dir" ? h("button", { class: "btn sm", onclick: act(async () => { const resp = await raw(base + "/download?path=" + encodeURIComponent(join(cwd, r.name)), "GET"); download(r.name, await resp.blob()); }) }, "下载") : null,
          r.type !== "dir" ? h("button", { class: "btn sm", onclick: act(async () => { const v = await api(base + "/view?path=" + encodeURIComponent(join(cwd, r.name))); edit(join(cwd, r.name), v.content); }) }, "编辑") : null,
          h("button", { class: "btn sm", onclick: act(async () => { const v = await formDialog("重命名 / 移动", [{ name: "to", label: "新路径", value: join(cwd, r.name), required: true, full: true, hint: "可填完整路径移动到其他目录；目标已存在时可能覆盖" }], { submit: "保存" }); if (v) { await api(base + "/rename?path=" + encodeURIComponent(join(cwd, r.name)) + "&to=" + encodeURIComponent(v.to), "POST", {}); toast("已重命名", "ok"); load(cwd); } }) }, "改名"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除 " + join(cwd, r.name) + (r.type === "dir" ? "（含全部内容）" : "") + "？")) { await api(base + "/delete?path=" + encodeURIComponent(join(cwd, r.name)), "POST", {}); toast("已删除", "ok"); load(cwd); } }) }, "删除")) }], d.items, { empty: "空目录" }));
  };
  const edit = (path, content) => {
    const ta = h("textarea", { style: "min-height:55vh;width:100%" }); ta.value = content;
    modal({ title: "编辑 " + path, size: "wide", body: ta, actions: [{ label: "取消", run: async (c) => { if (ta.value !== content && !await confirmBox("有未保存的修改，确定放弃？")) return; c(); } }, { label: "保存", cls: "pri", run: async (c) => { await api(base + "/write?path=" + encodeURIComponent(path), "POST", { content: ta.value }); toast("已保存", "ok"); c(); } }] });
  };
  load("");
}

/* ============================================================== SSH 连接 */
export async function ssh(box) {
  const form = (c) => formDialog(c ? "编辑连接" : "新建 SSH 连接", [
    { name: "name", label: "名称", value: c?.name, required: true, hint: "留空则使用用户名与主机" }, { name: "host", label: "主机", value: c?.host, required: true, placeholder: "1.2.3.4 或 example.com" },
    { name: "port", label: "端口", type: "number", value: c?.port || 22, min: 1, max: 65535 }, { name: "username", label: "用户名", value: c?.username || "root", required: true, placeholder: "root" },
    { name: "authType", label: "认证方式", type: "select", options: [["password", "密码"], ["key", "私钥"]], value: c?.authType || "password" },
    { name: "secret", label: c ? "密码 / 私钥（留空不修改）" : "密码 / 私钥内容", type: "textarea", full: true, required: !c, trim: false, placeholder: "密码，或粘贴 PEM 私钥（-----BEGIN … PRIVATE KEY-----）" },
    { name: "passphrase", label: "私钥口令（可空）", type: "password" },
    ...(c ? [{ name: "resetFingerprint", label: "重置已记录的主机指纹（服务器重装后勾选）", type: "checkbox" }] : [])], { size: "wide", submit: c ? "保存修改" : "保存连接" });
  const toBody = (v) => { const b = { name: v.name, host: v.host, port: v.port, username: v.username, authType: v.authType, passphrase: v.passphrase || undefined, resetFingerprint: v.resetFingerprint || undefined }; if (v.secret) b[v.authType === "key" ? "privateKey" : "password"] = v.secret; return b; };
  const load = async () => {
    const d = await api("/api/ssh/connections");
    mount(box, h("h1", null, "SSH / SFTP", h("button", { class: "btn pri", onclick: act(async () => { const v = await form(); if (v) { await api("/api/ssh/connections", "POST", toBody(v)); toast("连接已保存", "ok"); load(); } }) }, "＋ 新建连接")),
      h("p", { class: "muted small" }, "终端经 Cloudflare Worker 发起出站 SSH（需目标 22 端口对公网可达）。凭据以 AES-256-GCM 加密保存；首次连接记录主机指纹，之后指纹变化会被拒绝。"),
      d.items.length ? h("div", { class: "grid" }, d.items.map((c) => h("div", { class: "card" },
        h("div", { class: "row sp" }, h("b", null, c.name), badge(c.authType === "key" ? "私钥" : "密码")),
        h("div", { class: "mono" }, c.username + "@" + c.host + ":" + c.port),
        h("div", { class: "small muted", style: "margin:4px 0 10px" }, c.hostFingerprint ? "指纹 " + short(c.hostFingerprint, 16) : "尚未记录主机指纹"),
        h("div", { class: "row" },
          h("button", { class: "btn sm pri", onclick: () => openTerminal(c.name + " — " + c.username + "@" + c.host, (cols, rows) => "/api/ssh/ws?id=" + c.id + "&cols=" + cols + "&rows=" + rows) }, "终端"),
          h("button", { class: "btn sm", onclick: () => openFiles(c) }, "文件"),
          h("button", { class: "btn sm", onclick: act(async () => { const r = await api("/api/ssh/connections/" + c.id + "/test", "POST"); toast("连接成功，指纹 " + short(r.hostFingerprint || "", 16), "ok"); load(); }) }, "测试"),
          h("button", { class: "btn sm", onclick: act(async () => { const v = await form(c); if (v) { await api("/api/ssh/connections/" + c.id, "PATCH", toBody(v)); toast("连接已更新", "ok"); load(); } }) }, "编辑"),
          h("button", { class: "btn sm", onclick: act(async () => { await api("/api/ssh/connections/" + c.id + "/duplicate", "POST"); toast("已复制一份连接配置", "ok"); load(); }) }, "复制"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除连接「" + c.name + "」？", { hint: "只删面板保存的信息，不影响服务器。" })) { await api("/api/ssh/connections/" + c.id, "DELETE"); toast("已删除", "ok"); load(); } }) }, "删除")))))
        : h("div", { class: "card empty" }, "还没有连接。可在「实例 → 更多 → SSH 连接」一键保存，或手动新建。"));
    const open = hashParam("open"); if (open) { const c = d.items.find((x) => x.id === open); history.replaceState(null, "", "#/ssh"); if (c) openTerminal(c.name, (cols, rows) => "/api/ssh/ws?id=" + c.id + "&cols=" + cols + "&rows=" + rows); }
  };
  await load();
}

/* ============================================================== VNC / 串行控制台 */
async function openVnc(sessionId, title, onClose) {
  const screen = h("div", { class: "vnc" }); let rfb, connected = false;
  const status = h("span", { class: "muted small" }, "连接中…");
  const cancelRef = { current: null };
  const sendText = (text, { enter, onProgress }) => new Promise((resolve, reject) => {
    if (!rfb || !connected) return reject(new Error("VNC 尚未连接"));
    const events = textToKeyEvents(text + (enter && !text.endsWith("\n") && !text.endsWith("\r") ? "\n" : ""));
    if (!events) return reject(new Error("文本含无法发送的控制字符"));
    let off = 0, stopped = false;
    cancelRef.current = () => { stopped = true; };
    const tap = (keysym, code) => { try { rfb.sendKey(keysym, code, true); } finally { rfb.sendKey(keysym, code, false); } };
    const step = () => {
      if (stopped || !connected) return resolve(false);
      try {
        const end = Math.min(off + 120, events.length);
        while (off < end) {
          const ev = events[off++];
          if (ev.shift) { rfb.sendKey(0xffe1, "ShiftLeft", true); try { tap(ev.keysym, ev.code); } finally { rfb.sendKey(0xffe1, "ShiftLeft", false); } }
          else tap(ev.keysym, ev.code);
        }
      } catch (e) { return reject(e); }
      onProgress(off, events.length);
      if (off >= events.length) { rfb.focus?.(); scrollBottom(); setTimeout(scrollBottom, 600); resolve(true); } else setTimeout(step, 16);
    };
    step();
  });
  const keyBtn = (label, fn) => h("button", { class: "btn sm", onclick: () => { if (rfb && connected) { fn(); rfb.focus?.(); } } }, label);
  const ctrlKey = (keysym, code) => () => { rfb.sendKey(0xffe3, "ControlLeft", true); try { rfb.sendKey(keysym, code, true); rfb.sendKey(keysym, code, false); } finally { rfb.sendKey(0xffe3, "ControlLeft", false); } };
  // 画面缩放：100% = 适应窗口全显，默认 125%（字体大小合适）；放大后画面可滚动，
  // 并自动滚到底部保证提示符完整可见，上方内容滚轮/拖滚动条查看。清晰度在连接时拉满。
  let zoom = 1.25;
  const zoomLabel = h("span", { class: "muted small" }, "125%");
  const scrollBottom = () => { if (zoom > 1) requestAnimationFrame(() => { screen.scrollTop = screen.scrollHeight; screen.scrollLeft = 0; }); };
  const applyZoom = () => {
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    if (!rfb) return;
    if (zoom <= 1) { screen.style.overflow = "hidden"; rfb.clipViewport = false; rfb.scaleViewport = true; return; }
    const d = rfb._display;
    const fit = d && d.width && d.height ? Math.min(screen.clientWidth / d.width, screen.clientHeight / d.height) : 1;
    rfb.scaleViewport = false; rfb.clipViewport = false;
    if (d) d.scale = fit * zoom;
    screen.style.overflow = "auto";
    scrollBottom();
  };
  const zoomBtn = (label, delta) => h("button", { class: "btn sm", title: "画面缩放（放大后自动滚到底部，可滚动查看上方）", onclick: () => { zoom = Math.min(2, Math.max(1, Math.round((zoom + delta) * 100) / 100)); applyZoom(); rfb?.focus?.(); } }, label);
  const onResize = () => { if (zoom > 1) setTimeout(applyZoom, 120); };
  window.addEventListener("resize", onResize);
  const bar = h("div", { class: "row", style: "margin-bottom:8px;align-items:flex-start" },
    h("div", { class: "row" }, status,
      keyBtn("Esc", () => { rfb.sendKey(0xff1b, "Escape", true); rfb.sendKey(0xff1b, "Escape", false); }),
      keyBtn("Tab", () => { rfb.sendKey(0xff09, "Tab", true); rfb.sendKey(0xff09, "Tab", false); }),
      keyBtn("Ctrl+C", ctrlKey(0x63, "KeyC")),
      h("button", { class: "btn sm", onclick: () => rfb?.sendCtrlAltDel() }, "Ctrl+Alt+Del"),
      zoomBtn("A-", -0.25), zoomLabel, zoomBtn("A+", 0.25),
      h("button", { class: "btn sm", onclick: () => screen.requestFullscreen?.() }, "全屏")),
    pasteSendBar(sendText, cancelRef));
  modal({ title, size: "full", body: h("div", null, bar, screen), onClose: () => { cancelRef.current?.(); window.removeEventListener("resize", onResize); try { rfb?.disconnect(); } catch { /* */ } onClose && onClose(); } });
  try {
    const { default: RFB } = await import("/vendor/novnc/core/rfb.js");
    rfb = new RFB(screen, wsUrl("/api/vnc/ws?session=" + encodeURIComponent(sessionId)), { wsProtocols: ["binary"] });
    rfb.scaleViewport = true; rfb.resizeSession = false;
    rfb.qualityLevel = 9; rfb.compressionLevel = 1; // 画质拉满，文字边缘更清晰（默认 6 有 JPEG 模糊）
    rfb.addEventListener("connect", () => { connected = true; status.textContent = "已连接"; applyZoom(); });
    rfb.addEventListener("disconnect", (e) => { connected = false; status.textContent = e.detail.clean ? "已断开" : "连接中断（可能会话已过期或实例未就绪）"; });
    rfb.addEventListener("clipboard", (e) => { const t = e.detail?.text; if (t) navigator.clipboard?.writeText(t).then(() => toast("远程剪贴板已复制到本机", "ok")).catch(() => { /* */ }); });
    rfb.addEventListener("credentialsrequired", async () => { const v = await formDialog("VNC 密码", [{ name: "p", label: "密码", type: "password" }]); rfb.sendCredentials({ password: v?.p || "" }); });
  } catch (e) { status.textContent = "加载 noVNC 失败：" + e.message; }
}

export async function consolePage(box) {
  if (!requireAccount(box)) return;
  let loading = false, lastRefresh = null, rendered = false;
  const refreshBtn = h("button", { class: "btn", onclick: () => load(true) }, "刷新");
  const refreshInfo = h("span", { class: "small muted" });
  const syncRefresh = () => {
    refreshBtn.disabled = loading;
    refreshBtn.textContent = loading ? "刷新中…" : "刷新";
    refreshInfo.textContent = lastRefresh ? "上次刷新 " + lastRefresh.toLocaleTimeString() : "";
  };
  const load = async (manual = false) => {
    if (loading) return;
    loading = true; syncRefresh();
    try {
      const [ov, cons] = await Promise.all([
        api(acc() + "/overview"),
        api("/api/vnc/console-connections?accountId=" + store.accountId)
          .then((d) => ({ items: d.items || [], error: "" }))
          .catch((e) => ({ items: [], error: e?.message || String(e) })),
      ]);
      const pre = hashParam("i");
      const start = async (inst, kind) => {
        toast("正在创建控制台连接（约 10–60 秒）…");
        const r = await api("/api/vnc/start", "POST", { accountId: store.accountId, instanceId: inst.id, kind });
        if (kind === "serial") openTerminal("串行控制台 — " + inst.displayName, (c, rw) => "/api/vnc/ws?session=" + r.sessionId + "&cols=" + c + "&rows=" + rw);
        else openVnc(r.sessionId, "VNC — " + inst.displayName);
        load();
      };
      lastRefresh = new Date(); rendered = true;
      mount(box, h("h1", null, "VNC / 串行控制台", refreshBtn, refreshInfo),
        h("p", { class: "muted small" }, "通过 OCI Instance Console Connection 访问实例屏幕/串口，可用于改密、救砖、重装后配置网络。每次会自动生成一次性 RSA 密钥并建立连接，会话 30 分钟后自动清理。"),
        table([{ title: "实例", render: (r) => h("b", { style: r.id === pre ? "color:var(--brand)" : "" }, r.displayName) }, { title: "状态", render: (r) => stateBadge(r.lifecycleState) },
          { title: "", render: (r) => h("div", { class: "row" }, h("button", { class: "btn sm pri", disabled: r.lifecycleState !== "RUNNING", onclick: act(() => start(r, "vnc")) }, "VNC"), h("button", { class: "btn sm", disabled: r.lifecycleState !== "RUNNING", onclick: act(() => start(r, "serial")) }, "串行控制台")) }], ov.items),
        h("h2", null, "已有控制台连接"),
        cons.error ? h("p", { class: "small", style: "color:var(--err)" }, "已有控制台连接加载失败：" + cons.error) : null,
        table([{ title: "连接", render: (c) => short(c.id) }, { title: "实例", render: (c) => ov.items.find((i) => i.id === c.instanceId)?.displayName || short(c.instanceId) }, { title: "状态", render: (c) => stateBadge(c.lifecycleState) },
          { title: "", render: (c) => h("button", { class: "btn sm dan", onclick: act(async () => { if (!await confirmBox("删除该控制台连接？删除后对应 VNC/串行会话将断开。")) return; await api("/api/vnc/console-connections/" + encodeURIComponent(c.id) + "?accountId=" + store.accountId, "DELETE"); toast("已删除", "ok"); load(); }) }, "删除") }], cons.items, { empty: "没有活动连接" }));
      if (manual) toast("已刷新", "ok");
    } catch (e) {
      toast("刷新失败：" + (e?.message || e), "err");
      if (!rendered) mount(box, h("h1", null, "VNC / 串行控制台", refreshBtn, refreshInfo),
        h("div", { class: "card" }, h("b", null, "无法读取实例"), h("p", null, e?.message || String(e))));
    } finally { loading = false; syncRefresh(); }
  };
  await load();
}

/* ============================================================== Cloudflare DNS */
export async function dns(box) {
  const st = await api("/api/dns/status");
  if (!st.configured) { mount(box, h("h1", null, "Cloudflare DNS"), h("div", { class: "card empty" }, "尚未配置 Cloudflare API Token（需 Zone:DNS 编辑权限）。", h("div", null, h("a", { href: "#/settings?focus=cloudflare" }, "前往系统设置")))); return; }
  const zones = (await api("/api/dns/zones")).items; let zid = zones[0]?.id;
  const load = async () => {
    const d = await api("/api/dns/zones/" + zid + "/records");
    const edit = async (r) => {
      await formDialog(r ? "编辑记录" : "添加记录", [
        { name: "type", label: "类型", type: "select", options: ["A", "AAAA", "CNAME", "TXT", "MX", "NS", "SRV", "CAA"].map((x) => [x, x]), value: r?.type || "A" },
        { name: "name", label: "名称", value: r?.name, required: true, placeholder: "www.example.com", hint: "填完整域名或子域名，如 www" },
        { name: "content", label: "内容", value: r?.content, required: true, full: true, hint: "A 填 IP，CNAME 填目标域名，TXT 填任意文本" },
        { name: "ttl", label: "TTL", type: "number", value: r?.ttl ?? 1, min: 1, hint: "1 表示自动" },
        { name: "priority", label: "优先级（MX/SRV 用，可空）", type: "number", value: r?.priority ?? "", min: 0, max: 65535 },
        { name: "comment", label: "备注（可空）", value: r?.comment || "", full: true },
        { name: "proxied", label: "Cloudflare 代理（橙云，仅 A/AAAA/CNAME）", type: "checkbox", value: r?.proxied, full: true }
      ], { submit: r ? "保存修改" : "添加记录", onSubmit: async (v) => {
        const body = { type: v.type, name: v.name, content: v.content, ttl: v.ttl || 1, proxied: v.proxied, ...(v.priority !== "" ? { priority: v.priority } : {}), ...(v.comment ? { comment: v.comment } : {}) };
        if (r) await api("/api/dns/zones/" + zid + "/records/" + r.id, "PUT", body); else await api("/api/dns/zones/" + zid + "/records", "POST", body); toast("已保存", "ok"); load();
      } });
    };
    mount(box, h("h1", null, "Cloudflare DNS", h("select", { style: "width:auto", onchange: (e) => { zid = e.target.value; load(); } }, zones.map((z) => h("option", { value: z.id, selected: z.id === zid }, z.name))), h("button", { class: "btn pri", onclick: act(() => edit()) }, "＋ 记录")),
      table([{ title: "类型", key: "type" }, { title: "名称", key: "name" }, { title: "内容", render: (r) => h("span", { class: "mono" }, r.content) }, { title: "代理", render: (r) => r.proxied ? badge("已代理", "warn") : "" }, { title: "TTL", render: (r) => r.ttl === 1 ? "自动" : r.ttl },
        { title: "", render: (r) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: act(() => edit(r)) }, "编辑"), h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除 " + r.type + " " + r.name + " → " + r.content + "？")) { await api("/api/dns/zones/" + zid + "/records/" + r.id, "DELETE"); toast("记录已删除", "ok"); load(); } }) }, "删除")) }], d.items));
  };
  if (!zid) { mount(box, h("div", { class: "card empty" }, "该 Token 下没有可访问的 Zone")); return; }
  await load();
}

/* ============================================================== 监控 */
export async function monitor(box) {
  const load = async () => {
    const [r, d] = await Promise.all([api("/api/monitoring/rules"), api("/api/domains")]);
    const names = Object.fromEntries(store.accounts.map((a) => [a.id, a.name]));
    mount(box, h("h1", null, "监控"),
      h("div", { class: "row sp" }, h("h2", null, "规则"), h("button", { class: "btn pri", onclick: act(async () => {
        if (!store.accountId) return toast("请先选择账号", "err");
        const acct = store.accounts.find((a) => a.id === store.accountId);
        await formDialog("添加监控规则", [
          { type: "note", label: "针对当前账号「" + (acct?.name || "") + "」；通知需要先在「系统设置」配置 Telegram。" },
          { name: "ruleType", label: "类型", type: "select", options: [["instance-health", "实例停机提醒 / 自动开机"], ["traffic-guard", "月流量超阈值提醒/关机"]] },
          { name: "action", label: "动作", type: "select", options: [["notify", "仅通知"], ["restart", "停机时自动开机（仅停机类）"], ["shutdown", "超额时关机（仅流量类）"]] },
          { name: "threshold", label: "流量阈值 GB（仅流量类）", type: "number", value: 9000, min: 1 }], { submit: "添加规则", onSubmit: async (v) => {
          if (v.ruleType === "instance-health" && v.action === "shutdown") throw new Error("停机类规则不能选「超额时关机」");
          if (v.ruleType === "traffic-guard" && v.action === "restart") throw new Error("流量类规则不能选「停机时自动开机」");
          await api("/api/monitoring/rules", "POST", { accountId: store.accountId, ruleType: v.ruleType, action: v.action, threshold: v.threshold }); toast("规则已添加", "ok"); load();
        } });
      }) }, "＋ 规则")),
      table([{ title: "账号", render: (x) => names[x.account_id] || short(x.account_id) }, { title: "类型", render: (x) => x.rule_type === "traffic-guard" ? "月流量守护" : "实例停机" }, { title: "动作", render: (x) => ({ notify: "仅通知", restart: "自动开机", shutdown: "超额关机", stop: "超额关机" })[x.action] || x.action }, { title: "阈值", render: (x) => x.threshold ? x.threshold + " GB" : "-" },
        { title: "启用", render: (x) => h("input", { type: "checkbox", checked: !!x.enabled, onchange: act(async (e) => { await api("/api/monitoring/rules/" + x.id, "PATCH", { enabled: e.target.checked }); }) }) },
        { title: "", render: (x) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除该监控规则？")) { await api("/api/monitoring/rules/" + x.id, "DELETE"); toast("规则已删除", "ok"); load(); } }) }, "删除") }], r.items, { empty: "没有规则。通知需要先在「系统设置」配置 Telegram。" }),
      h("div", { class: "row sp" }, h("h2", null, "域名 / 证书到期监控"), h("button", { class: "btn pri", onclick: act(async () => { await formDialog("添加域名监控", [{ name: "domain", label: "域名", required: true, full: true, placeholder: "example.com", pattern: /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i, patternMsg: "域名格式不正确，如 example.com" }], { submit: "添加", size: "narrow", onSubmit: async (v) => { await api("/api/domains", "POST", v); toast("域名已添加", "ok"); load(); } }); }) }, "＋ 域名")),
      table([{ title: "域名", key: "domain" }, { title: "域名到期", render: (x) => fmtTime(x.domain_expiry) }, { title: "证书到期", render: (x) => fmtTime(x.certificate_expiry) }, { title: "错误", render: (x) => x.last_error ? h("span", { class: "small", title: x.last_error }, short(x.last_error, 24)) : "" },
        { title: "启用", render: (x) => h("input", { type: "checkbox", checked: !!x.enabled, onchange: act(async (e) => { await api("/api/domains/" + x.id, "PATCH", { enabled: e.target.checked }); }) }) },
        { title: "", render: (x) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("删除域名监控「" + x.domain + "」？")) { await api("/api/domains/" + x.id, "DELETE"); toast("已删除", "ok"); load(); } }) }, "删除") }], d.items, { empty: "没有监控的域名" }));
  };
  await load();
}

/* ============================================================== 日志 */
export async function logs(box) {
  const pre = h("div", { class: "logbox" }); let after = 0, stop = false, timer;
  const audit = h("div");
  const t = tabs([["live", "实时任务日志"], ["audit", "操作审计"]], "live", async (k) => {
    pre.classList.toggle("hide", k !== "live"); audit.classList.toggle("hide", k !== "audit");
    if (k === "audit") { try { const d = await api("/api/audit"); mount(audit, table([{ title: "时间", render: (r) => fmtTime(r.created_at) }, { title: "操作", key: "action" }, { title: "资源", render: (r) => short(r.resource_id || "-") }, { title: "详情", render: (r) => h("span", { class: "mono small" }, (r.detail || "").slice(0, 120)) }], d.items)); } catch (e) { mount(audit, h("div", { class: "card" }, "审计日志加载失败：" + e.message)); } }
  });
  audit.classList.add("hide");
  mount(box, h("h1", null, "日志"), t, pre, audit);
  const tick = async () => {
    if (stop) return;
    try { const d = await api("/api/logs/tail?after=" + after); for (const l of d.items) { after = Math.max(after, l.id); pre.append(h("div", { class: l.level === "error" ? "e" : l.level === "warn" ? "w" : l.level === "success" ? "s" : "" }, fmtTime(l.created_at) + "  [" + l.level + "]  " + l.message)); } if (d.items.length) pre.scrollTop = pre.scrollHeight; }
    catch (e) { if (!pre.dataset.errShown) { pre.dataset.errShown = "1"; pre.append(h("div", { class: "e" }, "日志拉取失败（将自动重试）：" + e.message)); } }
    timer = setTimeout(tick, 2500);
  };
  tick();
  return () => { stop = true; clearTimeout(timer); };
}

/* ============================================================== 设置 */
export async function settings(box) {
  const [tp, sec, meta, secInfo] = await Promise.all([api("/api/system/totp"), api("/api/system/secrets"), api("/api/meta"), api("/api/system/security").catch(() => null)]);
  const field = (label, name, ph) => h("label", { class: "f" }, h("span", null, label + (sec.items[name] ? "（已配置，留空不修改）" : "")), h("input", { id: "s-" + name, type: "password", placeholder: ph || "", autocomplete: "off" }));
  const totp = async () => {
    if (!tp.enabled) {
      const g = await api("/api/system/totp/generate", "POST");
      const qr = h("div", { class: "mono" }, g.otpauthUrl);
      await formDialog("启用 TOTP 二步验证", [{ name: "code", label: "在验证器 App 添加下方密钥后，输入 6 位验证码", required: true, full: true, placeholder: "000000", inputmode: "numeric", maxlength: 6, pattern: /^\d{6}$/, patternMsg: "请输入 6 位数字验证码" }], { submit: "验证并启用", size: "narrow", onSubmit: async (v) => { await api("/api/system/totp/enable", "POST", { code: v.code }); toast("TOTP 已启用", "ok"); settings(box); }, extra: () => h("div", null, h("p", { class: "small muted" }, "密钥（点击复制，手动添加到 Google Authenticator / Authy / 1Password）："), h("p", { style: "font-size:15px" }, copyable(g.secret)), h("p", { class: "small muted" }, "或复制 otpauth 链接到支持的应用："), h("p", null, copyable(g.otpauthUrl, "点击复制 otpauth 链接"))) });
    } else {
      await formDialog("关闭 TOTP", [{ name: "code", label: "输入当前验证码", required: true, full: true, placeholder: "000000", inputmode: "numeric", maxlength: 6, pattern: /^\d{6}$/, patternMsg: "请输入 6 位数字验证码" }], { submit: "关闭 TOTP", danger: true, size: "narrow", onSubmit: async (v) => { await api("/api/system/totp/disable", "POST", { code: v.code }); toast("已关闭", "ok"); settings(box); } });
    }
  };
  const SECRET_KEYS = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
  const collectSecrets = () => { const b = {}; for (const k of SECRET_KEYS) { const el = document.getElementById("s-" + k); const v = el ? el.value.trim() : ""; if (v) b[k] = v; } return b; };
  const cfConfigured = !!sec.items["cloudflare.api_token"];
  const cfTestOut = h("div", { class: "small muted", style: "margin-top:8px" }, cfConfigured ? "已保存 Token，可点「测试连接」验证 Zone 是否可达。" : "尚未配置 Token：填写后点「测试连接」验证，再点「保存 Cloudflare 设置」。");
  const cfCard = h("div", { class: "card", id: "settings-cloudflare" }, h("h2", { style: "margin-top:0" }, "Cloudflare DNS ", cfConfigured ? badge("已配置", "ok") : badge("未配置", "warn")),
    h("p", { class: "small muted" }, "用于 Cloudflare DNS 记录管理与换 IP 后自动同步 DNS。Token 需要 Zone:DNS 编辑权限（Cloudflare 控制台 → 我的个人资料 → API 令牌 → 创建令牌 → 编辑区域 DNS）。"),
    h("div", { class: "fgrid" }, h("div", { class: "full" }, field("Cloudflare API Token", "cloudflare.api_token", "需 Zone.DNS 编辑权限"))),
    h("div", { class: "row" },
      h("button", { class: "btn pri", onclick: act(async () => { const b = collectSecrets(); if (!b["cloudflare.api_token"] && !cfConfigured) throw new Error("请先填写 Cloudflare API Token"); await api("/api/system/secrets", "PUT", b); toast("Cloudflare 设置已保存", "ok"); settings(box); }) }, "保存 Cloudflare 设置"),
      h("button", { class: "btn", onclick: act(async () => { const el = document.getElementById("s-cloudflare.api_token"); const t = el ? el.value.trim() : ""; const r = await api("/api/dns/test", "POST", t ? { token: t } : {}); cfTestOut.textContent = "连接成功：可访问 " + r.zoneCount + " 个 Zone" + (r.zones?.length ? "（" + r.zones.map((z) => z.name).join("、") + "）" : "（该 Token 下没有 Zone，请检查权限范围）"); toast("Cloudflare 连接测试成功", "ok"); }) }, "测试连接"),
      h("a", { class: "btn", href: "#/dns" }, "打开 Cloudflare DNS")),
    cfTestOut);
  const pwSource = secInfo?.panelPassword?.source;
  const pwSourceLabel = pwSource === "env" ? "Cloudflare 环境变量 PANEL_PASSWORD" : pwSource === "panel" ? "面板内设置" : pwSource === "generated" ? "自动生成（尚未修改）" : "未知";
  const pwField = (label, id, ph) => h("label", { class: "f" }, h("span", null, label), h("input", { id, type: "password", placeholder: ph || "", autocomplete: "off", disabled: pwSource === "env" }));
  const securityCard = h("div", { class: "card", id: "settings-security" }, h("h2", { style: "margin-top:0" }, "安全 ", !secInfo ? badge("状态未知", "warn") : pwSource === "generated" ? badge("初始密码未修改", "warn") : badge("已配置", "ok")),
    secInfo ? h("div", { class: "small", style: "line-height:1.9" },
      h("div", null, "面板密码：", h("b", null, pwSourceLabel), pwSource === "generated" ? h("span", { class: "muted" }, "（初始密码在 Worker 日志中，请尽快在下方修改）") : null),
      h("div", null, "会话密钥 SESSION_SECRET：", h("b", null, secInfo.sessionSecret?.source === "env" ? "已设置（Cloudflare 环境变量）" : "未设置（由面板密码自动派生）")),
      h("div", null, "加密密钥 KEY_ENCRYPTION_SECRET：", h("b", null, secInfo.keyEncryptionSecret?.configured ? "已设置" : "未设置"), h("span", { class: "muted" }, "（更换后已录入的敏感配置需重新添加）")))
      : h("p", { class: "small muted" }, "安全状态加载失败，请刷新页面重试。"),
    pwSource === "env"
      ? h("p", { class: "small muted", style: "margin-top:8px" }, "当前面板密码由 Cloudflare 环境变量 PANEL_PASSWORD 管理，无法在此修改。请到 Cloudflare 控制台 → Workers → ounerk → Settings → Variables and Secrets 修改 PANEL_PASSWORD；修改后所有会话将失效，需要重新登录。")
      : h("div", null,
        h("div", { class: "fgrid", style: "margin-top:8px" }, pwField("当前密码", "sec-current"), pwField("新密码（至少 6 位）", "sec-new"), pwField("确认新密码", "sec-confirm")),
        h("div", { class: "row" }, h("button", { class: "btn pri", onclick: act(async () => {
          const cur = document.getElementById("sec-current")?.value || "", nw = document.getElementById("sec-new")?.value || "", cf = document.getElementById("sec-confirm")?.value || "";
          if (!cur) throw new Error("请输入当前密码");
          if (nw.length < 6) throw new Error("新密码至少需要 6 位");
          if (nw !== cf) throw new Error("两次输入的新密码不一致");
          await api("/api/system/password", "POST", { currentPassword: cur, newPassword: nw });
          toast("面板密码已修改，所有会话已失效，请重新登录", "ok");
          setTimeout(() => location.reload(), 800);
        }) }, "修改面板密码"))));
  mount(box, h("h1", null, "系统设置"),
    securityCard,
    cfCard,
    h("div", { class: "card" }, h("h2", { style: "margin-top:0" }, "通知与集成"),
      h("div", { class: "fgrid" }, field("Telegram Bot Token", "telegram.bot_token", "123456:ABC…"), field("Telegram Chat ID", "telegram.chat_id", "例如 123456789")),
      h("div", { class: "row" }, h("button", { class: "btn pri", onclick: act(async () => {
          const b = collectSecrets();
          if (!b["telegram.bot_token"] && !b["telegram.chat_id"]) throw new Error("请先填写 Telegram Bot Token 或 Chat ID（留空不会修改已保存的值）");
          await api("/api/system/secrets", "PUT", b); toast("已保存", "ok"); settings(box);
        }) }, "保存"),
        h("button", { class: "btn", onclick: act(async () => {
          const t = document.getElementById("s-telegram.bot_token")?.value.trim(), ch = document.getElementById("s-telegram.chat_id")?.value.trim();
          if (t || ch) toast("测试的是已保存的配置，刚填写的内容请先点「保存」", "err");
          await api("/api/notifications/test", "POST");
        }, { ok: "测试消息已发送" }) }, "发送测试通知"))),
    h("div", { class: "card" }, h("h2", { style: "margin-top:0" }, "登录二步验证（TOTP）"), h("p", null, tp.enabled ? badge("已启用", "ok") : badge("未启用", "warn")), h("button", { class: "btn", onclick: act(totp) }, tp.enabled ? "关闭 TOTP" : "启用 TOTP")),
    h("div", { class: "card" }, h("h2", { style: "margin-top:0" }, "备份与恢复"),
      h("p", { class: "small muted" }, "备份文件中的私钥/凭据是密文，恢复时必须使用与原部署相同的 KEY_ENCRYPTION_SECRET，否则无法解密。请妥善保管备份文件。"),
      h("div", { class: "row" }, h("button", { class: "btn", onclick: act(async () => { const d = await api("/api/backup/export"); download("ounerk-backup-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(d, null, 2), "application/json"); }) }, "导出备份"),
        h("button", { class: "btn", onclick: () => { const i = h("input", { type: "file", accept: ".json" }); i.onchange = act(async () => { const d = JSON.parse(await i.files[0].text()); if (!await confirmBox("导入备份？备份中的账号/任务将合并写入面板。", { danger: false, label: "导入", hint: "恢复需使用与原部署相同的 KEY_ENCRYPTION_SECRET，否则私钥无法解密。" })) return; const r = await api("/api/backup/import", "POST", d); toast("恢复完成：" + Object.entries(r).map(([k, v]) => k + " " + v).join("、"), "ok"); window.__reloadAccounts?.(); }); i.click(); } }, "导入备份"))),
    h("div", { class: "card" }, h("h2", { style: "margin-top:0" }, "关于"), h("p", null, "Ounerk v" + meta.version, " · ", meta.tunnels ? badge("SSH/VNC 隧道可用", "ok") : badge("缺少 Durable Object 绑定", "err")),
      h("p", { class: "small muted" }, "面板密码可在上方「安全」卡片修改（由 PANEL_PASSWORD 环境变量管理时除外）；会话密钥与加密密钥是 Worker Secret，请到 Cloudflare 控制台 → Workers → ounerk → Settings → Variables and Secrets 修改（修改 KEY_ENCRYPTION_SECRET 会使已保存的 OCI 私钥无法解密，已录入的敏感配置需重新添加）。")));
  if ((location.hash.split("?")[1] || "").includes("focus=cloudflare")) {
    cfCard.scrollIntoView({ behavior: "smooth", block: "center" });
    cfCard.classList.add("flash");
    setTimeout(() => cfCard.classList.remove("flash"), 2400);
    document.getElementById("s-cloudflare.api_token")?.focus();
  }
}

/* ============================================================== 代理配置（参照 oci-start 代理配置菜单） */
export async function proxies(box) {
  const load = async () => {
    const [{ items }, { items: accounts }] = await Promise.all([api("/api/proxies"), api("/api/accounts")]);
    const endpoint = (r) => r.type.toLowerCase() + "://" + r.host + ":" + r.port;
    const edit = async (r) => {
      const fields = [
        { name: "name", label: "自定义名称（可选）", value: r?.name || "", placeholder: "如 圣何塞出口" },
        { name: "type", label: "代理类型", type: "select", options: [["HTTP", "HTTP"], ["HTTPS", "HTTPS"], ["SOCKS5", "SOCKS5"]], value: r?.type || "HTTP" },
        { name: "host", label: "主机地址", value: r?.host || "", required: true, placeholder: "IP 或主机名", hint: "不包含协议、端口或路径" },
        { name: "port", label: "端口", type: "number", value: r?.port ?? "", required: true, min: 1, max: 65535 },
        { name: "username", label: "用户名（可选）", value: r?.username || "" },
        ...(r ? [{ name: "passwordMode", label: "密码处理", type: "select", options: [["keep", "保留已保存密码"], ["replace", "填写新密码"], ["clear", "清除密码"]], value: "keep", hint: r.hasPassword ? "已保存密码不会返回编辑表单" : "当前未设置密码" }] : []),
        { name: "password", label: r ? "新密码（密码处理选「填写新密码」时填）" : "密码（可选）", type: "password", trim: false },
        { name: "availableStatus", label: "可用状态", type: "select", options: [["1", "可用"], ["0", "不可用"]], value: String(r?.availableStatus ?? 1), hint: "手动设置会影响代理选用；连接检测也会更新此状态" },
        { name: "forceProxy", label: "强制代理（探测/连接失败拒绝请求，绝不直连）", type: "checkbox", value: !!r?.forceProxy, full: true, hint: "不勾选则允许直连回退：代理不可达时相关请求回退直连" },
        { name: "bindNote", label: "绑定账号：一个账号只能绑定一条代理，勾选已有绑定的账号会将其转移到当前代理；一个都不勾 = 全局共享（未绑代理的账号随机使用）", type: "note", full: true },
        ...accounts.map((a) => ({ name: "acc_" + a.id, label: a.name + "（" + a.region + "）", type: "checkbox", value: !!r?.accountIds?.includes(a.id), full: true }))
      ];
      await formDialog(r ? "编辑代理" : "新增代理", fields, { size: "wide", submit: r ? "保存修改" : "新增代理", onSubmit: async (v) => {
        const body = { name: v.name, type: v.type, host: v.host, port: v.port, username: v.username,
          passwordMode: r ? v.passwordMode : "replace", password: v.password,
          availableStatus: Number(v.availableStatus), forceProxy: v.forceProxy ? 1 : 0,
          accountIds: accounts.filter((a) => v["acc_" + a.id]).map((a) => a.id) };
        if (r) await api("/api/proxies/" + r.id, "PATCH", body); else await api("/api/proxies", "POST", body);
        toast("代理已保存", "ok"); load();
      } });
    };
    const test = async (r) => {
      const x = await api("/api/proxies/" + r.id + "/test", "POST");
      toast(x.connected ? "连接成功（" + x.elapsedMs + " ms）" : "连接未成功：" + (x.error || ""), x.connected ? "ok" : "err");
      load();
    };
    mount(box,
      h("h1", null, "代理配置",
        h("button", { class: "btn pri", onclick: act(() => edit()) }, "＋ 新增代理"),
        h("button", { class: "btn", onclick: act(async () => {
          const x = await api("/api/proxies/test-all", "POST");
          toast("检测全部完成：成功 " + x.successCount + " / 共 " + x.total, x.successCount === x.total ? "ok" : "err"); load();
        }) }, "检测全部"),
        h("button", { class: "btn", onclick: act(load) }, "刷新")),
      h("p", { class: "small muted" }, "共 " + items.length + " 条代理。绑定账号的请求经其代理发出；未绑定的代理进入全局共享池，未绑代理的账号随机使用。可用状态来自已保存配置，检测会更新该状态。"),
      table([
        { title: "名称", render: (r) => h("b", null, r.name || "—") },
        { title: "类型", key: "type" },
        { title: "代理地址", render: (r) => h("span", { class: "mono" }, endpoint(r)) },
        { title: "用户名", render: (r) => r.username || "—" },
        { title: "密码", render: (r) => r.hasPassword ? h("button", { class: "btn sm", onclick: act(async () => {
            const x = await api("/api/proxies/" + r.id + "/password");
            await modal({ title: "代理密码", body: h("div", null, h("p", { class: "mono" }, x.password || "未设置密码"), h("p", { class: "small muted" }, "仅临时显示，关闭后清除。")), actions: [{ label: "关闭", run: (c) => c() }] });
          }) }, "查看") : "—" },
        { title: "绑定账号", render: (r) => r.accountNames?.length ? r.accountNames.join("、") : badge("全局共享", "info") },
        { title: "代理策略", render: (r) => r.forceProxy ? badge("强制代理", "warn") : "允许直连回退" },
        { title: "可用状态", render: (r) => r.availableStatus === 1 ? badge("可用", "ok") : badge("不可用", "err") },
        { title: "操作", render: (r) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: act(() => edit(r)) }, "编辑"),
          h("button", { class: "btn sm", onclick: act(() => test(r)) }, "检测"),
          h("button", { class: "btn sm dan", onclick: act(async () => {
            const hint = r.accountNames?.length ? "当前绑定 " + r.accountNames.length + " 个账号；删除后这些账号会重新使用全局共享代理策略。" : "";
            if (await confirmBox("删除代理「" + (r.name || endpoint(r)) + "」及其账号绑定？", { hint })) { await api("/api/proxies/" + r.id, "DELETE"); toast("代理已删除", "ok"); load(); }
          }) }, "删除")) }
      ], items, { empty: "暂无代理。点击「新增代理」添加，绑定账号后该账号的 OCI API 请求经代理发出。" }));
  };
  await load();
}
