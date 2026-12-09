// Make ssh2 compatible with Cloudflare Workers by removing optional native addons
// and disabling the chacha20/poly1305 WASM path. Workers use the JS crypto fallback.
import fs from "node:fs";

const root = new URL("../node_modules/ssh2/", import.meta.url);
const cryptoFile = new URL("lib/protocol/crypto.js", root);
const constantsFile = new URL("lib/protocol/constants.js", root);

if (!fs.existsSync(cryptoFile) || !fs.existsSync(constantsFile)) {
  console.log("ssh2 not installed; skipping Workers compatibility patches");
  process.exit(0);
}

// 1) Prevent esbuild from following the optional .node native crypto addon.
let crypto = fs.readFileSync(cryptoFile, "utf8");
if (!crypto.includes("OUNERK_NATIVE_PATCHED")) {
  const nativeRequire = /let binding;\nlet AESGCMCipher;[\s\S]*?\ncatch \{\}/;
  if (!nativeRequire.test(crypto)) {
    throw new Error("ssh2 patch: native crypto block not found; refusing unsafe partial patch");
  }
  crypto = crypto.replace(nativeRequire, `// OUNERK_NATIVE_PATCHED: Workers cannot load Node native addons.
let binding;
let AESGCMCipher;
let ChaChaPolyCipher;
let GenericCipher;
let AESGCMDecipher;
let ChaChaPolyDecipher;
let GenericDecipher;`);
}

// 2) Keep ssh2's optional CPU feature detection from importing cpu-features.node.
let constants = fs.readFileSync(constantsFile, "utf8");
if (!constants.includes("OUNERK_CPU_PATCHED")) {
  const cpuRequire = /let cpuInfo;\ntry \{\n  cpuInfo = require\('cpu-features'\)\(\);\n\} catch \{\}/;
  if (!cpuRequire.test(constants)) {
    throw new Error("ssh2 patch: cpu-features block not found; refusing unsafe partial patch");
  }
  constants = constants.replace(cpuRequire, "// OUNERK_CPU_PATCHED: CPU probing is optional and unavailable in Workers.\nlet cpuInfo;");
}

// 3) The application explicitly negotiates AES-GCM/CTR only; disable the unused
// chacha20-poly1305 WASM initialization for the Workers runtime.
if (!crypto.includes("OUNERK_WASM_PATCHED")) {
  const start = crypto.indexOf("  init: (() => {");
  const end = crypto.indexOf("  NullCipher,", start);
  if (start < 0 || end < 0) {
    throw new Error("ssh2 patch: WASM init block not found; refusing unsafe partial patch");
  }
  crypto = crypto.slice(0, start)
    + "  // OUNERK_WASM_PATCHED: chacha20-poly1305 is excluded from negotiated ciphers.\n"
    + "  init: { then(f) { f(); return this; }, catch() { return this; } },\n\n"
    + crypto.slice(end);
}

fs.writeFileSync(cryptoFile, crypto);
fs.writeFileSync(constantsFile, constants);
console.log("ssh2 patched for Cloudflare Workers (native addons + WASM disabled)");
