// 由 scripts/gen-schema.mjs 生成，请勿手工编辑。
export const SCHEMA_STATEMENTS: string[] = [
  "CREATE TABLE IF NOT EXISTS sessions ( token_hash TEXT PRIMARY KEY, csrf_hash TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at)",
  "CREATE TABLE IF NOT EXISTS login_limits ( ip_hash TEXT PRIMARY KEY, window_started_at INTEGER NOT NULL, attempts INTEGER NOT NULL, blocked_until INTEGER NOT NULL DEFAULT 0 )",
  "CREATE TABLE IF NOT EXISTS app_config ( id INTEGER PRIMARY KEY CHECK (id = 1), ciphertext TEXT NOT NULL, iv TEXT NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS audit_logs ( id INTEGER PRIMARY KEY AUTOINCREMENT, action TEXT NOT NULL, resource_id TEXT, detail TEXT, created_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC)",
  "CREATE TABLE IF NOT EXISTS oci_accounts ( id TEXT PRIMARY KEY, name TEXT NOT NULL, tenancy_ocid TEXT NOT NULL, user_ocid TEXT NOT NULL, fingerprint TEXT NOT NULL, region TEXT NOT NULL, compartment_ocid TEXT NOT NULL, private_key_ciphertext TEXT NOT NULL, private_key_iv TEXT NOT NULL, passphrase_ciphertext TEXT, passphrase_iv TEXT, proxy_url TEXT, plan_type TEXT, regions_json TEXT, tenant_meta_json TEXT, status TEXT NOT NULL DEFAULT 'unknown', last_error TEXT, last_checked_at INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_oci_accounts_updated ON oci_accounts(updated_at DESC)",
  "CREATE TABLE IF NOT EXISTS tasks ( id TEXT PRIMARY KEY, account_id TEXT NOT NULL, task_type TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'running', name TEXT, payload_json TEXT NOT NULL, target_count INTEGER NOT NULL DEFAULT 1, success_count INTEGER NOT NULL DEFAULT 0, attempt_count INTEGER NOT NULL DEFAULT 0, interval_sec INTEGER NOT NULL DEFAULT 60, next_run_at INTEGER NOT NULL DEFAULT 0, locked_until INTEGER, last_message TEXT, last_error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, FOREIGN KEY(account_id) REFERENCES oci_accounts(id) ON DELETE CASCADE )",
  "CREATE INDEX IF NOT EXISTS idx_tasks_due ON tasks(status,next_run_at)",
  "CREATE INDEX IF NOT EXISTS idx_tasks_account ON tasks(account_id,created_at DESC)",
  "CREATE TABLE IF NOT EXISTS task_logs ( id INTEGER PRIMARY KEY AUTOINCREMENT, task_id TEXT, account_id TEXT, level TEXT NOT NULL, message TEXT NOT NULL, detail TEXT, created_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_task_logs_created ON task_logs(created_at DESC)",
  "CREATE TABLE IF NOT EXISTS system_secrets ( key TEXT PRIMARY KEY, ciphertext TEXT NOT NULL, iv TEXT NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS monitoring_rules ( id TEXT PRIMARY KEY, account_id TEXT NOT NULL, rule_type TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, threshold REAL, action TEXT NOT NULL DEFAULT 'notify', settings_json TEXT NOT NULL DEFAULT '{}', last_triggered_at INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, FOREIGN KEY(account_id) REFERENCES oci_accounts(id) ON DELETE CASCADE )",
  "CREATE TABLE IF NOT EXISTS domain_monitors ( id TEXT PRIMARY KEY, domain TEXT NOT NULL UNIQUE, enabled INTEGER NOT NULL DEFAULT 1, last_checked_at INTEGER, domain_expiry TEXT, certificate_expiry TEXT, notified_days_json TEXT NOT NULL DEFAULT '[]', last_error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS ssh_connections ( id TEXT PRIMARY KEY, name TEXT NOT NULL, host TEXT NOT NULL, port INTEGER NOT NULL DEFAULT 22, username TEXT NOT NULL, auth_type TEXT NOT NULL DEFAULT 'password', secret_ciphertext TEXT, secret_iv TEXT, passphrase_ciphertext TEXT, passphrase_iv TEXT, host_fingerprint TEXT, account_id TEXT, instance_id TEXT, sort_order INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_ssh_connections_sort ON ssh_connections(sort_order, created_at)",
  "CREATE TABLE IF NOT EXISTS vnc_sessions ( id TEXT PRIMARY KEY, account_id TEXT NOT NULL, instance_id TEXT NOT NULL, connection_id TEXT NOT NULL, region TEXT NOT NULL, kind TEXT NOT NULL DEFAULT 'vnc', key_ciphertext TEXT NOT NULL, key_iv TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS oci_account_meta ( account_id TEXT PRIMARY KEY, account_type TEXT, plan_raw TEXT, time_start TEXT, upgrade_state TEXT, home_region TEXT, checked_at INTEGER NOT NULL )"
];
