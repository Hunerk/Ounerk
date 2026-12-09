import { SCHEMA_STATEMENTS } from "./schema.generated";

// 每个 isolate 只初始化一次；全部语句均为 IF NOT EXISTS，可重复执行。
let ready: Promise<void> | null = null;

export function ensureSchema(db: D1Database): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await db.batch(SCHEMA_STATEMENTS.map((s) => db.prepare(s)));
      // Upgrade existing D1 schemas without losing account metadata.
      for (const column of ["subscription_plan_number TEXT", "email_address TEXT", "registration_address TEXT"]) {
        try { await db.prepare("ALTER TABLE oci_account_meta ADD COLUMN " + column).run(); }
        catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          if (!/duplicate column name/i.test(message)) throw e;
        }
      }
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}
