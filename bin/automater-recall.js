#!/usr/bin/env node
// SPDX-License-Identifier: MIT
/**
 * Thin launcher for `@automater-ai/recall`: resolves the prebuilt native Rust
 * `automater-recall` binary for the current OS/architecture and executes it
 * with inherited stdio so JSON-RPC MCP framing stays untouched.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const launcherPath = fs.realpathSync(fileURLToPath(import.meta.url));

export const PLATFORM_PACKAGES = {
  'win32-x64': { pkg: '@automater-ai/recall-win32-x64', bin: 'automater-recall.exe' },
  'darwin-arm64': { pkg: '@automater-ai/recall-darwin-arm64', bin: 'automater-recall' },
  'darwin-x64': { pkg: '@automater-ai/recall-darwin-x64', bin: 'automater-recall' },
  'linux-x64': { pkg: '@automater-ai/recall-linux-x64', bin: 'automater-recall' },
  'linux-arm64': { pkg: '@automater-ai/recall-linux-arm64', bin: 'automater-recall' },
};

export function resolveBinary({
  platform = process.platform,
  arch = process.arch,
  env = process.env,
  requireFn = createRequire(import.meta.url),
  scriptDir = path.dirname(launcherPath),
} = {}) {
  const explicit = env.AUTOMATER_RECALL_BIN?.trim();
  if (explicit) {
    if (fs.existsSync(explicit)) return explicit;
    throw new Error(`AUTOMATER_RECALL_BIN points to a missing file: ${explicit}`);
  }

  const key = `${platform}-${arch}`;
  const spec = PLATFORM_PACKAGES[key];
  const binName = platform === 'win32' ? 'automater-recall.exe' : 'automater-recall';

  if (spec) {
    try {
      const pkgJsonPath = requireFn.resolve(`${spec.pkg}/package.json`);
      const candidate = path.join(path.dirname(pkgJsonPath), 'bin', spec.bin);
      if (fs.existsSync(candidate)) return candidate;
    } catch {
      // Optional platform package not installed; continue checking fallbacks.
    }
  }

  // Source-checkout / local-build fallback beside the wrapper.
  for (const rel of [
    path.join(scriptDir, binName),
    path.resolve(scriptDir, '..', 'target', 'release', binName),
    path.resolve(scriptDir, '..', 'target', 'debug', binName),
  ]) {
    if (fs.existsSync(rel)) return rel;
  }

  // PATH lookup fallback (e.g. cargo install / Homebrew / Winget / scoop).
  const pathEnv = env.PATH || env.Path || '';
  for (const dir of pathEnv.split(path.delimiter)) {
    if (!dir) continue;
    const candidate = path.join(dir, binName);
    // npm puts a symlink to this launcher on PATH. Skip it when looking for a native binary.
    if (fs.existsSync(candidate) && fs.realpathSync(candidate) !== launcherPath) return candidate;
  }

  const supported = Object.keys(PLATFORM_PACKAGES).join(', ');
  throw new Error(
    `No prebuilt automater-recall binary found for ${key}.\n` +
      `Supported prebuilt targets: ${supported}.\n` +
      `Install a release binary from https://github.com/automater-ai/recall/releases, ` +
      `build from source with \`cargo install --path crates/automater-recall-bin\`, ` +
      `or set AUTOMATER_RECALL_BIN to the binary path.`,
  );
}

export function runLauncher(argv = process.argv.slice(2)) {
  let binary;
  try {
    binary = resolveBinary();
  } catch (err) {
    process.stderr.write(`[automater-recall] ${err.message}\n`);
    process.exit(1);
  }

  const child = spawn(binary, argv, { stdio: 'inherit', windowsHide: true });
  child.on('error', (err) => {
    process.stderr.write(`[automater-recall] failed to start ${binary}: ${err.message}\n`);
    process.exit(1);
  });
  child.on('exit', (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
    } else {
      process.exit(code ?? 1);
    }
  });
}

if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === launcherPath) {
  runLauncher();
}
