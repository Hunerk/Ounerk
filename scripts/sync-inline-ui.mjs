// 把 public/ 中需要内联的界面文件同步进 src/index.ts 的 INLINE_UI 常量。
// 用法：node scripts/sync-inline-ui.mjs [--check]   （--check 只比对不写入，不一致时退出码为 1）
import fs from "node:fs";
const root = new URL("../", import.meta.url);
const FILES = { "js/main.js": "text/javascript; charset=utf-8", "js/core.js": "text/javascript; charset=utf-8", "js/pages-core.js": "text/javascript; charset=utf-8", "js/pages-infra.js": "text/javascript; charset=utf-8", "js/pages-stats.js": "text/javascript; charset=utf-8", "css/app.css": "text/css; charset=utf-8" };
const indexPath = new URL("src/index.ts", root);
let src = fs.readFileSync(indexPath, "utf8");
const m = src.match(/^const INLINE_UI: Record<string,\{body:string;type:string\}> = (\{.*\});$/m);
if (!m) { console.error("INLINE_UI 常量未找到"); process.exit(2); }
const obj = {};
for (const [k, type] of Object.entries(FILES)) obj[k] = { body: fs.readFileSync(new URL("public/" + k, root), "utf8"), type };
const next = "const INLINE_UI: Record<string,{body:string;type:string}> = " + JSON.stringify(obj) + ";";
const same = m[0] === next;
if (process.argv.includes("--check")) { console.log(same ? "INLINE_UI 与 public/ 一致" : "INLINE_UI 与 public/ 不一致"); process.exit(same ? 0 : 1); }
if (!same) { src = src.replace(m[0], () => next); fs.writeFileSync(indexPath, src); console.log("INLINE_UI 已同步（" + Object.keys(FILES).length + " 个文件）"); } else console.log("无变化");
