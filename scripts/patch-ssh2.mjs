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

// 3) ssh2 eagerly initializes its Poly1305 WASM module at import time. This
// project explicitly disables chacha20-poly1305 in src/tunnel.ts, so the WASM
// implementation is never used. Skip only that unused eager initialization;
// keep the JS cipher implementations and all other crypto paths intact.
if (!crypto.includes("OUNERK_WASM_INIT_PATCHED")) {
  // Match the actual ssh2 v1.17.0 exported init IIFE. It eagerly loads
  // an embedded WASM module at import time, even though this app disables
  // chacha20-poly1305 and never uses Poly1305.
  const wasmInit = /init:\s*\(\(\)\s*=>\s*\{[\s\S]*?\}\)\(\),/;
  if (!wasmInit.test(crypto)) {
    throw new Error("ssh2 patch: Poly1305 init export not found; refusing unsafe partial patch");
  }
  crypto = crypto.replace(wasmInit, "init: Promise.resolve(), // OUNERK_WASM_INIT_PATCHED: chacha20 is disabled in this Worker");
}

fs.writeFileSync(cryptoFile, crypto);
fs.writeFileSync(constantsFile, constants);
console.log("ssh2 patched for Cloudflare Workers (native addons and unused Poly1305 init excluded)");
