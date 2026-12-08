// 把 migrations/*.sql 合并为 src/schema.generated.ts，供 Worker 首次请求时自动建表。
// 修改 migrations 后运行：npm run schema
import fs from "node:fs";
const dir = new URL("../migrations/", import.meta.url);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
const statements = [];
for (const f of files) {
  const sql = fs.readFileSync(new URL(f, dir), "utf8").replace(/--.*$/gm, "");
  for (const part of sql.split(";")) {
    const s = part.trim().replace(/\s+/g, " ");
    if (s) statements.push(s);
  }
}
const out = "// 由 scripts/gen-schema.mjs 生成，请勿手工编辑。\nexport const SCHEMA_STATEMENTS: string[] = " + JSON.stringify(statements, null, 2) + ";\n";
fs.writeFileSync(new URL("../src/schema.generated.ts", import.meta.url), out);
console.log("schema statements:", statements.length);
