type RotationEnv = {
  DB: D1Database;
  KEY_ENCRYPTION_SECRET: string;
  KEY_ENCRYPTION_SECRET_PREVIOUS?: string;
  KEY_ENCRYPTION_BACKUP_SECRET: string;
};

const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = (v: Uint8Array) => {
  let s = "";
  for (const n of v) s += String.fromCharCode(n);
  return btoa(s);
};
const un64 = (v: string) => Uint8Array.from(atob(v), c => c.charCodeAt(0));

async function derive(secret: string, info: string, salt = "Ounerk-v1") {
  const master = await crypto.subtle.importKey("raw", enc.encode(secret), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt: enc.encode(salt), info: enc.encode(info) },
    master, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
  );
}
async function decrypt(secret: string, info: string, ciphertext: string, iv: string) {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: un64(iv) }, await derive(secret, info), un64(ciphertext)
  );
  return new Uint8Array(plain);
}
async function encrypt(secret: string, info: string, plain: Uint8Array) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv }, await derive(secret, info), plain as unknown as BufferSource
  );
  return { ciphertext: b64(new Uint8Array(ciphertext)), iv: b64(iv) };
}
async function wrapKey(backupSecret: string, key: string) {
  return encrypt(backupSecret, "Ounerk-key-backup", enc.encode(key));
}
async function unwrapKey(backupSecret: string, ciphertext: string, iv: string) {
  return dec.decode(await decrypt(backupSecret, "Ounerk-key-backup", ciphertext, iv));
}
type Update = { sql: string; values: unknown[] };
async function rewrapPair(oldKey: string, newKey: string, info: string, ciphertext: string | null, iv: string | null) {
  if (!ciphertext || !iv) return null;
  try {
    const plain = await decrypt(oldKey, info, ciphertext, iv);
    return encrypt(newKey, info, plain);
  } catch (oldError) {
    // 兼容旧版懒迁移已经改写为新密钥的记录，允许同一张表里新旧密文并存。
    try {
      await decrypt(newKey, info, ciphertext, iv);
      return null;
    } catch {
      throw oldError;
    }
  }
}

/**
 * 自动检测 KEY_ENCRYPTION_SECRET 是否更换。
 * 旧密钥只以 KEY_ENCRYPTION_BACKUP_SECRET 包装后的密文保存在 D1；
 * 全部数据先在内存中完成解密/重加密，再用单个 D1 batch 原子提交。
 */
export async function ensureKeyRotation(env: RotationEnv): Promise<void> {
  if (!env.KEY_ENCRYPTION_SECRET) throw new Error("KEY_ENCRYPTION_SECRET 未配置。");
  if (!env.KEY_ENCRYPTION_BACKUP_SECRET) throw new Error("KEY_ENCRYPTION_BACKUP_SECRET 未配置，拒绝执行可能导致数据无法恢复的密钥轮换。");

  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare(
    "INSERT OR IGNORE INTO key_rotation_state(id,ciphertext,iv,lock_until,updated_at) VALUES(1,NULL,NULL,0,?)"
  ).bind(now).run();

  const lock = await env.DB.prepare(
    "UPDATE key_rotation_state SET lock_until=? WHERE id=1 AND COALESCE(lock_until,0)<?"
  ).bind(now + 180, now).run();
  if (!lock.meta.changes) return;

  try {
    const state = await env.DB.prepare(
      "SELECT ciphertext,iv FROM key_rotation_state WHERE id=1"
    ).first<{ ciphertext: string | null; iv: string | null }>();

    let oldKey = env.KEY_ENCRYPTION_SECRET;
    if (state?.ciphertext && state.iv) {
      oldKey = await unwrapKey(env.KEY_ENCRYPTION_BACKUP_SECRET, state.ciphertext, state.iv);
    } else if (env.KEY_ENCRYPTION_SECRET_PREVIOUS &&
               env.KEY_ENCRYPTION_SECRET_PREVIOUS !== env.KEY_ENCRYPTION_SECRET) {
      // 首次启用自动备份时，沿用现有 previous secret 完成首次迁移。
      oldKey = env.KEY_ENCRYPTION_SECRET_PREVIOUS;
    }

    const changed = oldKey !== env.KEY_ENCRYPTION_SECRET;
    const updates: Update[] = [];

    if (changed) {
      // app_config 使用独立的 OCI-private-config HKDF info。
      const config = await env.DB.prepare("SELECT id,ciphertext,iv FROM app_config WHERE id=1")
        .first<{ id: number; ciphertext: string; iv: string }>();
      if (config) {
        const x = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-private-config", config.ciphertext, config.iv);
        if (x) updates.push({ sql: "UPDATE app_config SET ciphertext=?,iv=?,updated_at=? WHERE id=1", values: [x.ciphertext,x.iv,now] });
      }

      const accounts = await env.DB.prepare(
        "SELECT id,private_key_ciphertext,private_key_iv,passphrase_ciphertext,passphrase_iv FROM oci_accounts"
      ).all<any>();
      for (const r of accounts.results || []) {
        const p = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", r.private_key_ciphertext, r.private_key_iv);
        const q = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", r.passphrase_ciphertext, r.passphrase_iv);
        if (p || q) updates.push({
          sql: "UPDATE oci_accounts SET private_key_ciphertext=COALESCE(?,private_key_ciphertext),private_key_iv=COALESCE(?,private_key_iv),passphrase_ciphertext=COALESCE(?,passphrase_ciphertext),passphrase_iv=COALESCE(?,passphrase_iv),updated_at=? WHERE id=?",
          values: [p?.ciphertext ?? null,p?.iv ?? null,q?.ciphertext ?? null,q?.iv ?? null,now,r.id]
        });
      }

      const ssh = await env.DB.prepare(
        "SELECT id,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv FROM ssh_connections"
      ).all<any>();
      for (const r of ssh.results || []) {
        const p = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", r.secret_ciphertext, r.secret_iv);
        const q = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", r.passphrase_ciphertext, r.passphrase_iv);
        if (p || q) updates.push({
          sql: "UPDATE ssh_connections SET secret_ciphertext=COALESCE(?,secret_ciphertext),secret_iv=COALESCE(?,secret_iv),passphrase_ciphertext=COALESCE(?,passphrase_ciphertext),passphrase_iv=COALESCE(?,passphrase_iv),updated_at=? WHERE id=?",
          values: [p?.ciphertext ?? null,p?.iv ?? null,q?.ciphertext ?? null,q?.iv ?? null,now,r.id]
        });
      }

      const vnc = await env.DB.prepare("SELECT id,key_ciphertext,key_iv FROM vnc_sessions").all<any>();
      for (const r of vnc.results || []) {
        const x = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", r.key_ciphertext, r.key_iv);
        if (x) updates.push({ sql: "UPDATE vnc_sessions SET key_ciphertext=?,key_iv=? WHERE id=?", values: [x.ciphertext,x.iv,r.id] });
      }

      const secrets = await env.DB.prepare("SELECT key,ciphertext,iv FROM system_secrets").all<any>();
      for (const r of secrets.results || []) {
        const x = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", r.ciphertext, r.iv);
        if (x) updates.push({ sql: "UPDATE system_secrets SET ciphertext=?,iv=?,updated_at=? WHERE key=?", values: [x.ciphertext,x.iv,now,r.key] });
      }

      // 开机任务可能保存了加密的 rootPasswordEnc；只处理明确标记的字段。
      const tasks = await env.DB.prepare("SELECT id,payload_json FROM tasks WHERE payload_json LIKE '%rootPasswordEnc%'").all<any>();
      for (const task of tasks.results || []) {
        const payload = JSON.parse(task.payload_json || "{}");
        const root = payload.rootPasswordEnc;
        if (!root?.ciphertext || !root?.iv) continue;
        const x = await rewrapPair(oldKey, env.KEY_ENCRYPTION_SECRET, "OCI-feature-store", root.ciphertext, root.iv);
        if (x) {
          payload.rootPasswordEnc = x;
          updates.push({ sql: "UPDATE tasks SET payload_json=?,updated_at=? WHERE id=?", values: [JSON.stringify(payload),now,task.id] });
        }
      }

      // 单批原子写入；超出安全批次上限时先失败，不做部分迁移。
      if (updates.length > 900) throw new Error("待迁移加密记录超过单批安全上限（900），已中止且未修改任何数据。");
    }

    const backup = await wrapKey(env.KEY_ENCRYPTION_BACKUP_SECRET, env.KEY_ENCRYPTION_SECRET);
    const statements = updates.map(x => env.DB.prepare(x.sql).bind(...x.values));
    statements.push(env.DB.prepare(
      "UPDATE key_rotation_state SET ciphertext=?,iv=?,lock_until=0,updated_at=? WHERE id=1"
    ).bind(backup.ciphertext,backup.iv,now));
    await env.DB.batch(statements);
    console.log("[Ounerk] encryption key state synchronized", { rotated: changed, records: updates.length });
  } catch (error) {
    await env.DB.prepare("UPDATE key_rotation_state SET lock_until=0 WHERE id=1").run().catch(() => {});
    throw error;
  }
}
