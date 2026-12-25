// =============================================================================
// tier-claim-lib.mjs - keeping the published conformance claim honest, now that it names no tier.
//
// what-it-is:   the words half of the conformance claim: a scan of every current page, plus the
//               list of sentences that carry the claim itself.
// what-it-does: fails a current page that claims one of the toolkit's retired quality tiers, fails
//               a current page that names a Standard edition other than library.json's `standard`,
//               and checks each claim sentence against library.json and askit.config.json.
// why:          the README's conformance claim is hand-maintained, and it went stale for three
//               minor versions (v0.11.0 to the 2026-08-15 correction) because nothing compared it
//               with a real run. warning-count-lib.mjs closes the NUMBERS half of that claim (the
//               warning total). This lib closes the WORDS half. Until 2026-12-25 it asserted that
//               every sentence named the right tier. The plugin declares no tier now, so the same
//               guard asserts the opposite: a tier named on a current page is a stale sentence.
// used-by:      scripts/check-counts.mjs; tests/tier-claim-lib.test.mjs
//
// Three words need care, because each has an honest second meaning in this repo:
//   tier       the EVIDENCE tiers (S, M, P, C, A, X) grade how well a method is supported. They
//              have nothing to do with conformance, and nothing here matches them.
//   advanced   also a reader level (`level: advanced` in page frontmatter) and part of the
//              Standard's own name. It is a claim only beside "tier" or after a verb that reports
//              a result.
//   universal  also an ordinary word ("Universal agent-discovery file"). Same rule.
//
// Scope note: dated records keep their original wording. CHANGELOG.md, RELEASE-NOTES.md and the
// dated folders under docs/internal/ are not scanned at all, and DATED names the dated passages
// that sit inside a current page.
// =============================================================================

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { walk } from './walk.mjs';

// Root pages and docs/internal pages that are records rather than current instructions.
const ROOT_RECORDS = new Set(['CHANGELOG.md', 'RELEASE-NOTES.md']);
const INTERNAL_CURRENT = ['docs/internal/AUTHORING.md', 'docs/internal/release-process.md'];
// Current pages outside the root, docs/ and scripts/ that talk about the gate.
const OTHER_CURRENT = [
  '.github/PULL_REQUEST_TEMPLATE.md',
  '.github/workflows/README.md',
  'site/src/content/docs/start/troubleshooting.md',
];

/** Every page a reader takes as current, as sorted repo-relative paths with forward slashes. */
export function listCurrentPages(root) {
  const rel = (p) => relative(root, p).replace(/\\/g, '/');
  const md = (dir, skipNames) => walk(join(root, dir), { exts: ['.md'], skipNames }).map(rel);
  const pages = [
    ...readdirSync(root).filter((f) => f.endsWith('.md') && !ROOT_RECORDS.has(f)),
    ...md('docs', ['internal']),
    ...md('scripts'),
    ...INTERNAL_CURRENT,
    ...OTHER_CURRENT,
  ];
  return [...new Set(pages)].sort();
}

// Dated passages inside a current page. `line` exempts each matching line. `heading` exempts the
// section under a matching heading, up to the next heading of the same level or higher.
const DATED = {
  'README.md': [{ line: /^\| \[\*\*\d+\.\d+\.\d+\*\*\]/ }], // the release-history rows
  'docs/conformance.md': [{ line: /^\*\*Provenance of the count\*\*/ }],
  'docs/internal/release-process.md': [{ heading: /^### Earlier re-pin reviews \(dated record\)/ }],
};

/** The page with its dated passages blanked. Lines are kept, so reported line numbers stay true. */
export function currentText(page, text) {
  const rules = DATED[page] || [];
  let until = 0; // inside a dated section of this heading level; 0 means outside
  return String(text || '').split('\n').map((line) => {
    const level = (line.match(/^(#{1,6}) /) || ['', ''])[1].length;
    if (until && level && level <= until) until = 0;
    if (!until && level && rules.some((r) => r.heading && r.heading.test(line))) until = level;
    return until || rules.some((r) => r.line && r.line.test(line)) ? '' : line;
  }).join('\n');
}

const NAMES = '(?:universal|convergent|advanced)';
const TIER_CLAIMS = [
  // A medal has no other meaning on these pages, except in "gold standard", a phrase about evidence.
  /\b(?:bronze|silver|gold(?!\s+standard\b))\b/gi,
  /\bbadge\/tier-/gi,
  // "advanced tier", "`advanced` tier", "**advanced (x)** tier"
  new RegExp(`\\b${NAMES}\\b[^\\w\\n]{0,4}(?:\\([^)\\n]*\\)[^\\w\\n]{0,4})?tier\\b`, 'gi'),
  // "Tier: advanced", "\"tier\": \"advanced\""
  new RegExp(`\\btier\\b[^\\w\\n]{0,6}${NAMES}\\b`, 'gi'),
  // "validates at advanced", "returns advanced", "Require `advanced`"
  new RegExp(`\\b(?:validat(?:es?|ed|ing)|grade[sd]?|pass(?:es)?|returns?|returned|requires?|reach(?:es)?|earns?)(?:\\s+at)?[^\\w\\n]{1,4}${NAMES}\\b`, 'gi'),
];

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/**
 * Every claim of a retired quality tier on one current page.
 * Matches that start inside one already reported are dropped, so one phrase is one problem.
 */
export function findTierClaims({ page, text }) {
  const live = currentText(page, text);
  const hits = TIER_CLAIMS.flatMap((re) => [...live.matchAll(re)].map((m) => ({ at: m.index, end: m.index + m[0].length, words: m[0] })));
  hits.sort((a, b) => a.at - b.at || b.end - a.end);
  const problems = [];
  let covered = -1;
  for (const h of hits) {
    if (h.at < covered) continue;
    covered = h.end;
    problems.push(
      `tier claim: ${page}:${lineOf(live, h.at)} says "${h.words}", but this plugin declares no tier. ` +
      'Say what is checked instead, or mark a dated record in DATED (scripts/lib/tier-claim-lib.mjs)',
    );
  }
  return problems;
}

const EDITION = '[`*"]{0,3}(\\d+\\.\\d+)\\b(?!\\.\\d)';
const EDITION_CLAIMS = [
  new RegExp(`\\bstandard(?:\\s+edition)?\\s+${EDITION}`, 'gi'),
  new RegExp(`"standard"\\s*:\\s*${EDITION}`, 'gi'),
  new RegExp(`\\b(?:repo|library|plugin)\\s+(?:pins|declares)\\s+${EDITION}`, 'gi'),
];

/** Every Standard edition named on one current page that is not the one library.json declares. */
export function findEditionProblems({ page, text, declared }) {
  const live = currentText(page, text);
  return EDITION_CLAIMS.flatMap((re) => [...live.matchAll(re)])
    .filter((m) => m[1] !== String(declared.standard))
    .sort((a, b) => a.index - b.index)
    .map((m) =>
      `Standard edition: ${page}:${lineOf(live, m.index)} names Standard edition "${m[1]}", but library.json declares "${declared.standard}" (at "${m[0]}")`);
}

/** The house rules (S and G) that askit.config.json switches on as blocking, sorted. */
export function chosenHouseRules(config) {
  return Object.entries(config?.rules || {})
    .filter(([id, severity]) => /^[SG]\d+$/.test(id) && severity === 'error')
    .map(([id]) => id)
    .sort();
}

/** What the plugin declares: its Standard edition and the house rules it chose. */
export function readDeclared(root) {
  const json = (f) => JSON.parse(readFileSync(join(root, f), 'utf8'));
  return {
    standard: json('library.json').standard,
    houseRules: existsSync(join(root, 'askit.config.json')) ? chosenHouseRules(json('askit.config.json')) : [],
  };
}

// The sentences that carry the claim. The scans above say what a page must not contain; these say
// what must still be there, so a claim cannot leave the gate's coverage by being reworded. `fields`
// maps a claim kind to its capture group. Patterns are /g so a second stale copy cannot hide
// behind a correct first one.
const RULE_LIST = '((?:[SG]\\d+(?:, | and )?)+)';
export const CLAIM_SURFACES = [
  {
    label: 'README check badge',
    where: 'README.md',
    pattern: /badge\/checked%20by-agent--skills--toolkit-[^"]*" alt="Checked in CI by agent-skills-toolkit"/g,
    fields: {},
  },
  {
    label: 'README conformance claim',
    where: 'README.md',
    pattern: new RegExp(`\\*\\*Checked in CI by agent-skills-toolkit, 0 errors\\.\\*\\*[^\\n]*house rules ${RULE_LIST}`, 'g'),
    fields: { houseRules: 1 },
  },
  {
    label: 'README declared-Standard aside',
    where: 'README.md',
    pattern: /`library\.json` sets `"standard": "([0-9]+\.[0-9]+)"`/g,
    fields: { standard: 1 },
  },
  {
    label: 'README project-status row',
    where: 'README.md',
    pattern: new RegExp(`\\| \\*\\*Structure check\\*\\* \\| \\[Checked in CI by agent-skills-toolkit\\]\\([^)]*\\), 0 errors, against Standard ([0-9]+\\.[0-9]+): [^\\n]*house rules ${RULE_LIST}`, 'g'),
    fields: { standard: 1, houseRules: 2 },
  },
  {
    label: 'conformance one-line claim',
    where: 'docs/conformance.md',
    pattern: /\*Checked in CI by agent-skills-toolkit, 0 errors, against Standard ([0-9]+\.[0-9]+)\.\*/g,
    fields: { standard: 1 },
  },
  {
    label: 'conformance declared-Standard row',
    where: 'docs/conformance.md',
    pattern: /\| \*\*Declared Standard\*\* \|.*Currently `([0-9]+\.[0-9]+)` \|/g,
    fields: { standard: 1 },
  },
  {
    label: 'conformance house-rules row',
    where: 'docs/conformance.md',
    pattern: new RegExp(`\\| \\*\\*House rules\\*\\* \\|.*Currently ${RULE_LIST} \\|`, 'g'),
    fields: { houseRules: 1 },
  },
];

/**
 * Check every occurrence of a claim sentence against what the plugin declares.
 * A zero-match is a problem: a reworded surface must not silently leave the gate's coverage.
 *
 * @param {object} args
 * @param {string} args.text      the document
 * @param {object} args.surface   one CLAIM_SURFACES entry
 * @param {{standard: string, houseRules: string[]}} args.declared  from readDeclared
 * @returns {string[]} problems
 */
export function checkClaimSurface({ text, surface, declared }) {
  const { label, where, pattern, fields } = surface;
  const matches = [...String(text || '').matchAll(pattern)];
  if (!matches.length) {
    return [
      `${label}: expected a match for ${pattern} in ${where}, found none ` +
      '(if you reworded the claim, keep it gate-visible or the check silently stops covering it)',
    ];
  }
  const problems = [];
  for (const m of matches) {
    if (fields.standard && m[fields.standard] !== String(declared.standard)) {
      problems.push(`${label}: ${where} names Standard "${m[fields.standard]}", but library.json declares "${declared.standard}"`);
    }
    if (fields.houseRules) {
      const named = m[fields.houseRules].match(/[SG]\d+/g).sort().join(', ');
      const chosen = [...declared.houseRules].sort().join(', ');
      if (named !== chosen) problems.push(`${label}: ${where} lists the house rules ${named}, but askit.config.json switches on ${chosen || 'none'}`);
    }
  }
  return problems;
}
