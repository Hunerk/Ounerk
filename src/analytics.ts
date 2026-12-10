import { fjson, listAll, readAccount, signedRequest } from "./oci-features";
import type { AccountConfig, FeatureEnv } from "./oci-features";

const enc = encodeURIComponent;
const REGION_RE = /^[a-z]{2}-[a-z]+-\d$/;
const OCID_RE = /^ocid1\.[a-z]+\.[a-z0-9]+\.[a-z0-9-]*\.[a-z0-9]+$/i;
const INTERVAL_SEC: Record<string, number> = { "1m": 60, "5m": 300, "1h": 3600, "1d": 86400 };
const MAX_POINTS = 2000;

type MetricData = { name?: string; dimensions?: Record<string, string>; aggregatedDatapoints?: Array<{ timestamp: string; value: number }> };
const withRegion = (c: AccountConfig, region?: string | null): AccountConfig => (region && REGION_RE.test(region) ? { ...c, region } : c);

/** OCI Monitoring：POST /20180401/metrics/actions/summarizeMetricsData（compartmentId 是 URL 参数，请求体就是 details，主机是 telemetry.<region>） */
export async function summarizeVnic(c: AccountConfig, compartmentId: string, query: string, start: Date, end: Date): Promise<MetricData[]> {
  const subtree = compartmentId === c.tenancyOCID ? "&compartmentIdInSubtree=true" : "";
  const x = await signedRequest(c, "POST", "/20180401/metrics/actions/summarizeMetricsData?compartmentId=" + enc(compartmentId) + subtree,
    JSON.stringify({ namespace: "oci_vcn", query, startTime: start.toISOString(), endTime: end.toISOString() }), "telemetry");
  if (!x.response.ok) throw new Error("OCI Monitoring " + x.response.status + ": " + x.text.slice(0, 500));
  return JSON.parse(x.text) as MetricData[];
}

/** 本月（UTC）出站字节数，供“流量守护”规则使用；只算出站，因为 OCI 只对出站计费。 */
export async function monthOutboundBytes(c: AccountConfig): Promise<number> {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const data = await summarizeVnic(c, c.compartmentOCID, "VnicToNetworkBytes[1d].groupBy(resourceId).sum()", start, now);
  return data.reduce((n, m) => n + (m.aggregatedDatapoints || []).reduce((a, p) => a + Number(p.value || 0), 0), 0);
}

/* ------------------------------------------------------------------ 流量 */

export async function trafficMeta(env: FeatureEnv, c: AccountConfig, u: URL) {
  const region = u.searchParams.get("region") || c.region;
  const cc = withRegion(c, region);
  const compartmentId = u.searchParams.get("compartmentId") || c.compartmentOCID;
  if (!OCID_RE.test(compartmentId)) throw new Error("区间 OCID 无效");

  const regions = await signedRequest(c, "GET", "/20160918/tenancies/" + enc(c.tenancyOCID) + "/regionSubscriptions", undefined, "identity")
    .then((x) => (x.response.ok ? (JSON.parse(x.text) as Array<{ regionName: string; isHomeRegion?: boolean }>) : []), () => []);
  const comps = await signedRequest(c, "GET", "/20160918/compartments?compartmentId=" + enc(c.tenancyOCID) + "&compartmentIdInSubtree=true&accessLevel=ANY&lifecycleState=ACTIVE&limit=200", undefined, "identity")
    .then((x) => (x.response.ok ? (JSON.parse(x.text) as Array<{ id: string; name: string }>) : []), () => []);
  const [instances, attachments] = await Promise.all([
    listAll(cc, "/20160918/instances?compartmentId=" + enc(compartmentId) + "&limit=100"),
    listAll(cc, "/20160918/vnicAttachments?compartmentId=" + enc(compartmentId) + "&limit=100")
  ]);
  const live = attachments.filter((a: any) => a.vnicId && a.lifecycleState === "ATTACHED");
  return {
    region, compartmentId,
    regions: (regions.length ? regions : [{ regionName: c.region, isHomeRegion: true }]).map((r) => ({ name: r.regionName, isHome: !!r.isHomeRegion })),
    compartments: [{ id: c.tenancyOCID, name: "根区间（含全部子区间）" }, ...comps.map((x) => ({ id: x.id, name: x.name }))],
    instances: instances.filter((i: any) => i.lifecycleState !== "TERMINATED").map((i: any) => ({ id: i.id, name: i.displayName, state: i.lifecycleState })),
    vnics: live.map((a: any) => ({ vnicId: a.vnicId, instanceId: a.instanceId, name: a.displayName || "", nicIndex: a.nicIndex ?? 0 }))
  };
}

export async function trafficQuery(c: AccountConfig, b: any) {
  const cc = withRegion(c, b.region);
  const compartmentId = String(b.compartmentId || c.compartmentOCID);
  if (!OCID_RE.test(compartmentId)) throw new Error("区间 OCID 无效");
  const interval = String(b.interval || "1h");
  const sec = INTERVAL_SEC[interval];
  if (!sec) throw new Error("间隔只支持 1m / 5m / 1h / 1d");
  const start = new Date(b.start), end = new Date(b.end || Date.now());
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) throw new Error("时间范围无效");
  const points = Math.ceil((end.getTime() - start.getTime()) / 1000 / sec);
  if (points > MAX_POINTS) throw new Error("该时间范围在 " + interval + " 间隔下有 " + points + " 个数据点（上限 " + MAX_POINTS + "），请缩短时间范围或增大间隔");

  const [instances, attachments] = await Promise.all([
    listAll(cc, "/20160918/instances?compartmentId=" + enc(compartmentId) + "&limit=100"),
    listAll(cc, "/20160918/vnicAttachments?compartmentId=" + enc(compartmentId) + "&limit=100")
  ]);
  const instName = new Map<string, string>(instances.map((i: any) => [i.id, i.displayName]));
  const v2i = new Map<string, string>(attachments.filter((a: any) => a.vnicId).map((a: any) => [a.vnicId, a.instanceId]));

  let filter = "";
  let allowed: Set<string> | null = null;
  if (b.vnicId) {
    if (!OCID_RE.test(String(b.vnicId))) throw new Error("VNIC OCID 无效");
    filter = '{resourceId = "' + b.vnicId + '"}'; allowed = new Set([String(b.vnicId)]);
  } else if (b.instanceId) {
    allowed = new Set(attachments.filter((a: any) => a.instanceId === b.instanceId && a.vnicId).map((a: any) => a.vnicId));
    if (!allowed.size) return emptyTraffic(start, end, interval);
  }
  const q = (metric: string) => metric + "[" + interval + "]" + filter + ".groupBy(resourceId).sum()";
  const [inb, outb] = await Promise.all([
    summarizeVnic(cc, compartmentId, q("VnicFromNetworkBytes"), start, end),
    summarizeVnic(cc, compartmentId, q("VnicToNetworkBytes"), start, end)
  ]);

  const inSeries = new Map<number, number>(), outSeries = new Map<number, number>();
  const per = new Map<string, { inbound: number; outbound: number; peakOut: number }>();
  const eat = (data: MetricData[], dir: "inbound" | "outbound", series: Map<number, number>) => {
    for (const m of data) {
      const id = m.dimensions?.resourceId; if (!id) continue;
      if (allowed && !allowed.has(id)) continue;
      const row = per.get(id) || { inbound: 0, outbound: 0, peakOut: 0 };
      for (const p of m.aggregatedDatapoints || []) {
        const t = Date.parse(p.timestamp), v = Number(p.value || 0);
        if (Number.isNaN(t)) continue;
        series.set(t, (series.get(t) || 0) + v);
        row[dir] += v;
        if (dir === "outbound" && v > row.peakOut) row.peakOut = v;
      }
      per.set(id, row);
    }
  };
  eat(inb, "inbound", inSeries); eat(outb, "outbound", outSeries);

  const toPts = (m: Map<number, number>) => [...m.entries()].sort((a, b2) => a[0] - b2[0]).map(([t, v]) => ({ t, v }));
  const outPts = toPts(outSeries), inPts = toPts(inSeries);
  const peak = outPts.reduce((best, p) => (p.v > best.v ? p : best), { t: 0, v: 0 });
  const totalIn = inPts.reduce((n, p) => n + p.v, 0), totalOut = outPts.reduce((n, p) => n + p.v, 0);
  const seconds = Math.max(1, (end.getTime() - start.getTime()) / 1000);
  const vnics = [...per.entries()].map(([vnicId, r]) => {
    const instanceId = v2i.get(vnicId) || null;
    return { vnicId, instanceId, instanceName: instanceId ? instName.get(instanceId) || null : null, inboundBytes: r.inbound, outboundBytes: r.outbound, totalBytes: r.inbound + r.outbound, peakOutBytes: r.peakOut };
  }).sort((a, b2) => b2.totalBytes - a.totalBytes);
  return {
    start: start.toISOString(), end: end.toISOString(), interval, intervalSeconds: sec,
    series: { inbound: inPts, outbound: outPts },
    totals: { inboundBytes: totalIn, outboundBytes: totalOut, totalBytes: totalIn + totalOut, peakOutBytes: peak.v, peakOutAt: peak.v ? peak.t : null, avgOutBytesPerSec: totalOut / seconds },
    vnics
  };
}
const emptyTraffic = (start: Date, end: Date, interval: string) => ({
  start: start.toISOString(), end: end.toISOString(), interval, intervalSeconds: INTERVAL_SEC[interval] || 3600,
  series: { inbound: [], outbound: [] }, totals: { inboundBytes: 0, outboundBytes: 0, totalBytes: 0, peakOutBytes: 0, peakOutAt: null, avgOutBytesPerSec: 0 }, vnics: []
});

/* ------------------------------------------------------------------ 费用 / 用量 */

const REPORTS: Record<string, { groupBy: string[]; label: (r: any) => string }> = {
  service: { groupBy: ["service"], label: (r) => r.service || "（未分类）" },
  service_sku: { groupBy: ["service", "skuName"], label: (r) => (r.service || "-") + " / " + (r.skuName || "-") },
  compartment: { groupBy: ["compartmentName"], label: (r) => r.compartmentName || r.compartmentPath || "（根区间）" },
  resource: { groupBy: ["resourceId"], label: (r) => r.resourceId || "（无资源）" },
  region: { groupBy: ["region"], label: (r) => r.region || "（全局）" }
};
const ymd = /^\d{4}-\d{2}-\d{2}$/;

async function usageHome(env: FeatureEnv, id: string, c: AccountConfig) {
  const m = await env.DB.prepare("SELECT home_region FROM oci_account_meta WHERE account_id=?").bind(id).first<{ home_region: string | null }>().catch(() => null);
  return withRegion(c, m?.home_region || c.region);
}

export async function costQuery(env: FeatureEnv, id: string, c0: AccountConfig, b: any) {
  const c = await usageHome(env, id, c0);
  const report = REPORTS[String(b.report || "service")];
  if (!report) throw new Error("不支持的报告类型");
  const granularity = ["DAILY", "MONTHLY", "TOTAL"].includes(b.granularity) ? String(b.granularity) : "DAILY";
  const queryType = b.queryType === "USAGE" ? "USAGE" : "COST";
  if (!ymd.test(String(b.startDate)) || !ymd.test(String(b.endDate))) throw new Error("日期格式应为 YYYY-MM-DD");
  let start = new Date(b.startDate + "T00:00:00Z");
  const last = new Date(b.endDate + "T00:00:00Z");
  if (Number.isNaN(start.getTime()) || Number.isNaN(last.getTime()) || last < start) throw new Error("日期范围无效");
  let end = new Date(last.getTime() + 86400000);                       // 结束时间为开区间
  if (granularity === "MONTHLY") {                                     // 月粒度必须对齐到月初
    start = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
    end = new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth() + 1, 1));
  }
  if ((end.getTime() - start.getTime()) / 86400000 > 366) throw new Error("查询范围不能超过 366 天");

  const groupBy = [...report.groupBy, ...(queryType === "USAGE" ? ["unit"] : [])];
  const details: Record<string, unknown> = {
    tenantId: c.tenancyOCID, timeUsageStarted: start.toISOString(), timeUsageEnded: end.toISOString(),
    granularity: granularity === "TOTAL" ? "DAILY" : granularity, isAggregateByTime: granularity === "TOTAL",
    queryType, groupBy
  };
  const rows: any[] = [];
  let page = "", truncated = false;
  for (let i = 0; i < 6; i++) {
    const x = await signedRequest(c, "POST", "/20200107/usage?limit=500" + (page ? "&page=" + enc(page) : ""), JSON.stringify(details), "usageapi");
    if (!x.response.ok) {
      const hint = x.response.status === 404 || x.response.status === 401 || x.response.status === 403 ? "（需要 Cost Management / Usage 读取权限；Free Tier 账号可能不开放该接口）" : "";
      throw new Error("OCI Usage " + x.response.status + hint + ": " + x.text.slice(0, 400));
    }
    const body = JSON.parse(x.text) as { items?: any[] };
    for (const r of body.items || []) {
      const amount = Number(r.computedAmount || 0), qty = Number(r.computedQuantity || 0);
      if (!amount && !qty) continue;
      rows.push({ time: r.timeUsageStarted, label: report.label(r), amount, qty, unit: r.unit || null, currency: r.currency || null });
    }
    page = x.response.headers.get("opc-next-page") || "";
    if (!page) break;
    if (i === 5) truncated = true;
  }
  return { report: b.report || "service", granularity, queryType, start: b.startDate, end: b.endDate, currency: rows.find((r) => r.currency)?.currency || null, usageRegion: c.region, rows, truncated };
}

/* ------------------------------------------------------------------ 路由 */

export async function handleAnalytics(req: Request, env: FeatureEnv, u: URL): Promise<Response | null> {
  const m = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/(traffic\/meta|traffic|cost)$/);
  if (!m) return null;
  const id = m[1]!, kind = m[2]!;
  try {
    const c = await readAccount(env, id);
    if (!c) return fjson({ error: "OCI 配置不存在" }, 404);
    if (kind === "traffic/meta" && req.method === "GET") return fjson(await trafficMeta(env, c, u));
    if (kind === "traffic" && req.method === "POST") return fjson(await trafficQuery(c, await req.json()));
    if (kind === "cost" && req.method === "POST") return fjson(await costQuery(env, id, c, await req.json()));
    return fjson({ error: "不支持的请求方法" }, 405);
  } catch (e) {
    return fjson({ error: e instanceof Error ? e.message : "请求失败" }, 502);
  }
}
