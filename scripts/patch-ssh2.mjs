// Workers cannot compile WASM at runtime. ssh2 only needs poly1305 (WASM) for the
// chacha20-poly1305 cipher, which we never negotiate, so make the init step a no-op.
import fs from "node:fs";
const file = new URL("../node_modules/ssh2/lib/protocol/crypto.js", import.meta.url);
if (!fs.existsSync(file)) process.exit(0);
let s = fs.readFileSync(file, "utf8");
if (s.includes("OUNERK_PATCHED")) process.exit(0);
const start = s.indexOf("  init: (() => {");
const end = s.indexOf("  NullCipher,", start);
if (start < 0 || end < 0) { console.error("ssh2 patch: pattern not found"); process.exit(1); }
s = s.slice(0, start) + "  // OUNERK_PATCHED: synchronous thenable, no WASM\n  init: { then(f) { f(); return this; }, catch() { return this; } },\n\n" + s.slice(end);
fs.writeFileSync(file, s);
console.log("ssh2 patched for Workers");
