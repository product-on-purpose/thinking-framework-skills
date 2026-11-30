// =============================================================================
// none-split-file.test.mjs - guards the real scripts/eval/none-split.json.
//
// what-it-is:   a test of the committed maintainer file, not of the library.
// what-it-does: checks that the file validates and that every entry matches a real
//               `expected: none` anti bullet, by running extract-cases.mjs (both corpora)
//               with the split switched on and off.
// why:          a stale entry (a bullet reworded or removed) must fail here, loudly, instead
//               of silently scoring nothing. With the empty file this passes trivially and
//               guards future entries.
// used-by:      npm test
// =============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { validateNoneSplit } from '../scripts/lib/none-split-lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const doc = JSON.parse(readFileSync(join(ROOT, 'scripts', 'eval', 'none-split.json'), 'utf8'));
const extract = (...args) => spawnSync(process.execPath, [join(ROOT, 'scripts', 'eval', 'extract-cases.mjs'), ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

test('the real none-split.json validates', () => {
  assert.doesNotThrow(() => validateNoneSplit(doc));
});

test('every entry matches a real expected-none anti bullet (extract-cases exits 0)', () => {
  for (const args of [[], ['--roster']]) {
    const r = extract(...args);
    assert.equal(r.status, 0, `extract-cases ${args.join(' ')} failed:\n${r.stderr}`);
    const out = JSON.parse(r.stdout);
    if (doc.entries.length) {
      // In either corpus an entry is applied, dropped (accept slugs missing here) or out of scope.
      assert.equal(out.summary.noneSplit.unmatched, 0);
    } else {
      assert.equal(out.summary.noneSplit, undefined, 'an empty file adds nothing to the summary');
      assert.ok(!out.cases.some((c) => 'noneMeaning' in c));
    }
  }
});

test('--no-none-split output has no split annotations', () => {
  const r = extract('--no-none-split');
  assert.equal(r.status, 0);
  assert.ok(!JSON.parse(r.stdout).cases.some((c) => 'noneMeaning' in c));
});
