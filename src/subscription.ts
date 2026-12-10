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
  subscriptionPlanNumber: string | null;
  emailAddress: string | null;
  registrationAddress: string | null;
};

const enc = encodeURIComponent;

/** 主区域：优先读区域订阅列表；没有权限时回退到“租户信息的 homeRegionKey + 区域目录”。 */
async function findHomeRegion(c: AccountConfig): Promise<string> {
  const regs = await signedRequest(c, "GET", "/20160918/tenancies/" + enc(c.tenancyOCID) + "/regionSubscriptions", undefined, "identity");
  if (regs.response.ok) {
    const list = JSON.parse(regs.text) as Array<{ regionName: string; isHomeRegion?: boolean }>;
    const home = list.find((r) => r.isHomeRegion)?.regionName;
    if (home) return home;
  }
  const ten = await signedRequest(c, "GET", "/20160918/tenancies/" + enc(c.tenancyOCID), undefined, "identity");
  if (ten.response.ok) {
    const key = (JSON.parse(ten.text) as { homeRegionKey?: string }).homeRegionKey;
    if (key) {
      const rs = await signedRequest(c, "GET", "/20160918/regions", undefined, "identity");
      if (rs.response.ok) {
        const hit = (JSON.parse(rs.text) as Array<{ key: string; name: string }>).find((r) => r.key.toUpperCase() === key.toUpperCase());
        if (hit) return hit.name;
      }
    }
  }
  throw new Error("无法确定主区域（Home Region）：" + (regs.response.ok ? "区域订阅里没有主区域" : "读取区域订阅失败 " + regs.response.status + "，请确认 API 用户有读取租户/区域的权限"));
}

export async function detectSubscription(c: AccountConfig): Promise<SubscriptionInfo> {
  const home = await findHomeRegion(c);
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
    homeRegion: home,
    subscriptionPlanNumber: typeof s.subscriptionPlanNumber === "string" ? s.subscriptionPlanNumber : null,
    emailAddress: typeof s.billingAddress?.emailAddress === "string" ? s.billingAddress.emailAddress : null,
    // 结构化保存，界面按“国家 · 城市 · 街道”展示；旧数据（逗号拼接字符串）会在下次打开账号页时自动重新识别
    registrationAddress: s.billingAddress ? (() => {
      const pick = (k: string) => (typeof s.billingAddress[k] === "string" && s.billingAddress[k].trim() ? s.billingAddress[k].trim() : undefined);
      const o = { firstName: pick("firstName"), lastName: pick("lastName"), line1: pick("line1"), line2: pick("line2"), line3: pick("line3"), city: pick("city"), state: pick("state"), postalCode: pick("postalCode"), country: pick("country") };
      return Object.values(o).some(Boolean) ? JSON.stringify(o) : null;
    })() : null
  };
}

/** 识别并写库。manual 为 trial 且识别为 free 时保留 trial（OSP 无法区分试用与免费）。 */
export async function detectAndStore(env: FeatureEnv, id: string, c: AccountConfig, currentPlan: string | null) {
  const info = await detectSubscription(c);
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO oci_account_meta(account_id,account_type,plan_raw,time_start,upgrade_state,home_region,subscription_plan_number,email_address,registration_address,checked_at) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(account_id) DO UPDATE SET account_type=excluded.account_type,plan_raw=excluded.plan_raw,time_start=excluded.time_start,upgrade_state=excluded.upgrade_state,home_region=excluded.home_region,subscription_plan_number=excluded.subscription_plan_number,email_address=excluded.email_address,registration_address=excluded.registration_address,checked_at=excluded.checked_at")
    .bind(id, info.accountType, info.planRaw, info.timeStart, info.upgradeState, info.homeRegion, info.subscriptionPlanNumber, info.emailAddress, info.registrationAddress, now).run();
  let plan = info.planType;
  if (plan === "free" && currentPlan === "trial") plan = "unknown"; // 不覆盖手动设置的 trial
  if (plan !== "unknown") await env.DB.prepare("UPDATE oci_accounts SET plan_type=?,updated_at=? WHERE id=?").bind(plan, now, id).run();
  return { ...info, appliedPlan: plan === "unknown" ? currentPlan || "unknown" : plan };
}
