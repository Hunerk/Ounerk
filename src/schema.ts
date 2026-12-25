import { SCHEMA_STATEMENTS } from "./schema.generated";

// 只缓存“已完成”标记，不跨请求缓存 Promise：
// Workers 的 handle_cross_request_promise_resolution 规则下，Promise 只能在创建它的请求内 settle；
// 若创建请求的客户端中途断开（手机切网/切后台常见），缓存的 Promise 永不 settle，
// 之后同一 isolate 的每个请求都会报 cross-request promise 错误。全部语句均为 IF NOT EXISTS，可重复执行，
// 冷启动时并发请求重复跑一遍初始化也无副作用。
let initialized = false;

export async function ensureSchema(db: D1Database): Promise<void> {
  if (initialized) return;
  await db.batch(SCHEMA_STATEMENTS.map((s) => db.prepare(s)));
  await db.prepare("CREATE TABLE IF NOT EXISTS key_rotation_state (id INTEGER PRIMARY KEY CHECK (id=1), ciphertext TEXT, iv TEXT, lock_until INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL)").run();
  // 面板设置（面板密码哈希等）：与 migrations/0007_panel_settings.sql 一致
  await db.prepare("CREATE TABLE IF NOT EXISTS panel_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL)").run();
  // Upgrade existing D1 schemas without losing account metadata.
  for (const column of ["subscription_plan_number TEXT", "email_address TEXT", "registration_address TEXT"]) {
    try { await db.prepare("ALTER TABLE oci_account_meta ADD COLUMN " + column).run(); }
    catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      if (!/duplicate column name/i.test(message)) throw e;
    }
  }
  // 开机辅助查询的持久缓存（可用域列表、子网所属可用域）：避免每轮抢机重复调用 OCI 查询接口。
  await db.prepare("CREATE TABLE IF NOT EXISTS launch_cache (key TEXT PRIMARY KEY, value TEXT NOT NULL, expires_at INTEGER NOT NULL)").run();
  // 任务连续 429 限流次数（限流退避逐次拉长用）。
  try { await db.prepare("ALTER TABLE tasks ADD COLUMN throttle_streak INTEGER NOT NULL DEFAULT 0").run(); }
  catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    if (!/duplicate column name/i.test(message)) throw e;
  }
  // 代理配置（参照 oci-start vpn_proxy_record + 租户绑定）：独立菜单管理，绑定账号或全局共享。
  await db.prepare("CREATE TABLE IF NOT EXISTS proxy_records (id TEXT PRIMARY KEY, name TEXT, type TEXT NOT NULL, host TEXT NOT NULL, port INTEGER NOT NULL, username TEXT, password_enc TEXT, available_status INTEGER NOT NULL DEFAULT 1, force_proxy INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)").run();
  await db.prepare("CREATE TABLE IF NOT EXISTS proxy_bindings (account_id TEXT PRIMARY KEY, proxy_id TEXT NOT NULL)").run();
  try { await db.prepare("ALTER TABLE oci_accounts ADD COLUMN sort_order INTEGER").run(); }
  catch (e) { const m = e instanceof Error ? e.message : String(e); if (!/duplicate column name/i.test(m)) throw e; }
  await db.prepare("CREATE TABLE IF NOT EXISTS client_profiles (account_id TEXT PRIMARY KEY, profile_idx INTEGER NOT NULL)").run();
  initialized = true;
}
