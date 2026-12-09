import { signedRequest } from "./oci-features";
import type { AccountConfig, FeatureEnv } from "./oci-features";

// 与 oci-start 一致：通过 OSP Gateway 的 Subscription 接口读取 planType / accountType。
// 端点：https://osp-oci-integ.osp.<主区域>.oci.oraclecloud.com/20191001/subscriptions
export type SubscriptionInfo = {
  planType: "free" | "paid" | "unknown";
  planRaw: string | null;
  accountType: string | null;
  timeStart: string | null;
  upgradeState: string | null;
  homeRegion: string;
};

const enc = encodeURIComponent;

export async function detectSubscription(c: AccountConfig): Promise<SubscriptionInfo> {
  const regs = await signedRequest(c, "GET", "/20160918/regionSubscriptions?tenancyId=" + enc(c.tenancyOCID), undefined, "identity");
  if (!regs.response.ok) throw new Error("读取区域订阅失败 " + regs.response.status + ": " + regs.text.slice(0, 200));
  const list = JSON.parse(regs.text) as Array<{ regionName: string; isHomeRegion?: boolean }>;
  const home = list.find((r) => r.isHomeRegion)?.regionName;
  if (!home) throw new Error("未找到主区域（Home Region）");

  const host = "osp-oci-integ.osp." + home + ".oci.oraclecloud.com";
  const q = "ospHomeRegion=" + enc(home) + "&compartmentId=" + enc(c.tenancyOCID);
  const ls = await signedRequest(c, "GET", "/20191001/subscriptions?" + q, undefined, "osp", host);
  if (!ls.response.ok) throw new Error("OSP 订阅列表 " + ls.response.status + ": " + ls.text.slice(0, 240));
  const body = JSON.parse(ls.text);
  const items: Array<{ id: string }> = Array.isArray(body) ? body : body.items || [];
  if (!items.length) throw new Error("该租户没有订阅记录");

  const dt = await signedRequest(c, "GET", "/20191001/subscriptions/" + enc(items[0]!.id) + "?" + q, undefined, "osp", host);
  if (!dt.response.ok) throw new Error("OSP 订阅详情 " + dt.response.status + ": " + dt.text.slice(0, 240));
  const s = JSON.parse(dt.text);
  const raw = typeof s.planType === "string" ? s.planType : null;
  return {
    planType: raw === "FREE_TIER" ? "free" : raw === "PAYG" ? "paid" : "unknown",
    planRaw: raw,
    accountType: typeof s.accountType === "string" ? s.accountType : null,
    timeStart: typeof s.timeStart === "string" ? s.timeStart : null,
    upgradeState: typeof s.upgradeState === "string" ? s.upgradeState : null,
    homeRegion: home
  };
}

/** 识别并写库。manual 为 trial 且识别为 free 时保留 trial（OSP 无法区分试用与免费）。 */
export async function detectAndStore(env: FeatureEnv, id: string, c: AccountConfig, currentPlan: string | null) {
  const info = await detectSubscription(c);
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO oci_account_meta(account_id,account_type,plan_raw,time_start,upgrade_state,home_region,checked_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(account_id) DO UPDATE SET account_type=excluded.account_type,plan_raw=excluded.plan_raw,time_start=excluded.time_start,upgrade_state=excluded.upgrade_state,home_region=excluded.home_region,checked_at=excluded.checked_at")
    .bind(id, info.accountType, info.planRaw, info.timeStart, info.upgradeState, info.homeRegion, now).run();
  let plan = info.planType;
  if (plan === "free" && currentPlan === "trial") plan = "unknown"; // 不覆盖手动设置的 trial
  if (plan !== "unknown") await env.DB.prepare("UPDATE oci_accounts SET plan_type=?,updated_at=? WHERE id=?").bind(plan, now, id).run();
  return { ...info, appliedPlan: plan === "unknown" ? currentPlan || "unknown" : plan };
}
