import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSkillFiles, REQUIRED_SKILL_FILES } from '../scripts/lib/skill-files-lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const full = (dirs) => new Set(dirs.flatMap((d) => REQUIRED_SKILL_FILES.map((f) => `skills/${d}/${f}`)));

test('a complete fixture passes', () => {
  const have = full(['think-a', 'think-b']);
  assert.deepEqual(checkSkillFiles(['think-a', 'think-b'], (p) => have.has(p)), []);
});

test('a fixture missing one file fails and names it', () => {
  const have = full(['think-a', 'think-b']);
  have.delete('skills/think-b/references/EXAMPLE.md');
  const p = checkSkillFiles(['think-a', 'think-b'], (x) => have.has(x));
  assert.equal(p.length, 1);
  assert.match(p[0], /skills\/think-b\/references\/EXAMPLE\.md/);
});

test('think-research-framework is exempt, and only it', () => {
  const none = () => false;
  assert.deepEqual(checkSkillFiles(['think-research-framework'], none), []);
  assert.equal(checkSkillFiles(['think-top3'], none).length, 3);
});

test('non-skill directories are ignored', () => {
  assert.deepEqual(checkSkillFiles(['_shared'], () => false), []);
});

test('the real repo has every required file', () => {
  const dirs = readdirSync(resolve(ROOT, 'skills'));
  assert.deepEqual(checkSkillFiles(dirs, (p) => existsSync(resolve(ROOT, p))), []);
});
