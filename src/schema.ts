import { SCHEMA_STATEMENTS } from "./schema.generated";

// 每个 isolate 只初始化一次；全部语句均为 IF NOT EXISTS，可重复执行。
let ready: Promise<void> | null = null;

export function ensureSchema(db: D1Database): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await db.batch(SCHEMA_STATEMENTS.map((s) => db.prepare(s)));
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}
