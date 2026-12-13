import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { scoreTrigger, scoreOutput, formatPct, flooredPct } from '../scripts/eval/score-lib.mjs';

const FX = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'eval');
const read = (f) => readFileSync(join(FX, f), 'utf8');
const readJson = (f) => JSON.parse(read(f));

test('scoreTrigger reproduces the golden scorecard', () => {
  const { md, json } = scoreTrigger(readJson('trigger.cases.json').cases, readJson('trigger.routed.json'));
  assert.equal(md, read('trigger.golden.md'));
  assert.deepEqual(json, readJson('trigger.golden.json'));
});

test('scoreOutput reproduces the golden scorecard', () => {
  const { md, json } = scoreOutput(readJson('output.results.json'));
  assert.equal(md, read('output.golden.md'));
  assert.deepEqual(json, readJson('output.golden.json'));
});

// --- skill-selection additions -------------------------------------------------------
// scoreTrigger is corpus-agnostic (it reads only c.source / c.expected / c.type and the
// routed top1/top3), which is why the skill-selection eval reuses it unchanged. These
// cover the two things that eval needs it to do: exclude gate cases, and carry provenance.

const SEL_CASES = [
  { id: 'c1', prompt: 'p1', expected: 'framework-advisor', type: 'trigger', source: 'framework-advisor' },
  { id: 'c2', prompt: 'p2', expected: 'premortem', type: 'anti', source: 'framework-advisor' },
  { id: 'c3', prompt: 'p3', expected: 'framework-advisor', type: 'gate', source: 'framework-advisor' },
];

test('scoreTrigger: a gate case is excluded from scoring, not counted as a false fire', () => {
  // The defect this catches: the advisor's insufficient-signal case says the advisor IS
  // the right tool. Scored as an anti-case, a correct `framework-advisor` pick would be
  // recorded as a FALSE FIRE - the one metric this library says matters - publishing a
  // defect that is actually correct behavior.
  const routed = { routes: [
    { id: 'c1', top1: 'framework-advisor', top3: ['framework-advisor'] },
    { id: 'c2', top1: 'premortem', top3: ['premortem'] },
    { id: 'c3', top1: 'framework-advisor', top3: ['framework-advisor'] },
  ] };
  const { json } = scoreTrigger(SEL_CASES, routed);
  assert.equal(json.totals.falseFires, 0, 'the gate case must not read as a false fire');
  assert.equal(json.cases, 2, 'the gate case is excluded from the scored denominator');
  assert.equal(json.totals.anti, 1);
});

test('scoreTrigger: gate exclusion does not swallow a real false fire', () => {
  const routed = { routes: [
    { id: 'c1', top1: 'framework-advisor', top3: [] },
    { id: 'c2', top1: 'framework-advisor', top3: [] }, // grabbed a premortem situation
    { id: 'c3', top1: 'framework-advisor', top3: [] },
  ] };
  const { json } = scoreTrigger(SEL_CASES, routed);
  assert.equal(json.totals.falseFires, 1);
});

test('scoreTrigger: a command pick is a miss, and the miss list names the command', () => {
  // Commands are kind-qualified so strict-equality scoring surfaces interference for free.
  const routed = { routes: [{ id: 'c1', top1: 'command:stress-test-decision', top3: [] }] };
  const { json } = scoreTrigger([SEL_CASES[0]], routed);
  assert.equal(json.totals.triggerTop1, 0);
  assert.equal(json.perSkill['framework-advisor'].miss[0].got, 'command:stress-test-decision');
});

test('scoreTrigger: another tool on a no-named-alternative case is listed, and moves no figure', () => {
  // `none` in the key means the bullet names no think- slug, not that no tool should fire, so this
  // pick is neither right nor wrong. It is listed so that two runs can be compared.
  const cases = [
    { id: 'c1', prompt: 'other', expected: 'none', type: 'anti', source: 'premortem' },
    { id: 'c2', prompt: 'declined', expected: 'none', type: 'anti', source: 'premortem' },
    { id: 'c3', prompt: 'fired', expected: 'none', type: 'anti', source: 'premortem' },
    { id: 'c4', prompt: 'unrouted', expected: 'none', type: 'anti', source: 'premortem' },
  ];
  const { json, md } = scoreTrigger(cases, { routes: [
    { id: 'c1', top1: 'woop', top3: [] },
    { id: 'c2', top1: 'none', top3: [] },
    { id: 'c3', top1: 'premortem', top3: [] },
  ] });
  assert.equal(json.totals.antiNone, 3, 'the unrouted case is excluded from the none count');
  assert.equal(json.totals.unrouted, 1);
  assert.deepEqual(json.totals.unroutedIds, ['c4']);
  assert.equal(json.totals.antiNoneDeclined, 1);
  assert.equal(json.totals.antiNoneOtherPick, 1, 'a false fire and an unrouted case are not other-tool picks');
  assert.deepEqual(json.perSkill.premortem.noneOther, [{ id: 'c1', got: 'woop', prompt: 'other' }]);
  assert.equal(json.totals.antiNoFire, 2, 'the other-tool pick still counts as no false fire; the unrouted case does not count');
  assert.equal(json.totals.falseFires, 1);
  assert.equal(json.perSkill.premortem.miss.length, 0, 'it is not reported as a miss');
  assert.match(md, /declined 1 and picked another tool on 1\./);
  assert.match(md, /`c1` \(authored by \*\*premortem\*\*\) got `woop`/);
  assert.doesNotMatch(md, /wrong pick/i, 'the scorecard must not call these wrong');
});

test('scoreTrigger: provenance is recorded when supplied, and absent when not', () => {
  // The 2026-06-25 baseline did not record its model, which is why the re-run could only
  // be called a reproduction of the measurement rather than a controlled comparison.
  const routed = { routes: [] };
  const withProv = scoreTrigger(SEL_CASES, routed, {
    generated: 'SKILL-SELECTION eval',
    provenance: { model: 'claude-opus-5', corpus: 'roster' },
  }).json;
  assert.equal(withProv.generated, 'SKILL-SELECTION eval');
  assert.deepEqual(withProv.provenance, { model: 'claude-opus-5', corpus: 'roster' });
  const without = scoreTrigger(SEL_CASES, routed).json;
  assert.equal(without.generated, 'TRIGGER eval');
  assert.ok(!('provenance' in without), 'no provenance key unless supplied');
});

// --- formatPct: never overstate -------------------------------------------------------
// Negative-first. The defect this block exists to prevent SHIPPED, twice, and then escaped onto
// the public trust page: `(100*n/d).toFixed(0)` rounded any ratio at or above 99.5% up to a flat
// "100%". It wrote "Overall: 100% of checks passed (428/429)" into the committed 2026-06-25 output
// scorecard, and "Anti no-false-fire: 100% (399/400)" into the 2026-09-10 skill-selection one. The
// trust page then copied the first of those, so the library's own honesty page claimed 100% two
// cards above the card that admits the miss.

test('formatPct: 100% is reserved for an exact pass - nothing else may round up to it', () => {
  // These four are the actual committed figures that were printed as "100%".
  assert.equal(formatPct(428, 429), '99.7%');   // was "100%" - 2026-06-25 output scorecard
  assert.equal(formatPct(399, 400), '99.7%');   // was "100%" - 2026-09-10 skill-selection
  assert.equal(formatPct(999, 1000), '99.9%');
  assert.equal(formatPct(1999, 2000), '99.9%'); // 99.95 must NOT become 100%
});

test('formatPct: an exact pass prints a bare 100%', () => {
  assert.equal(formatPct(429, 429), '100%');
  assert.equal(formatPct(376, 376), '100%');
  assert.equal(formatPct(1, 1), '100%');
});

test('formatPct: floors rather than rounds, so a pass rate is never flattered', () => {
  // 5/6 is 83.33; 2/3 is 66.67. Rounding would give 83.3 / 66.7; flooring gives 83.3 / 66.6.
  // Flooring is the choice that cannot overstate, which is the only property that matters here.
  assert.equal(formatPct(5, 6), '83.3%');
  assert.equal(formatPct(2, 3), '66.6%');
  assert.equal(formatPct(1, 3), '33.3%');
});

test('formatPct: degenerate inputs', () => {
  assert.equal(formatPct(0, 0), 'n/a');   // no denominator is not 0%
  assert.equal(formatPct(0, 10), '0%');
});

test('formatPct: clean ratios keep their bare form', () => {
  // Dropping a trailing `.0` keeps the scorecards readable, and it can never overstate: a value
  // with no fractional part had nothing to round away in the first place.
  assert.equal(formatPct(3, 4), '75%');
  assert.equal(formatPct(1, 2), '50%');
});

test('formatPct: a rendered scorecard never claims 100% for a NEAR-miss', () => {
  // The end-to-end property, on the real renderer rather than the helper. 399/400 is the shape that
  // actually shipped as "100%". No skill here is exact, so no legitimate 100% exists to confuse it.
  const results = [
    { skill: 'a', perCheck: Array.from({ length: 400 }, (_, i) => ({ check: `c${i}`, pass: i !== 0, reason: 'x' })), passed: 399, total: 400 },
  ];
  const { md } = scoreOutput(results);
  assert.ok(!/100%/.test(md), `399/400 must never render as 100%:\n${md.slice(0, 300)}`);
  assert.match(md, /99\.7%/, 'it should report 99.75% floored to 99.7%');
});

// --- artifactChars survives into the .json --------------------------------------------
// The harness measures how big each skill's deliverable is on every run, and the .md scorecard
// has always printed it in a table - but the .json dropped it, so the only machine-readable record
// of artifact size existed as rendered markdown. It is the signal the subagent-suitability
// question turns on (a subagent earns its keep when the caller wants the deliverable without the
// derivation), and it could not be read from any committed scorecard.

test('scoreOutput carries artifactChars into perSkill', () => {
  const { json } = scoreOutput([
    { skill: 'a', artifactChars: 12494, perCheck: [{ check: 'c', pass: true, reason: 'r' }], passed: 1, total: 1 },
  ]);
  assert.equal(json.perSkill.a.artifactChars, 12494);
});

test('scoreOutput omits artifactChars rather than writing null when the run did not measure it', () => {
  // The older committed scorecards carry no artifact size. Emitting `artifactChars: null` would
  // make "not measured" indistinguishable from "measured as nothing" for anyone reading the field.
  const { json } = scoreOutput([
    { skill: 'a', perCheck: [{ check: 'c', pass: true, reason: 'r' }], passed: 1, total: 1 },
  ]);
  assert.ok(!('artifactChars' in json.perSkill.a), 'absent, not null');
});

// --- widened answer keys ---------------------------------------------------------------

test('scoreTrigger: a widened key credits any accepted alternative, and only those', () => {
  // The maintainer widens a key with "also accept think-x" (resolveAccepted). The scorer must
  // credit the also-accepted pick, still miss an unlisted one, and leave unwidened keys exact.
  const cases = [
    { id: 'w1', prompt: 'p1', expected: 'red-team-light', accept: ['red-team-light', 'premortem'], type: 'anti', source: 'five-whys' },
    { id: 'w2', prompt: 'p2', expected: 'red-team-light', accept: ['red-team-light', 'premortem'], type: 'anti', source: 'swot' },
    { id: 'w3', prompt: 'p3', expected: 'red-team-light', type: 'anti', source: 'complexity-domain-sort' },
  ];
  const routed = { routes: [
    { id: 'w1', top1: 'premortem', top3: [] },
    { id: 'w2', top1: 'scenario-planning', top3: [] },
    { id: 'w3', top1: 'premortem', top3: [] },
  ] };
  const { json } = scoreTrigger(cases, routed);
  assert.equal(json.totals.antiNamed, 3);
  assert.equal(json.totals.antiRightAlt, 1, 'only the widened case with an accepted pick is credited');
  assert.equal(json.perSkill.swot.miss[0].want, 'red-team-light or premortem');
});

// --- the `none` split (scripts/eval/none-split.json) ----------------------------------
// With no annotated case, scoring is byte-identical to before. With annotated cases it scores
// them and changes no other figure.

const SPLIT_CASES = [
  { id: 'c1', prompt: 'notool-ok', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'no-tool' },
  { id: 'c2', prompt: 'notool-bad', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'no-tool' },
  { id: 'c3', prompt: 'cat-ok', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'category', noneAccept: ['woop', 'command:x'] },
  { id: 'c4', prompt: 'cat-bad', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'category', noneAccept: ['woop'] },
  { id: 'c5', prompt: 'plain-other', expected: 'none', type: 'anti', source: 'premortem' },
  { id: 'c6', prompt: 'notool-fired', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'no-tool' },
  { id: 'c7', prompt: 'trig-hit', expected: 'premortem', type: 'trigger', source: 'premortem' },
  { id: 'c8', prompt: 'trig-miss', expected: 'premortem', type: 'trigger', source: 'premortem' },
  { id: 'c9', prompt: 'named-hit', expected: 'woop', type: 'anti', source: 'premortem' },
  { id: 'c10', prompt: 'named-miss', expected: 'woop', type: 'anti', source: 'premortem' },
];
const SPLIT_ROUTES = { routes: [
  { id: 'c1', top1: 'none', top3: [] },
  { id: 'c2', top1: 'swot', top3: [] },
  { id: 'c3', top1: 'command:x', top3: [] },
  { id: 'c4', top1: 'swot', top3: [] },
  { id: 'c5', top1: 'swot', top3: [] },
  { id: 'c6', top1: 'premortem', top3: [] },
  { id: 'c7', top1: 'premortem', top3: ['premortem'] },
  { id: 'c8', top1: 'swot', top3: ['premortem'] },
  { id: 'c9', top1: 'woop', top3: [] },
  { id: 'c10', top1: 'swot', top3: [] },
] };
const strip = (cs) => cs.map(({ noneMeaning, noneAccept, ...rest }) => rest);

test('scoreTrigger: with no annotated case, output carries no split keys or lines', () => {
  const { md, json } = scoreTrigger(strip(SPLIT_CASES), SPLIT_ROUTES);
  for (const k of ['noneNoTool', 'noneNoToolHit', 'noneCategory', 'noneCategoryHit']) assert.ok(!(k in json.totals), k);
  for (const k of ['noneNoTool', 'noneNoToolHit', 'noneNoToolMiss', 'noneCategory', 'noneCategoryHit', 'noneCategoryMiss']) assert.ok(!(k in json.perSkill.premortem), k);
  assert.doesNotMatch(md, /none-split|maintainer classified|No-tool cases|Category cases/);
  // The same fixtures the golden test already pins: stripping must be a no-op for them.
  const g = scoreTrigger(readJson('trigger.cases.json').cases, readJson('trigger.routed.json'));
  assert.ok(!JSON.stringify(g.json).includes('noneNoTool'));
});

test('scoreTrigger: annotated cases are scored, listed, and move no other figure', () => {
  const plain = scoreTrigger(strip(SPLIT_CASES), SPLIT_ROUTES);
  const split = scoreTrigger(SPLIT_CASES, SPLIT_ROUTES);
  const t = split.json.totals;
  assert.deepEqual([t.noneNoTool, t.noneNoToolHit, t.noneCategory, t.noneCategoryHit], [3, 1, 2, 1]);
  assert.deepEqual([t.trigger, t.triggerTop1, t.antiNamed, t.antiRightAlt, t.antiNoFire], [2, 1, 2, 1, 7], 'legacy counters are nonzero on both sides');
  for (const k of ['trigger', 'anti', 'antiNamed', 'antiNoFire', 'antiRightAlt', 'falseFires', 'antiNone', 'antiNoneDeclined', 'triggerTop1']) {
    assert.equal(t[k], plain.json.totals[k], `${k} must not change`);
  }
  const p = split.json.perSkill.premortem;
  assert.deepEqual(p.noneNoToolMiss.map((m) => m.id), ['c2', 'c6']);
  assert.deepEqual(p.noneCategoryMiss.map((m) => m.id), ['c4']);
  assert.equal(p.noneCategoryMiss[0].want, 'woop');
  // Only the unclassified other-tool pick (c5) stays in the other-tool list.
  assert.deepEqual(p.noneOther.map((w) => w.id), ['c5']);
  assert.equal(t.antiNoneOtherPick, 1);
  assert.match(split.md, /maintainer classified 5 in `scripts\/eval\/none-split\.json`/);
  assert.match(split.md, /declined 33\.3%\*\* \(1\/3\)/);
  assert.match(split.md, /accepted tool 50%\*\* \(1\/2\)/);
  assert.match(split.md, /## Classified `none` cases the router missed/);
});

test('scoreTrigger: with a split, the other-tool section is labelled unclassified; a draft path is named', () => {
  const split = scoreTrigger(SPLIT_CASES, SPLIT_ROUTES);
  assert.match(split.md, /## Unclassified other-tool picks on anti cases with no named alternative: 1/);
  assert.match(split.md, /picked another tool on 1 unclassified ones/);
  assert.match(split.md, /the maintainer classified 5 in `scripts\/eval\/none-split\.json` \(a classification/);
  const none = scoreTrigger(SPLIT_CASES.filter((c) => c.id !== 'c5'), SPLIT_ROUTES);
  assert.match(none.md, /_None\. Every unclassified case was declined/);
  const draft = scoreTrigger(SPLIT_CASES, SPLIT_ROUTES, { noneSplitPath: '_local/draft.json' });
  assert.match(draft.md, /classified 5 in `_local\/draft\.json` \(not the committed file\)/);
  assert.doesNotMatch(draft.md, /the maintainer classified/);
  const plain = scoreTrigger(strip(SPLIT_CASES), SPLIT_ROUTES);
  assert.match(plain.md, /^## Other-tool picks on anti cases/m);
  assert.doesNotMatch(plain.md, /nclassified/);
});

// --- the `either` reading (decline or category) ----------------------------------------

const EITHER_CASES = [
  { id: 'c1', prompt: 'e-declined', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'either', noneAccept: ['woop'] },
  { id: 'c2', prompt: 'e-accepted', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'either', noneAccept: ['woop'] },
  { id: 'c3', prompt: 'e-other', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'either', noneAccept: ['woop'] },
  { id: 'c4', prompt: 'notool', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'no-tool' },
  { id: 'c5', prompt: 'cat', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'category', noneAccept: ['woop'] },
];
const EITHER_ROUTES = { routes: [
  { id: 'c1', top1: 'none', top3: [] },
  { id: 'c2', top1: 'woop', top3: [] },
  { id: 'c3', top1: 'swot', top3: [] },
  { id: 'c4', top1: 'none', top3: [] },
  { id: 'c5', top1: 'woop', top3: [] },
] };

test('scoreTrigger: an either case is scored in its own bucket and a decline or an accepted pick is a hit', () => {
  const { json, md } = scoreTrigger(EITHER_CASES, EITHER_ROUTES);
  const t = json.totals;
  assert.deepEqual([t.noneEither, t.noneEitherHit], [3, 2]);
  assert.deepEqual([t.noneNoTool, t.noneNoToolHit, t.noneCategory, t.noneCategoryHit], [1, 1, 1, 1], 'either is not merged into the other buckets');
  assert.deepEqual(json.perSkill.premortem.noneEitherMiss.map((m) => m.id), ['c3']);
  assert.equal(json.perSkill.premortem.noneEitherMiss[0].want, 'none or woop');
  assert.deepEqual(json.perSkill.premortem.noneOther, [], 'an either case leaves the unclassified list');
  assert.match(md, /\*\*Decline-or-category cases: the router declined or picked an accepted tool 66\.6%\*\* \(2\/3\)\./);
  assert.match(md, /classified 5 in/);
  assert.match(md, /- \(either\) \*\*premortem\*\* `c3` want `none or woop`, got `swot`/);
  assert.match(md, /either: 1\)/);
});

test('scoreTrigger: a split with no either case stays free of either text and keys', () => {
  const { md, json } = scoreTrigger(SPLIT_CASES, SPLIT_ROUTES);
  assert.doesNotMatch(md, /\(either\)|either: |An either miss|Decline-or-category/);
  assert.ok(!JSON.stringify(json).includes('noneEither'));
});

// --- an unrouted case counts in no figure -----------------------------------------------

test('scoreTrigger: an unrouted anti case is excluded from the no-fire figure and listed', () => {
  const cases = [
    { id: 'c1', prompt: 'a1', expected: 'woop', type: 'anti', source: 'premortem' },
    { id: 'c2', prompt: 'a2', expected: 'none', type: 'anti', source: 'premortem' },
    { id: 'c3', prompt: 'a3', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'no-tool' },
  ];
  const { md, json } = scoreTrigger(cases, { routes: [{ id: 'c1', top1: 'woop', top3: [] }] });
  const t = json.totals;
  assert.deepEqual([t.anti, t.antiNoFire, t.antiNamed, t.antiRightAlt, t.antiNone, t.noneNoTool], [1, 1, 1, 1, 0, undefined]);
  assert.equal(t.unrouted, 2);
  assert.deepEqual(t.unroutedIds, ['c2', 'c3']);
  assert.match(md, /Unrouted: 2\./);
  assert.match(md, /Unrouted cases \(c2, c3\) are excluded from every figure and denominator below\./);
  assert.equal(json.perSkill.premortem.noneOther.length, 0);
});

test('scoreTrigger: an unrouted trigger case is excluded from top1 and top3', () => {
  const cases = [
    { id: 'c1', prompt: 't1', expected: 'premortem', type: 'trigger', source: 'premortem' },
    { id: 'c2', prompt: 't2', expected: 'premortem', type: 'trigger', source: 'premortem' },
  ];
  const { json } = scoreTrigger(cases, { routes: [{ id: 'c1', top1: 'premortem', top3: ['premortem'] }] });
  assert.deepEqual([json.totals.trigger, json.totals.triggerTop1, json.totals.triggerTop3], [1, 1, 1]);
  assert.deepEqual(json.perSkill.premortem.miss, [], 'no "(unrouted)" miss is recorded');
  assert.deepEqual(json.totals.unroutedIds, ['c2']);
});

test('scoreTrigger: with nothing unrouted there is no unrouted line and no unroutedIds key', () => {
  const { md, json } = scoreTrigger(SPLIT_CASES, SPLIT_ROUTES);
  assert.equal(json.totals.unrouted, 0);
  assert.ok(!('unroutedIds' in json.totals));
  assert.doesNotMatch(md, /excluded from every figure/);
});

test('scoreTrigger: a skill whose every case is unrouted is not reported as measured', () => {
  const cases = [
    { id: 'c1', prompt: 't1', expected: 'woop', type: 'trigger', source: 'woop' },
    { id: 'c2', prompt: 'a1', expected: 'none', type: 'anti', source: 'premortem' },
  ];
  const { md, json } = scoreTrigger(cases, { routes: [{ id: 'c1', top1: 'woop', top3: ['woop'] }] });
  assert.deepEqual(Object.keys(json.perSkill), ['woop'], 'premortem has no routed case, so it has no row');
  assert.match(md, /across 1 skills\./);
  assert.deepEqual(json.totals.unroutedIds, ['c2']);
});

test('scoreTrigger: a route with an empty or missing top1 is unrouted, not a no-fire', () => {
  const cases = [
    { id: 'c1', prompt: 'a1', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'either', noneAccept: ['woop'] },
    { id: 'c2', prompt: 'a2', expected: 'none', type: 'anti', source: 'premortem' },
    { id: 'c3', prompt: 'a3', expected: 'none', type: 'anti', source: 'premortem' },
  ];
  const routes = [{ id: 'c1', top1: '', top3: [] }, { id: 'c2', top3: [] }, { id: 'c3', top1: 'none', top3: [] }];
  const t = scoreTrigger(cases, { routes }).json.totals;
  assert.deepEqual(t.unroutedIds, ['c1', 'c2']);
  assert.deepEqual([t.anti, t.antiNoFire], [1, 1]);
  assert.ok(!('noneEither' in t), 'the empty answer is not scored as an either miss');
});

test('scoreTrigger: an own-skill pick on an either case is both a false fire and an either miss', () => {
  const cases = [{ id: 'c1', prompt: 'a1', expected: 'none', type: 'anti', source: 'premortem', noneMeaning: 'either', noneAccept: ['woop'] }];
  const { json } = scoreTrigger(cases, { routes: [{ id: 'c1', top1: 'premortem', top3: [] }] });
  assert.equal(json.totals.falseFires, 1);
  assert.equal(json.totals.antiNoFire, 0);
  assert.deepEqual(json.perSkill.premortem.noneEitherMiss.map((m) => [m.id, m.got]), [['c1', 'premortem']]);
});

// --- flooredPct: the .json agrees with the .md -----------------------------------------
// Decided 2026-12-12: the scorecard .json floors like the .md. Before, the .json rounded, so on
// 2026-11-30 one figure read 97.2 in the .md and 97.3 in the .json.

test('flooredPct: floors, never rounds up', () => {
  assert.equal(flooredPct(2, 3), 66.6);     // rounding would give 66.7
  assert.equal(flooredPct(399, 400), 99.7); // rounding would give 99.8
  assert.equal(flooredPct(1999, 2000), 99.9);
  assert.equal(flooredPct(4, 4), 100);
  assert.equal(flooredPct(0, 10), 0);
  assert.equal(flooredPct(0, 0), null);
});

test('flooredPct: an exact tenth never floors one step low', () => {
  // Every n/d with d up to 1000 whose tenth-percent value is whole must come back exactly.
  for (let d = 1; d <= 1000; d++) {
    for (let n = 0; n <= d; n++) {
      if ((1000 * n) % d === 0) assert.equal(flooredPct(n, d), (1000 * n) / d / 10, `${n}/${d}`);
    }
  }
});

test('scorecard .json percentages match the .md exactly', () => {
  // 2/3 is the shape that used to disagree: .md 66.6%, .json 66.7.
  const results = [
    { skill: 'a', perCheck: [{ check: 'x', pass: true }, { check: 'y', pass: true }, { check: 'z', pass: false, reason: 'r' }], passed: 2, total: 3 },
  ];
  const { md, json } = scoreOutput(results);
  assert.equal(json.totals.passPct, 66.6);
  assert.match(md, /66\.6% of checks passed/);
  assert.equal(`${formatPct(2, 3)}`, `${json.totals.passPct}%`);
});
