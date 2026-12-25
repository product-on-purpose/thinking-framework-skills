import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CLAIM_SURFACES, checkClaimSurface, chosenHouseRules, currentText,
  findEditionProblems, findTierClaims, listCurrentPages, readDeclared,
} from '../scripts/lib/tier-claim-lib.mjs';

// Unit tests for the words half of the conformance claim (scripts/lib/tier-claim-lib.mjs). Two
// defects matter, and both were live on these pages at some point: a current page that claims a
// quality tier this plugin no longer declares, and a page that names a Standard edition other than
// the one in library.json. The rest proves that the guard stays quiet on words that only look alike.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(resolve(ROOT, p), 'utf8');
const declared = readDeclared(ROOT);

// --- a page that claims a tier -------------------------------------------------------

test('every shape a tier claim has taken in this repo is caught', () => {
  const claims = [
    '<img src="https://img.shields.io/badge/tier-advanced%20(Gold)-B8860B?style=flat-square">',
    '## Conformance: what advanced (Gold) tier means',
    '`thinking-framework-skills` validates at **advanced (Gold) with 0 errors against Standard 0.18**',
    'The plugin validates at **advanced (Gold)** tier, targeting Claude Code and Codex.',
    '- Plugin and skill standards align to `agent-skills-toolkit` (advanced / Gold tier).',
    'asserting the plugin meets the `advanced` tier with 0 errors',
    'Expected: `Tier: advanced` with `0 error(s), 0 warning(s)`',
    'A plugin declares its tier in `library.json` (`"tier": "advanced"`)',
    'node scripts/check.mjs   # advanced tier, 0 errors',
    'Require `advanced` and `0 error(s)` across every layer.',
    'the repo returns advanced / 0 errors / 7 warnings',
    'Deprecation policy and all Bronze and Silver requirements, by inclusion.',
    '**Tier:** Silver (convergent). Standard 0.18.',
    'The skills reach the universal tier.',
  ];
  for (const text of claims) {
    assert.ok(findTierClaims({ page: 'docs/any-page.md', text }).length >= 1, `not caught: ${text}`);
  }
});

test('a tier claim is reported with its page, its line and the words', () => {
  const problems = findTierClaims({ page: 'docs/any-page.md', text: 'first line\n\nThis plugin is Gold.\n' });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /docs\/any-page\.md:3 /);
  assert.match(problems[0], /"Gold"/);
});

test('words that only look like a tier claim are not caught', () => {
  const fine = [
    'level: advanced',
    '| Learn good thinking, beginner to advanced | The learning tracks |',
    '66 skills, 11 at **S**/S-M tier - the named empirical core is fully shipped.',
    'every shipped entry has a governing `tier`, and tier consistency is a gate layer',
    'the **Advanced Skill Library Standard**',
    '└── AGENTS.md                # Universal agent-discovery file',
    'No governing-tier changes; catalog stays 59 core + 7 contested.',
    'The free tier has a rate limit.',
    'A randomized trial is the gold standard for this question.',
    'Checked in CI by agent-skills-toolkit, 0 errors.',
    'the toolkit retired its quality tiers, and this plugin declares none',
  ];
  for (const text of fine) {
    assert.deepEqual(findTierClaims({ page: 'docs/any-page.md', text }), [], text);
  }
});

// --- a page that names another Standard edition ---------------------------------------

test('a Standard edition other than the declared one is caught, in every form in use', () => {
  const stale = [
    'validates with 0 errors against Standard 0.17',
    '# 0 errors AT STANDARD 0.17',
    '`library.json` sets `"standard": "0.17"`',
    'the Standard edition `0.17`',
    'and this repo pins 0.17, so the check gates',
    'this library declares `0.17`',
  ];
  for (const text of stale) {
    const problems = findEditionProblems({ page: 'docs/any-page.md', text, declared: { standard: '0.18' } });
    assert.equal(problems.length, 1, `expected one problem for: ${text}`);
    assert.match(problems[0], /names Standard edition "0\.17", but library\.json declares "0\.18"/);
    const same = text.replace('0.17', '0.18');
    assert.deepEqual(findEditionProblems({ page: 'docs/any-page.md', text: same, declared: { standard: '0.18' } }), [], same);
  }
});

test('a version number that is not a Standard edition is left alone', () => {
  for (const text of ['`v0.27.1` - public and growing', 'the v0.17.0 release', 'a kappa of 0.17', 'component version 0.1.0']) {
    assert.deepEqual(findEditionProblems({ page: 'docs/any-page.md', text, declared: { standard: '0.18' } }), [], text);
  }
});

// --- dated records keep their original words -------------------------------------------

test('a dated record is exempt, and the text around it is not', () => {
  const row = '| [**0.2.0**](https://example.test) | Gold-tier hardening at Standard 0.8. |';
  const text = `intro\n${row}\nThis plugin is Gold.\n`;
  assert.equal(findTierClaims({ page: 'README.md', text }).length, 1, 'only the line outside the release history counts');
  assert.match(findTierClaims({ page: 'README.md', text })[0], /README\.md:3 /, 'line numbers survive the exemption');
  assert.deepEqual(findEditionProblems({ page: 'README.md', text, declared: { standard: '0.18' } }), []);
  assert.ok(findTierClaims({ page: 'docs/any-page.md', text: row }).length >= 1, 'the exemption belongs to one page');
});

test('a dated section ends at the next heading of the same level or higher', () => {
  const text = '## Now\nfine\n### Earlier re-pin reviews (dated record)\nreturns advanced at Standard 0.8\n## Next\nreturns advanced\n';
  const kept = currentText('docs/internal/release-process.md', text).split('\n');
  assert.equal(kept.length, text.split('\n').length);
  assert.equal(kept[3], '');
  assert.equal(kept[5], 'returns advanced');
});

// --- the live tree ----------------------------------------------------------------------

test('the scan covers the pages a reader takes as current, and no dated record', () => {
  const pages = listCurrentPages(ROOT);
  for (const p of [
    'README.md', 'AGENTS.md', 'INDEX.md', 'docs/README.md', 'docs/conformance.md', 'docs/architecture.md',
    'docs/troubleshooting.md', 'docs/how-to/run-the-conformance-gate-locally.md', 'docs/internal/AUTHORING.md',
    'docs/internal/release-process.md', 'scripts/README.md', 'scripts/lib/README.md', '.github/workflows/README.md',
    'site/src/content/docs/start/troubleshooting.md',
  ]) assert.ok(pages.includes(p), `${p} must be scanned`);
  for (const p of pages) assert.ok(!/^(CHANGELOG|RELEASE-NOTES)\.md$|^docs\/internal\/(?!AUTHORING|release-process)/.test(p), `${p} is a dated record`);
});

test('no current page claims a tier or names another Standard edition', () => {
  for (const page of listCurrentPages(ROOT)) {
    const text = read(page);
    assert.deepEqual([...findTierClaims({ page, text }), ...findEditionProblems({ page, text, declared })], []);
  }
});

test('a stale edition planted on the live README is caught', () => {
  const text = read('README.md').replaceAll(`"standard": "${declared.standard}"`, '"standard": "0.17"');
  assert.ok(findEditionProblems({ page: 'README.md', text, declared }).length >= 1);
});

// --- the sentences that carry the claim ---------------------------------------------------

test('every claim surface matches the tree and agrees with library.json and askit.config.json', () => {
  for (const s of CLAIM_SURFACES) {
    const problems = checkClaimSurface({ text: read(s.where), surface: s, declared });
    assert.deepEqual(problems, [], problems.join('; '));
  }
});

test('a Standard re-pin in library.json reds every surface that names the Standard', () => {
  const surfaces = CLAIM_SURFACES.filter((x) => 'standard' in x.fields);
  assert.ok(surfaces.length >= 3);
  for (const s of surfaces) {
    const problems = checkClaimSurface({ text: read(s.where), surface: s, declared: { ...declared, standard: '0.13' } });
    assert.ok(problems.length >= 1, `${s.label} must fail when the declared Standard changes`);
  }
});

test('a house rule added to or dropped from askit.config.json reds every surface that lists them', () => {
  const surfaces = CLAIM_SURFACES.filter((x) => 'houseRules' in x.fields);
  assert.ok(surfaces.length >= 2);
  for (const s of surfaces) {
    for (const houseRules of [declared.houseRules.slice(1), [...declared.houseRules, 'S8']]) {
      const problems = checkClaimSurface({ text: read(s.where), surface: s, declared: { ...declared, houseRules } });
      assert.ok(problems.length >= 1, `${s.label} must fail when the chosen house rules change`);
    }
  }
});

test('a reworded surface is a problem, not a silent pass', () => {
  for (const s of CLAIM_SURFACES) {
    const problems = checkClaimSurface({ text: 'the sentence was removed', surface: s, declared });
    assert.equal(problems.length, 1);
    assert.match(problems[0], /found none/);
  }
});

test('chosenHouseRules lists the S and G rules that block, not a core rule or one switched off', () => {
  const config = { rules: { U4: 'error', S3: 'error', G4: 'error', S8: 'off', S2: 'warn' } };
  assert.deepEqual(chosenHouseRules(config), ['G4', 'S3']);
  assert.deepEqual(chosenHouseRules({}), []);
});
