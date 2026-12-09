-- 通过 OCI OSP Gateway 订阅接口自动识别的账号信息（套餐类型、账号类型、开通时间）
CREATE TABLE IF NOT EXISTS oci_account_meta (
  account_id TEXT PRIMARY KEY,
  account_type TEXT,
  plan_raw TEXT,
  time_start TEXT,
  upgrade_state TEXT,
  home_region TEXT,
  checked_at INTEGER NOT NULL
);
