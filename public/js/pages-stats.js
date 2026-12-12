import { api, h, mount, store, toast, act, table, short, requireAccount, acc, download } from "./core.js";

/* ============================================================== 通用：格式化 / 图表 */
const COLORS = ["#2563eb", "#16a34a", "#0ea5e9", "#9333ea", "#0891b2", "#dc2626", "#4f46e5", "#db2777", "#64748b"];
const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"];
const fmtB = (n, digits = 2) => { n = Number(n) || 0; let i = 0; while (n >= 1000 && i < UNITS.length - 1) { n /= 1000; i++; } return (i ? n.toFixed(digits) : String(Math.round(n))) + " " + UNITS[i]; };
const pad = (n) => String(n).padStart(2, "0");
const fmtDT = (ms) => { const d = new Date(ms); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()); };
const toLocalInput = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
const toYmd = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const niceCeil = (v) => { if (v <= 0) return 1; const e = Math.pow(10, Math.floor(Math.log10(v))); const f = v / e; const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; return (steps.find((x) => f <= x + 1e-9) || 10) * e; };
const svgNS = "http://www.w3.org/2000/svg";
const S = (tag, attrs = {}, ...kids) => { const el = document.createElementNS(svgNS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); kids.forEach((k) => k && el.append(k)); return el; };
const csvCell = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const exportCsv = (name, header, rows) => download(name, "\ufeff" + [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
const money = (v, cur) => { try { return new Intl.NumberFormat("zh-CN", { style: "currency", currency: cur || "USD", minimumFractionDigits: 2, maximumFractionDigits: Math.abs(v) >= 1 ? 2 : 4 }).format(v); } catch { return v.toFixed(Math.abs(v) >= 1 ? 2 : 4) + " " + (cur || ""); } };

function chartBox() { return h("div", { class: "chart" }); }
function tooltipOf(box) { const t = h("div", { class: "chart-tip hide" }); box.append(t); return t; }
function placeTip(box, tip, clientX, clientY) {
  const r = box.getBoundingClientRect(); const w = tip.offsetWidth || 160;
  let x = clientX - r.left + 14; if (x + w > r.width - 4) x = clientX - r.left - w - 14;
  tip.style.left = Math.max(4, x) + "px"; tip.style.top = Math.max(4, clientY - r.top - 20) + "px";
}

/** 折线/面积图：series = [{name,color,pts:[{t,v}]}]；valueFmt 用于提示框，axisFmt(v, step) 用于纵轴。 */
function lineChart(box, { series, valueFmt = fmtB, height = 300 }) {
  box.replaceChildren();
  const hidden = new Set();
  const legend = h("div", { class: "legend" });
  const stage = h("div", { class: "chart-stage" });
  box.append(legend, stage);
  const tip = tooltipOf(stage);
  const all = series.flatMap((s) => s.pts);
  if (!all.length) { stage.append(h("div", { class: "empty" }, "该时间范围没有数据（实例可能刚创建，或缺少 Monitoring 读取权限）")); return; }
  const draw = () => {
    stage.querySelectorAll("svg").forEach((n) => n.remove());
    const W = 1000, H = height, L = 70, R = 18, T = 14, B = 34, pw = W - L - R, ph = H - T - B;
    const vis = series.filter((s) => !hidden.has(s.name));
    const tMin = Math.min(...all.map((p) => p.t)), tMax = Math.max(...all.map((p) => p.t));
    const vMax = niceCeil(Math.max(1, ...vis.flatMap((s) => s.pts.map((p) => p.v))));
    let div = 1, unit = "B"; for (let i = UNITS.length - 1; i >= 0; i--) { if (vMax >= Math.pow(1000, i) || i === 0) { div = Math.pow(1000, i); unit = UNITS[i]; break; } }
    const X = (t) => L + (tMax === tMin ? pw / 2 : ((t - tMin) / (tMax - tMin)) * pw), Y = (v) => T + ph - (v / vMax) * ph;
    const svg = S("svg", { viewBox: "0 0 " + W + " " + H, class: "chart-svg", role: "img" });
    for (let i = 0; i <= 5; i++) {
      const v = (vMax / 5) * i, y = Y(v);
      svg.append(S("line", { x1: L, x2: W - R, y1: y, y2: y, class: "grid-line" }));
      const tx = S("text", { x: L - 8, y: y + 4, "text-anchor": "end", class: "axis-text" }); tx.textContent = (v / div).toFixed(div === 1 ? 0 : 1) + " " + unit; svg.append(tx);
    }
    const span = tMax - tMin;
    for (let i = 0; i <= 5; i++) {
      const t = tMin + (span / 5) * i, d = new Date(t);
      const tx = S("text", { x: X(t), y: H - 10, "text-anchor": i === 0 ? "start" : i === 5 ? "end" : "middle", class: "axis-text" });
      tx.textContent = span > 2 * 86400000 ? pad(d.getMonth() + 1) + "-" + pad(d.getDate()) : pad(d.getHours()) + ":" + pad(d.getMinutes()); svg.append(tx);
    }
    for (const s of vis) {
      if (!s.pts.length) continue;
      const line = s.pts.map((p, i) => (i ? "L" : "M") + X(p.t).toFixed(1) + " " + Y(p.v).toFixed(1)).join(" ");
      svg.append(S("path", { d: line + " L" + X(s.pts[s.pts.length - 1].t).toFixed(1) + " " + Y(0) + " L" + X(s.pts[0].t).toFixed(1) + " " + Y(0) + " Z", fill: s.color, "fill-opacity": ".10" }));
      svg.append(S("path", { d: line, fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "round" }));
    }
    const guide = S("line", { y1: T, y2: T + ph, class: "guide hide" }); svg.append(guide);
    const ts = [...new Set(all.map((p) => p.t))].sort((a, b) => a - b);
    const at = new Map(series.map((s) => [s.name, new Map(s.pts.map((p) => [p.t, p.v]))]));
    svg.addEventListener("mousemove", (e) => {
      const r = svg.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * W;
      let lo = 0, hi = ts.length - 1; while (lo < hi) { const mid = (lo + hi) >> 1; if (X(ts[mid]) < x) lo = mid + 1; else hi = mid; }
      const j = lo > 0 && Math.abs(X(ts[lo - 1]) - x) < Math.abs(X(ts[lo]) - x) ? lo - 1 : lo, t = ts[j];
      guide.setAttribute("x1", X(t)); guide.setAttribute("x2", X(t)); guide.classList.remove("hide");
      tip.replaceChildren(h("div", { class: "tip-t" }, fmtDT(t)), ...vis.map((s) => h("div", null, h("i", { class: "dot", style: "background:" + s.color }), s.name + "：" + valueFmt(at.get(s.name).get(t) || 0))));
      tip.classList.remove("hide"); placeTip(stage, tip, e.clientX, e.clientY);
    });
    svg.addEventListener("mouseleave", () => { guide.classList.add("hide"); tip.classList.add("hide"); });
    stage.prepend(svg);
  };
  mount(legend, series.map((s) => h("button", { class: "chip", type: "button", onclick: (e) => { hidden.has(s.name) ? hidden.delete(s.name) : hidden.add(s.name); e.currentTarget.classList.toggle("off", hidden.has(s.name)); draw(); } }, h("i", { class: "dot", style: "background:" + s.color }), s.name)));
  draw();
}

/** 堆叠柱状图：buckets = [{label, parts:{key:value}}]；keys = [{key,color}] */
function stackedBars(box, { buckets, keys, valueFmt, height = 300 }) {
  box.replaceChildren();
  const legend = h("div", { class: "legend" }, keys.map((k) => h("span", { class: "chip static" }, h("i", { class: "dot", style: "background:" + k.color }), k.key)));
  const stage = h("div", { class: "chart-stage" }); box.append(legend, stage);
  const tip = tooltipOf(stage);
  const totals = buckets.map((b) => keys.reduce((n, k) => n + (b.parts[k.key] || 0), 0));
  const W = 1000, H = height, L = 76, R = 14, T = 14, B = 40, pw = W - L - R, ph = H - T - B;
  const vMax = niceCeil(Math.max(0.0001, ...totals));
  const svg = S("svg", { viewBox: "0 0 " + W + " " + H, class: "chart-svg", role: "img" });
  for (let i = 0; i <= 5; i++) {
    const v = (vMax / 5) * i, y = T + ph - (v / vMax) * ph;
    svg.append(S("line", { x1: L, x2: W - R, y1: y, y2: y, class: "grid-line" }));
    const tx = S("text", { x: L - 8, y: y + 4, "text-anchor": "end", class: "axis-text" }); tx.textContent = valueFmt(v, true); svg.append(tx);
  }
  const n = buckets.length, slot = pw / Math.max(1, n), bw = Math.min(46, slot * 0.72), every = Math.ceil(n / 12);
  buckets.forEach((b, i) => {
    const x = L + slot * i + (slot - bw) / 2; let acc = 0;
    for (const k of keys) {
      const v = b.parts[k.key] || 0; if (!v) continue;
      const y1 = T + ph - ((acc + v) / vMax) * ph, hh = (v / vMax) * ph; acc += v;
      svg.append(S("rect", { x, y: y1, width: bw, height: Math.max(0.5, hh), fill: k.color, rx: 1.5 }));
    }
    if (i % every === 0) { const tx = S("text", { x: x + bw / 2, y: H - 14, "text-anchor": "middle", class: "axis-text" }); tx.textContent = b.short; svg.append(tx); }
    const hit = S("rect", { x: L + slot * i, y: T, width: slot, height: ph, fill: "transparent" });
    hit.addEventListener("mousemove", (e) => {
      tip.replaceChildren(h("div", { class: "tip-t" }, b.label + "  合计 " + valueFmt(totals[i])), ...keys.filter((k) => b.parts[k.key]).sort((a, c) => b.parts[c.key] - b.parts[a.key]).map((k) => h("div", null, h("i", { class: "dot", style: "background:" + k.color }), k.key + "：" + valueFmt(b.parts[k.key]))));
      tip.classList.remove("hide"); placeTip(stage, tip, e.clientX, e.clientY);
    });
    hit.addEventListener("mouseleave", () => tip.classList.add("hide"));
    svg.append(hit);
  });
  stage.prepend(svg);
}

const statCard = (value, label, sub) => h("div", { class: "card stat-card" }, h("div", { class: "stat" }, value), h("div", { class: "muted" }, label), sub ? h("div", { class: "small muted" }, sub) : null);
const sel = (opts, val) => h("select", null, opts.map(([v, l]) => h("option", { value: v, selected: String(v) === String(val ?? "") }, l)));
const field = (label, el, cls = "") => h("label", { class: "f " + cls }, h("span", null, label), el);
const chip = (label, fn) => h("button", { class: "chip", type: "button", onclick: fn }, label);
const note = (t) => h("p", { class: "small muted", style: "margin:10px 2px 0" }, t);

/* ============================================================== 流量统计 */
export async function traffic(box) {
  if (!requireAccount(box)) return;
  const FREE_TIER_OUT = 10e12;                                    // Free Tier / PAYG 每月 10 TB 出站免费额度
  const now = new Date();
  const q = { region: "", compartmentId: "", instanceId: "", vnicId: "", interval: "1h", start: new Date(now.getTime() - 7 * 86400000), end: now };
  let meta = null, last = null;
  const monthBox = h("div"), summary = h("div"), chartCard = h("div", { class: "card" }), tableBox = h("div");
  const filters = h("div", { class: "card filters" });

  const loadMeta = async () => {
    const p = new URLSearchParams(); if (q.region) p.set("region", q.region); if (q.compartmentId) p.set("compartmentId", q.compartmentId);
    meta = await api(acc() + "/traffic/meta" + (p.toString() ? "?" + p : ""));
    q.region = meta.region; q.compartmentId = meta.compartmentId;
    if (q.instanceId && !meta.instances.some((i) => i.id === q.instanceId)) { q.instanceId = ""; q.vnicId = ""; }
  };
  const drawFilters = () => {
    const regionSel = sel(meta.regions.map((r) => [r.name, r.name + (r.isHome ? "（主区域）" : "")]), q.region);
    const compSel = sel(meta.compartments.map((c) => [c.id, c.name]), q.compartmentId);
    const instSel = sel([["", "全部实例"], ...meta.instances.map((i) => [i.id, i.name + " · " + i.state])], q.instanceId);
    const vn = meta.vnics.filter((v) => !q.instanceId || v.instanceId === q.instanceId);
    const vnicSel = sel([["", "全部 VNIC"], ...vn.map((v) => [v.vnicId, (v.nicIndex === 0 ? "主网卡" : "网卡 " + v.nicIndex) + " · " + short(v.vnicId, 8)])], q.vnicId);
    const intSel = sel([["1m", "1 分钟"], ["5m", "5 分钟"], ["1h", "1 小时"], ["1d", "1 天"]], q.interval);
    const sIn = h("input", { type: "datetime-local", value: toLocalInput(q.start) }), eIn = h("input", { type: "datetime-local", value: toLocalInput(q.end) });
    regionSel.onchange = act(async () => { q.region = regionSel.value; q.instanceId = ""; q.vnicId = ""; await loadMeta(); drawFilters(); });
    compSel.onchange = act(async () => { q.compartmentId = compSel.value; q.instanceId = ""; q.vnicId = ""; await loadMeta(); drawFilters(); });
    instSel.onchange = () => { q.instanceId = instSel.value; q.vnicId = ""; drawFilters(); };
    vnicSel.onchange = () => { q.vnicId = vnicSel.value; };
    intSel.onchange = () => { q.interval = intSel.value; };
    const run = act(async () => { q.start = new Date(sIn.value); q.end = new Date(eIn.value); if (isNaN(q.start) || isNaN(q.end) || q.start >= q.end) throw new Error("开始时间需早于结束时间"); q.interval = intSel.value; q.vnicId = vnicSel.value; await query(); });
    const preset = (label, ms, interval, fromMonth) => chip(label, () => { q.end = new Date(); q.start = fromMonth ? new Date(q.end.getFullYear(), q.end.getMonth(), 1) : new Date(q.end.getTime() - ms); q.interval = interval; drawFilters(); act(query)({ currentTarget: null }); });
    mount(filters,
      h("div", { class: "filter-row" }, field("区域", regionSel), field("区间（Compartment）", compSel), field("实例", instSel), field("VNIC", vnicSel), field("间隔", intSel), field("开始", sIn, "wide"), field("结束", eIn, "wide"), h("button", { class: "btn pri", style: "align-self:flex-end;margin-bottom:10px", onclick: run }, "查询")),
      h("div", { class: "row" }, h("span", { class: "small muted" }, "快速范围："), preset("近 1 小时", 3600e3, "1m"), preset("近 24 小时", 86400e3, "5m"), preset("近 7 天", 7 * 86400e3, "1h"), preset("本月", 0, "1d", true), preset("近 30 天", 30 * 86400e3, "1d")));
  };

  const query = async () => {
    mount(summary, h("div", { class: "empty" }, h("span", { class: "spin" })));
    let d; try { d = await api(acc() + "/traffic", "POST", { region: q.region, compartmentId: q.compartmentId, instanceId: q.instanceId || undefined, vnicId: q.vnicId || undefined, interval: q.interval, start: q.start.toISOString(), end: q.end.toISOString() }); }
    catch (e) { mount(summary, h("div", { class: "card" }, h("b", null, "查询失败"), h("p", null, e.message), h("p", { class: "small muted" }, "需要对 oci_vcn 指标的读取权限（read metrics）。"))); mount(chartCard); mount(tableBox); return; }
    last = d; render(d);
  };

  const render = (d) => {
    const t = d.totals;
    mount(summary, h("div", { class: "grid" },
      statCard(fmtB(t.outboundBytes), "出站总量（计费）", "区间 " + fmtDT(Date.parse(d.start)) + " → " + fmtDT(Date.parse(d.end))),
      statCard(fmtB(t.inboundBytes), "入站总量（免费）"),
      statCard(fmtB(t.peakOutBytes), "出站峰值（每" + ({ "1m": "分钟", "5m": "5 分钟", "1h": "小时", "1d": "天" }[d.interval]) + "）", t.peakOutAt ? fmtDT(t.peakOutAt) : "—"),
      statCard(((t.avgOutBytesPerSec * 8) / 1e6).toFixed(3) + " Mbps", "平均出站速率")));
    const box2 = chartBox();
    mount(chartCard,
      h("div", { class: "row sp", style: "margin-bottom:8px" }, h("b", null, "📊 流量趋势"), h("div", { class: "row" },
        h("button", { class: "btn sm", onclick: act(loadMonth) }, "↻ 刷新汇总"),
        h("button", { class: "btn sm", onclick: () => exportCsv("traffic-" + toYmd(new Date()) + ".csv", ["时间", "入站(字节)", "出站(字节)"], (() => { const m = new Map(); d.series.inbound.forEach((p) => m.set(p.t, [p.t, p.v, 0])); d.series.outbound.forEach((p) => { const r = m.get(p.t) || [p.t, 0, 0]; r[2] = p.v; m.set(p.t, r); }); return [...m.values()].sort((a, b) => a[0] - b[0]).map((r) => [new Date(r[0]).toISOString(), r[1], r[2]]); })()) }, "导出 CSV"))),
      box2, note("数据源：OCI Monitoring（oci_vcn 命名空间 VnicToNetworkBytes / VnicFromNetworkBytes）。需要相应指标读取权限；指标存在数分钟延迟。"));
    lineChart(box2, { series: [{ name: "出站", color: COLORS[0], pts: d.series.outbound }, { name: "入站", color: COLORS[1], pts: d.series.inbound }] });
    const sum = d.vnics.reduce((n, v) => n + v.totalBytes, 0) || 1;
    mount(tableBox, h("h2", null, "按网卡明细"), table([
      { title: "实例", render: (v) => v.instanceName ? h("b", null, v.instanceName) : h("span", { class: "muted" }, "（未知）") },
      { title: "VNIC", render: (v) => h("span", { class: "mono", title: v.vnicId }, short(v.vnicId, 10)) },
      { title: "出站", render: (v) => fmtB(v.outboundBytes) }, { title: "入站", render: (v) => fmtB(v.inboundBytes) }, { title: "合计", render: (v) => fmtB(v.totalBytes) },
      { title: "占比", render: (v) => h("div", { class: "share" }, h("div", { class: "bar" }, h("i", { style: "width:" + ((v.totalBytes / sum) * 100).toFixed(1) + "%" })), h("span", { class: "small" }, ((v.totalBytes / sum) * 100).toFixed(1) + "%")) }
    ], d.vnics, { empty: "该范围内没有网卡产生流量数据" }));
  };

  const loadMonth = async () => {
    mount(monthBox, h("div", { class: "card" }, h("span", { class: "spin" })));
    const ms = new Date(); const start = new Date(Date.UTC(ms.getUTCFullYear(), ms.getUTCMonth(), 1));
    let d; try { d = await api(acc() + "/traffic", "POST", { region: q.region, compartmentId: q.compartmentId, interval: "1d", start: start.toISOString(), end: ms.toISOString() }); }
    catch (e) { mount(monthBox, h("div", { class: "card muted" }, "本月汇总获取失败：" + e.message)); return; }
    const used = d.totals.outboundBytes, pct = Math.min(100, (used / FREE_TIER_OUT) * 100);
    const daysIn = new Date(ms.getUTCFullYear(), ms.getUTCMonth() + 1, 0).getDate(), elapsed = Math.max(1, ms.getUTCDate() - 1 + ms.getUTCHours() / 24);
    const proj = (used / elapsed) * daysIn, tone = pct >= 90 ? "err" : pct >= 70 ? "warn" : "ok";
    mount(monthBox, h("div", { class: "card" },
      h("div", { class: "row sp" }, h("b", null, "本月出站用量（UTC 自然月）"), h("span", { class: "badge " + tone }, pct.toFixed(1) + "%")),
      h("div", { class: "progress " + tone }, h("i", { style: "width:" + pct.toFixed(2) + "%" })),
      h("div", { class: "row sp small muted", style: "margin-top:6px" }, h("span", null, "已用 " + fmtB(used) + " / 免费额度 10 TB"), h("span", null, "按当前速度预计月底 " + fmtB(proj))),
      note("免费额度以 Oracle 官方为准；入站流量不计费。统计范围：当前区域与区间内的全部网卡。")));
  };

  try { await loadMeta(); } catch (e) { mount(box, h("h1", null, "流量统计"), h("div", { class: "card" }, h("b", null, "无法读取实例/网卡信息"), h("p", null, e.message))); return; }
  mount(box, h("h1", null, "流量统计", h("span", { class: "small muted", style: "font-weight:400" }, "VNIC 入站 / 出站流量趋势")), monthBox, filters, summary, chartCard, tableBox);
  drawFilters(); loadMonth(); query();
}

/* ============================================================== 费用分析 */
export async function cost(box) {
  if (!requireAccount(box)) return;
  const q = { report: "service", granularity: "DAILY", queryType: "COST", start: "", end: "" };
  const today = new Date(); q.start = toYmd(new Date(today.getFullYear(), today.getMonth(), 1)); q.end = toYmd(today);
  const filters = h("div", { class: "card filters" }), out = h("div");
  let last = null;

  const drawFilters = () => {
    const rep = sel([["service", "按服务列出的成本"], ["service_sku", "按服务 + SKU"], ["compartment", "按区间"], ["resource", "按资源"], ["region", "按区域"]], q.report);
    const gran = sel([["DAILY", "按天"], ["MONTHLY", "按月"], ["TOTAL", "区间汇总"]], q.granularity);
    const typ = sel([["COST", "费用"], ["USAGE", "用量"]], q.queryType);
    const s = h("input", { type: "date", value: q.start }), e = h("input", { type: "date", value: q.end });
    const run = act(async () => { q.report = rep.value; q.granularity = gran.value; q.queryType = typ.value; q.start = s.value; q.end = e.value; await query(); });
    const range = (label, f) => chip(label, () => { const [a, b] = f(); q.start = toYmd(a); q.end = toYmd(b); drawFilters(); act(query)({ currentTarget: null }); });
    const day = (n) => new Date(Date.now() - n * 86400000);
    mount(filters,
      h("div", { class: "filter-row" }, field("报告类型", rep), field("粒度", gran), field("查询类型", typ), field("开始日期", s, "wide"), field("结束日期", e, "wide"), h("button", { class: "btn pri", style: "align-self:flex-end;margin-bottom:10px", onclick: run }, "查询")),
      h("div", { class: "row" }, h("span", { class: "small muted" }, "快速范围："),
        range("本月", () => [new Date(today.getFullYear(), today.getMonth(), 1), today]), range("上月", () => [new Date(today.getFullYear(), today.getMonth() - 1, 1), new Date(today.getFullYear(), today.getMonth(), 0)]),
        range("近 30 天", () => [day(29), today]), range("近 90 天", () => [day(89), today]), range("今年", () => [new Date(today.getFullYear(), 0, 1), today])));
  };

  const query = async () => {
    if (q.start > q.end) { mount(out, h("div", { class: "card" }, h("b", null, "日期范围不正确"), h("p", null, "开始日期需不晚于结束日期。"))); return; }
    mount(out, h("div", { class: "empty" }, h("span", { class: "spin" })));
    let d; try { d = await api(acc() + "/cost", "POST", { report: q.report, granularity: q.granularity, queryType: q.queryType, startDate: q.start, endDate: q.end }); }
    catch (e) { mount(out, h("div", { class: "card" }, h("b", null, "查询失败"), h("p", null, e.message))); return; }
    last = d; render(d);
  };

  const render = (d) => {
    const isCost = d.queryType === "COST", val = (r) => (isCost ? r.amount : r.qty), cur = d.currency;
    const fmt = (v, axis) => (isCost ? (axis ? (cur ? new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 }).format(v) : v.toFixed(2)) : money(v, cur)) : (Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(2)));
    if (!d.rows.length) {
      mount(out, h("div", { class: "card empty" }, "该区间没有" + (isCost ? "计费" : "用量") + "记录。", h("div", { class: "small", style: "margin-top:8px" }, "Free Tier 范围内通常没有费用；PAYG 账号需要 Cost Management / Usage 读取权限。已使用主区域 " + d.usageRegion + " 的 Usage API。"))); return;
    }
    const byLabel = new Map(); for (const r of d.rows) byLabel.set(r.label, (byLabel.get(r.label) || 0) + val(r));
    const ranked = [...byLabel.entries()].map(([label, v]) => ({ label, v, unit: d.rows.find((r) => r.label === label)?.unit })).sort((a, b) => b.v - a.v);
    const total = ranked.reduce((n, r) => n + r.v, 0);
    const units = new Set(d.rows.map((r) => r.unit).filter(Boolean));
    const top = ranked.slice(0, 8).map((r) => r.label), keys = top.map((k, i) => ({ key: k, color: COLORS[i % COLORS.length] }));
    if (ranked.length > 8) keys.push({ key: "其他", color: "#94a3b8" });
    const keyOf = (label) => (top.includes(label) ? label : "其他");
    const bucketKey = (t) => (d.granularity === "MONTHLY" ? String(t).slice(0, 7) : String(t).slice(0, 10));
    const bmap = new Map(); for (const r of d.rows) { const k = bucketKey(r.time); const b = bmap.get(k) || {}; b[keyOf(r.label)] = (b[keyOf(r.label)] || 0) + val(r); bmap.set(k, b); }
    const buckets = [...bmap.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, parts]) => ({ label: k, short: d.granularity === "MONTHLY" ? k : k.slice(5), parts, total: Object.values(parts).reduce((n, v) => n + v, 0) }));
    const peak = buckets.reduce((best, b) => (b.total > best.total ? b : best), { total: 0, label: "" });
    const dayCount = Math.max(1, Math.round((Date.parse(d.end) - Date.parse(d.start)) / 86400000) + 1);
    const meaningfulTotal = isCost || units.size <= 1;
    const box2 = chartBox();

    mount(out, h("div", { class: "grid" },
      statCard(meaningfulTotal ? fmt(total) + (!isCost && [...units][0] ? " " + [...units][0] : "") : "—", isCost ? "区间总费用" : "区间总用量", d.start + " → " + d.end),
      statCard(meaningfulTotal ? fmt(total / (d.granularity === "MONTHLY" ? Math.max(1, buckets.length) : dayCount)) : "—", d.granularity === "MONTHLY" ? "月均" : "日均"),
      statCard(peak.label ? fmt(peak.total) : "—", d.granularity === "TOTAL" ? "最大单项" : "峰值", d.granularity === "TOTAL" ? ranked[0]?.label : peak.label),
      statCard(String(ranked.length), "项目数", ({ service: "服务", service_sku: "服务/SKU", compartment: "区间", resource: "资源", region: "区域" })[d.report])),
      d.truncated ? h("div", { class: "card", style: "border-color:var(--warn)" }, "结果较多，仅显示前 3000 条记录，请缩小日期范围。") : null,
      h("div", { class: "card" },
        h("div", { class: "row sp", style: "margin-bottom:8px" }, h("b", null, d.granularity === "TOTAL" ? "📊 排名" : "📊 " + (isCost ? "费用" : "用量") + "趋势（" + (d.granularity === "MONTHLY" ? "按月" : "按天") + "）"),
          h("button", { class: "btn sm", onclick: () => exportCsv("cost-" + q.start + "_" + q.end + ".csv", ["时间", "名称", isCost ? "金额" : "用量", "单位/币种"], d.rows.map((r) => [r.time, r.label, isCost ? r.amount : r.qty, isCost ? r.currency || "" : r.unit || ""])) }, "导出 CSV")),
        box2,
        note("数据源：OCI Usage API（RequestSummarizedUsages），使用主区域 " + d.usageRegion + "。Free Tier 账号可能没有费用数据；需要 Cost Management / Usage 读取权限。")),
      h("h2", null, "明细（按" + ({ service: "服务", service_sku: "服务 / SKU", compartment: "区间", resource: "资源", region: "区域" })[d.report] + "）"),
      table([
        { title: "#", render: (r) => String(ranked.indexOf(r) + 1) },
        { title: "名称", render: (r) => h("span", { class: r.label.startsWith("ocid1.") ? "mono" : "", title: r.label }, r.label.startsWith("ocid1.") ? short(r.label, 16) : r.label) },
        { title: isCost ? "金额" : "用量", render: (r) => fmt(r.v) + (!isCost && r.unit ? " " + r.unit : "") },
        { title: "占比", render: (r) => { const p = meaningfulTotal && total ? (r.v / total) * 100 : 0; return h("div", { class: "share" }, h("div", { class: "bar" }, h("i", { style: "width:" + p.toFixed(1) + "%" })), h("span", { class: "small" }, p.toFixed(1) + "%")); } }
      ], ranked.slice(0, 200)));

    if (d.granularity === "TOTAL") {
      const mx = Math.max(...ranked.map((r) => r.v), 0.0001);
      box2.append(h("div", { class: "hbars" }, ranked.slice(0, 12).map((r, i) => h("div", { class: "hbar" }, h("span", { class: "hl", title: r.label }, r.label.startsWith("ocid1.") ? short(r.label, 14) : r.label), h("div", { class: "bar" }, h("i", { style: "width:" + ((r.v / mx) * 100).toFixed(1) + "%;background:" + COLORS[i % COLORS.length] })), h("span", { class: "hv" }, fmt(r.v))))));
    } else stackedBars(box2, { buckets, keys, valueFmt: fmt });
  };

  mount(box, h("h1", null, "费用分析", h("span", { class: "small muted", style: "font-weight:400" }, "OCI Usage API · 费用与用量")), filters, out);
  drawFilters(); query();
}
