// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { PLATFORM_PACKAGES, resolveBinary } from '../bin/automater-recall.js';

const PKG_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN_SCRIPT = path.join(PKG_ROOT, 'bin', 'automater-recall.js');

test('resolveBinary honors AUTOMATER_RECALL_BIN and rejects missing overrides', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'recall-npm-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const fake = path.join(dir, 'automater-recall');
  fs.writeFileSync(fake, 'stub');
  assert.equal(resolveBinary({ env: { AUTOMATER_RECALL_BIN: fake } }), fake);

  assert.throws(
    () => resolveBinary({ env: { AUTOMATER_RECALL_BIN: path.join(dir, 'nope') } }),
    /missing file/,
  );
});

test('resolveBinary lists supported platform targets when no binary is installed', () => {
  assert.throws(
    () =>
      resolveBinary({
        platform: 'linux',
        arch: 'riscv64',
        env: { PATH: '' },
        scriptDir: os.tmpdir(),
        requireFn: {
          resolve() {
            throw new Error('not found');
          },
        },
      }),
    /Supported prebuilt targets:/,
  );
  assert.ok(PLATFORM_PACKAGES['win32-x64']);
  assert.ok(PLATFORM_PACKAGES['darwin-arm64']);
  assert.ok(PLATFORM_PACKAGES['linux-x64']);
});

test('launcher invokes real native binary when AUTOMATER_RECALL_BIN is provided', (t) => {
  const realBin = process.env.AUTOMATER_RECALL_BIN;
  if (!realBin || !fs.existsSync(realBin)) {
    return t.skip('AUTOMATER_RECALL_BIN not set');
  }
  const out = execFileSync(process.execPath, [BIN_SCRIPT, '--version'], {
    encoding: 'utf8',
    env: { ...process.env, AUTOMATER_RECALL_BIN: realBin },
  });
  assert.match(out.trim(), /^automater-recall \d+\.\d+\.\d+$/);
});
