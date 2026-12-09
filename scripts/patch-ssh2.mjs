// Make ssh2 compatible with Cloudflare Workers by excluding optional Node native addons.
// ssh2 has JavaScript/WebAssembly fallbacks; keep those implementations intact.
import fs from "node:fs";

const root = new URL("../node_modules/ssh2/", import.meta.url);
const cryptoFile = new URL("lib/protocol/crypto.js", root);
const constantsFile = new URL("lib/protocol/constants.js", root);

if (!fs.existsSync(cryptoFile) || !fs.existsSync(constantsFile)) {
  console.log("ssh2 not installed; skipping Workers compatibility patches");
  process.exit(0);
}

// 1) Remove only the optional native crypto addon require. Preserve all JS/WASM
// implementations and the binding variable declarations used by ssh2 fallbacks.
let crypto = fs.readFileSync(cryptoFile, "utf8");
if (!crypto.includes("OUNERK_NATIVE_PATCHED")) {
  const nativeRequire = /let binding;\s*let AESGCMCipher;[\s\S]*?\}\s*catch\s*\{\}/;
  if (!nativeRequire.test(crypto)) {
    throw new Error("ssh2 patch: native crypto block not found; refusing unsafe partial patch");
  }
  crypto = crypto.replace(nativeRequire, `// OUNERK_NATIVE_PATCHED: optional native addon is unavailable in Workers.
let binding;
let AESGCMCipher;
let ChaChaPolyCipher;
let GenericCipher;
let AESGCMDecipher;
let ChaChaPolyDecipher;
let GenericDecipher;`);
}

// 2) CPU feature probing is optional. Remove its native dependency without
// changing ssh2's normal cipher negotiation or fallback implementations.
let constants = fs.readFileSync(constantsFile, "utf8");
if (!constants.includes("OUNERK_CPU_PATCHED")) {
  const cpuRequire = /let cpuInfo;\s*try\s*\{\s*cpuInfo = require\(['"]cpu-features['"]\)\(\);\s*\}\s*catch\s*\{\}/;
  if (!cpuRequire.test(constants)) {
    throw new Error("ssh2 patch: cpu-features block not found; refusing unsafe partial patch");
  }
  constants = constants.replace(cpuRequire, "// OUNERK_CPU_PATCHED: optional native CPU probing is unavailable in Workers.\nlet cpuInfo;");
}

fs.writeFileSync(cryptoFile, crypto);
fs.writeFileSync(constantsFile, constants);
console.log("ssh2 patched for Cloudflare Workers (optional native addons excluded; JS/WASM preserved)");
