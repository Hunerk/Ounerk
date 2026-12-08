-- SSH 连接（密码 / 私钥使用 KEY_ENCRYPTION_SECRET 派生的 AES-256-GCM 加密）
CREATE TABLE IF NOT EXISTS ssh_connections (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  host TEXT NOT NULL,
  port INTEGER NOT NULL DEFAULT 22,
  username TEXT NOT NULL,
  auth_type TEXT NOT NULL DEFAULT 'password',
  secret_ciphertext TEXT,
  secret_iv TEXT,
  passphrase_ciphertext TEXT,
  passphrase_iv TEXT,
  host_fingerprint TEXT,
  account_id TEXT,
  instance_id TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ssh_connections_sort ON ssh_connections(sort_order, created_at);

-- VNC 控制台会话：临时私钥加密保存，到期后清理
CREATE TABLE IF NOT EXISTS vnc_sessions (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  instance_id TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  region TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'vnc',
  key_ciphertext TEXT NOT NULL,
  key_iv TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
