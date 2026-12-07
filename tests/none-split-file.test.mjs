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

// --- a populated draft file, through the real CLI ------------------------------------------
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';

const base = JSON.parse(extract('--no-none-split').stdout);
const target = base.cases.find((c) => c.type === 'anti' && c.expected === 'none'
  && base.cases.filter((x) => x.type === 'anti' && x.source === c.source && x.prompt === c.prompt).length === 1);
const dir = mkdtempSync(join(tmpdir(), 'none-split-'));
const draft = (entries) => {
  const p = join(dir, `draft-${Math.random().toString(36).slice(2)}.json`);
  writeFileSync(p, JSON.stringify({ about: 'test draft', entries }));
  return p;
};
const good = { skill: target.source, prompt: target.prompt, meaning: 'no-tool', decided: '2026-11-30' };

test('a populated --none-split file annotates the key, names its path and records a sha', () => {
  const p = draft([good]);
  const r = extract('--none-split', p);
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.cases.find((c) => c.id === target.id).noneMeaning, 'no-tool');
  assert.equal(out.summary.noneSplit.applied, 1);
  assert.match(out.summary.noneSplit.sha, /^[0-9a-f]{12}$/);
  assert.ok(!out.summary.noneSplit.path.includes(String.fromCharCode(92)), 'path is shown with forward slashes or as a basename');
  // Annotation adds noneMeaning and nothing else: every other case is unchanged.
  assert.deepEqual(out.cases.filter((c) => c.id !== target.id), base.cases.filter((c) => c.id !== target.id));
});

test('--no-none-split really ignores a populated --none-split file', () => {
  const r = extract('--none-split', draft([good]), '--no-none-split');
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.summary.noneSplit, undefined);
  assert.ok(!out.cases.some((c) => 'noneMeaning' in c));
});

test('a stale entry, a mistyped skill and a bad shape each fail the extraction', () => {
  assert.equal(extract('--none-split', draft([{ ...good, prompt: good.prompt + 'x' }])).status, 1);
  const typo = extract('--none-split', draft([{ ...good, skill: 'premorten' }]));
  assert.equal(typo.status, 1);
  assert.match(typo.stderr, /premorten/);
  assert.equal(extract('--none-split', draft([{ ...good, meaning: 'maybe' }])).status, 1);
});

test('an accept slug spelled as no corpus spells it fails the extraction with a hint', () => {
  const r = extract('--none-split', draft([{ ...good, meaning: 'category', accept: ['stress-test-decision'] }]));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /write "command:stress-test-decision"/);
});

test('cleanup', () => { rmSync(dir, { recursive: true, force: true }); });
