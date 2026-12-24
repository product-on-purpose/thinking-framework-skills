// tests/standalone-library.test.mjs
// The library is independent and self-contained (AGENTS.md, first paragraph). Three shipped skills,
// nine Showcase examples and nine library verdicts once handed work to pm-skills, a separate library
// a user may not have. #305 to #309 removed them; this test keeps them out. It reads what git tracks,
// so generated pages (which carry the past changelog) and staged engine drafts are not scanned.
// Dated records, the changelog and the README author line may still name pm-skills, so they are not
// in SCANNED.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCANNED = [
  'skills', 'agents', 'commands', '_workflows', 'recipes', 'frameworks',
  'site/src/content', 'site/public', 'AGENTS.md',
];
const NAMES_OTHER_LIBRARY = /\bpm[-_ ]skills?\b/i;

const offendingLines = (text) => text.split('\n')
  .flatMap((line, i) => (NAMES_OTHER_LIBRARY.test(line) ? [i + 1] : []));

const tracked = (path) => execFileSync('git', ['ls-files', '-z', '--', path], { cwd: ROOT, encoding: 'utf8' })
  .split('\0').filter((f) => /\.(md|mdx|mjs|json|ya?ml|txt)$/.test(f));

test('THE FAILURE CASE: a hand-off to pm-skills is reported with its line', () => {
  assert.deepEqual(offendingLines('Finish here.\nThen use pm-skills to design the test.'), [2]);
  assert.deepEqual(offendingLines('Install `pm-skills:measure-experiment-design`.'), [1]);
  assert.deepEqual(offendingLines('See the PM Skills library.'), [1]);
});

test('ordinary words are not reported', () => {
  assert.deepEqual(offendingLines('A PM needs many skills.\nstatus: pm\nthink-framework-advisor'), []);
});

test('every scanned path holds tracked files, so a rename cannot empty the scan', () => {
  for (const path of SCANNED) assert.ok(tracked(path).length > 0, `${path} matched no tracked file`);
});

test('no skill, library page, worked example, recipe or engine file names pm-skills', () => {
  const found = SCANNED.flatMap(tracked)
    .flatMap((f) => offendingLines(readFileSync(join(ROOT, f), 'utf8')).map((n) => `${f}:${n}`));
  assert.deepEqual(found, [], 'a user may not have another library: finish the job here, or say that it is out of scope');
});
