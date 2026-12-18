// Runs Next.js for "npm run dev", "npm run build" and "npm run start".
//
// Why this file exists: on some Windows computers a security setting
// blocks Next.js's fast compiler ("An Application Control policy has
// blocked this file"). When that happens, this file switches by itself to
// Next.js's slower WebAssembly compiler, which is not blocked. The website
// it makes is the same. Everywhere else (including Vercel) it simply runs
// Next.js the normal way.
//
// Note: NEXT_TEST_WASM_DIR is a Next.js setting its makers say may change.
// If the slower compiler stops working after a Next.js upgrade, use a
// computer without the block.

import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);

// "dev", "build" or "start", passed in from package.json
const command = process.argv[2];
if (!["dev", "build", "start"].includes(command)) {
  console.error('Use "dev", "build" or "start", for example: node scripts/next.mjs build');
  process.exit(1);
}

// Returns true if this is Windows and the fast compiler cannot be loaded.
function fastCompilerBlocked() {
  if (process.platform !== "win32") return false;
  try {
    require(`@next/swc-win32-${process.arch}-msvc`);
    return false;
  } catch {
    return true;
  }
}

const args = [require.resolve("next/dist/bin/next"), command];
const env = { ...process.env };

if (fastCompilerBlocked()) {
  console.log("Windows blocked Next.js's fast compiler, so the slower one is being used.");
  // Folder holding the slower (WebAssembly) compiler, installed by "npm install"
  env.NEXT_TEST_WASM_DIR = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  // The default bundler (Turbopack) cannot use the slower compiler, so use webpack.
  if (command !== "start") args.push("--webpack");
}

const child = spawn(process.execPath, args, { stdio: "inherit", env });

// Pass Next.js's result on, so a failed build shows as failed.
child.on("exit", (code) => process.exit(code ?? 1));
