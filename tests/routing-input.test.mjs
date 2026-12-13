// tests/routing-input.test.mjs
// Backlog B5, decided 2026-12-12: a routing scorecard records which corpus its routers read and
// which workflow asked them, so `eval:freshness` can see an edit that touches no eval/cases.md.
// These pin the fingerprints, the rule a scorer applies when the routes carry none, the gate's
// rollout rule, and the per-run freshness report.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  stableStringify, frameworkCorpusInput, rosterCorpusInput, instrumentFingerprint, routingInputProvenance,
  routingInputForScorecard, routerProvenance, casesFingerprint, ROUTING_INPUT_FROM,
} from '../scripts/lib/fingerprint-lib.mjs';
import { buildRoster, rosterCorpusText } from '../scripts/lib/selection-lib.mjs';
import { checkEvalResults, checkRoutingFreshness } from '../scripts/lib/eval-results-lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const CORPUS = read('skills/think-framework-advisor/references/recommendable.json');

// --- fingerprints -----------------------------------------------------------------------

test('stableStringify ignores key order at every depth', () => {
  assert.equal(stableStringify({ b: 1, a: { d: [2, { y: 1, x: 0 }], c: 3 } }), stableStringify({ a: { c: 3, d: [2, { x: 0, y: 1 }] }, b: 1 }));
});

test('the framework corpus: one edited entry changes the run hash and names only that entry', () => {
  const before = frameworkCorpusInput(CORPUS);
  const doc = JSON.parse(CORPUS);
  doc.skills[0].not_use = [...(doc.skills[0].not_use || []), 'an edited "When NOT to Use" line'];
  const after = frameworkCorpusInput(JSON.stringify(doc, null, 2) + '\n');
  assert.notEqual(after.corpusSha, before.corpusSha);
  const changed = Object.keys(before.corpusEntrySha).filter((k) => before.corpusEntrySha[k] !== after.corpusEntrySha[k]);
  assert.deepEqual(changed, [doc.skills[0].name]);
  assert.ok(Object.keys(before.corpusEntrySha).some((k) => k.startsWith('recipe:')), 'recipes are part of the corpus the routers read');
});

test('the framework corpus hashes the same with CRLF and LF line endings', () => {
  assert.equal(frameworkCorpusInput(CORPUS.replace(/\n/g, '\r\n')).corpusSha, frameworkCorpusInput(CORPUS).corpusSha);
});

test('the roster hash describes the exact text extract-roster.mjs --corpus writes', () => {
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts/eval/extract-roster.mjs'), '--corpus'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const text = rosterCorpusText(buildRoster(JSON.parse(read('manifest.generated.json'))).entries);
  assert.equal(r.stdout, text);
  assert.equal(rosterCorpusInput(text).corpusSha, casesFingerprint(r.stdout));
});

test('the instrument hash ignores comment and blank lines, and moves on any code or prompt edit', () => {
  const wf = read('scripts/eval/route.workflow.mjs');
  const base = instrumentFingerprint(wf);
  assert.equal(instrumentFingerprint(`// a new header note\n\n${wf}`), base, 'a comment edit is not an instrument change');
  assert.notEqual(instrumentFingerprint(wf.replace('Do NOT force a fit', 'Do not force a fit')), base, 'a router-prompt edit is');
  assert.notEqual(instrumentFingerprint(wf.replace('const GROUP = 5', 'const GROUP = 4')), base, 'a batching edit is');
});

test('extract-cases.mjs records the routing input each corpus will be routed against', () => {
  for (const [flag, corpus, workflow] of [[[], 'frameworks', 'scripts/eval/route.workflow.mjs'], [['--roster'], 'roster', 'scripts/eval/skill-selection.workflow.mjs']]) {
    const r = spawnSync(process.execPath, [join(ROOT, 'scripts/eval/extract-cases.mjs'), ...flag, 'premortem'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    const ri = JSON.parse(r.stdout).summary.routingInput;
    assert.equal(ri.corpus, corpus);
    assert.equal(ri.workflow, workflow);
    assert.equal(ri.instrumentSha, instrumentFingerprint(read(workflow)));
    if (corpus === 'frameworks') assert.equal(ri.corpusSha, frameworkCorpusInput(CORPUS).corpusSha);
  }
});

// --- what a scorer records --------------------------------------------------------------

const RI = { corpus: 'frameworks', corpusSha: 'aaaaaaaaaaaa', corpusEntrySha: { 'think-premortem': 'bbbbbbbbbbbb' }, workflow: 'scripts/eval/route.workflow.mjs', instrumentSha: 'cccccccccccc' };

test('routes with no routing input record none; routes for the other corpus are refused', () => {
  assert.equal(routingInputProvenance({ routes: [] }, 'frameworks'), null);
  assert.throws(() => routingInputProvenance({ routingInput: { ...RI, corpus: 'roster' } }, 'frameworks'), /"roster" corpus/);
  assert.throws(() => routingInputProvenance({ routingInput: { ...RI, corpusSha: 'nope' } }, 'frameworks'), /12-hex/);
  assert.deepEqual(routingInputProvenance({ routingInput: RI }, 'frameworks'), {
    corpusSha: 'aaaaaaaaaaaa', corpusEntrySha: { 'think-premortem': 'bbbbbbbbbbbb' }, instrumentSha: 'cccccccccccc', instrument: 'scripts/eval/route.workflow.mjs',
  });
});

test('from the cutoff, routes without routing input need a stated legacy reason', () => {
  assert.throws(() => routingInputForScorecard({ routedRaw: {}, expectedCorpus: 'frameworks', date: ROUTING_INPUT_FROM }), /--legacy-routing-input/);
  assert.deepEqual(routingInputForScorecard({ routedRaw: {}, expectedCorpus: 'frameworks', date: ROUTING_INPUT_FROM, legacyNote: 'rescore of the 2026-12-07 routes' }),
    { routingInputNote: 'rescore of the 2026-12-07 routes' });
  assert.equal(routingInputForScorecard({ routedRaw: {}, expectedCorpus: 'frameworks', date: '2026-12-07' }), null, 'history before the cutoff is unchanged');
  assert.throws(() => routingInputForScorecard({ routedRaw: { routingInput: RI }, expectedCorpus: 'frameworks', date: ROUTING_INPUT_FROM, legacyNote: 'x' }), /does not apply/);
});

test('routerProvenance records batchSize only when the workflow returned it', () => {
  assert.equal('batchSize' in routerProvenance({}), false, 'older routes stay byte-identical');
  assert.equal(routerProvenance({ batchSize: 25 }).batchSize, 25);
});

// --- the gate ---------------------------------------------------------------------------

const trig = (date, provenance) => [
  { name: `${date}-trigger-eval.md` },
  { name: `${date}-trigger-eval.json`, parsed: { generated: 'TRIGGER eval', totals: { triggerTop1Pct: 99, falseFires: 0 }, provenance: { model: 'claude-opus-5-5', modelTier: 'opus', casesSha: 'abcdef012345', ...provenance } } },
];

test('the gate: a routing scorecard from the cutoff on must record routing input or say why not', () => {
  assert.ok(checkEvalResults(trig(ROUTING_INPUT_FROM, {})).some((p) => /records no routing input/.test(p)));
  assert.deepEqual(checkEvalResults(trig(ROUTING_INPUT_FROM, { corpusSha: 'aaaaaaaaaaaa', corpusEntrySha: {}, instrumentSha: 'cccccccccccc', instrument: 'scripts/eval/route.workflow.mjs' })), []);
  assert.deepEqual(checkEvalResults(trig(ROUTING_INPUT_FROM, { routingInputNote: 'rescore of stored routes' })), []);
  assert.deepEqual(checkEvalResults(trig('2026-12-07', {})), [], 'committed history is not rewritten');
});

test('the gate: routing input without the workflow path it was taken from fails', () => {
  assert.ok(checkEvalResults(trig(ROUTING_INPUT_FROM, { corpusSha: 'aaaaaaaaaaaa', instrumentSha: 'cccccccccccc' })).some((p) => /records no routing input/.test(p)));
});

test('the gate: a malformed fingerprint fails whatever the date', () => {
  assert.ok(checkEvalResults(trig('2026-12-07', { corpusSha: 'xyz' })).some((p) => /corpusSha is not a 12-hex/.test(p)));
  assert.ok(checkEvalResults(trig('2026-12-07', { corpusEntrySha: { a: 'short' } })).some((p) => /corpusEntrySha/.test(p)));
});

// --- freshness --------------------------------------------------------------------------

const card = (name, generated, skills, provenance) => ({
  name, parsed: { generated, perSkill: Object.fromEntries(skills.map((s) => [s, {}])), ...(provenance ? { provenance } : {}) },
});
const WF = 'scripts/eval/route.workflow.mjs';
const NOW = { 'TRIGGER eval': { corpusSha: 'aaaaaaaaaaaa', corpusEntrySha: { 'think-premortem': 'bbbbbbbbbbbb', 'think-woop': 'dddddddddddd' }, instruments: { [WF]: 'cccccccccccc', 'scripts/eval/eval.workflow.mjs': '999999999999' } } };
const RECORDED = { corpusSha: 'aaaaaaaaaaaa', corpusEntrySha: NOW['TRIGGER eval'].corpusEntrySha, instrumentSha: 'cccccccccccc', instrument: WF };

test('freshness: the same corpus and workflow read as fresh', () => {
  const r = checkRoutingFreshness([card('2026-12-20-trigger-eval.json', 'TRIGGER eval', ['premortem', 'woop'], RECORDED)], NOW);
  assert.deepEqual([r.stale.length, r.fresh.length, r.unrecorded.length], [0, 1, 0]);
});

test('freshness: one changed entry marks the whole run stale, for every skill it measured, and names the entry', () => {
  const was = { ...RECORDED, corpusSha: 'eeeeeeeeeeee', corpusEntrySha: { 'think-premortem': 'bbbbbbbbbbbb', 'think-woop': 'ffffffffffff' } };
  const r = checkRoutingFreshness([card('2026-12-20-trigger-eval.json', 'TRIGGER eval', ['premortem', 'woop'], was)], NOW);
  assert.equal(r.stale.length, 1);
  assert.deepEqual(r.stale[0].changedEntries, ['think-woop']);
  assert.equal(r.stale[0].skills, 2, 'premortem is stale too: its routers chose among the changed entry');
  assert.equal(r.stale[0].instrumentChanged, false);
});

test('freshness: a workflow edit alone marks the run stale', () => {
  const r = checkRoutingFreshness([card('2026-12-20-trigger-eval.json', 'TRIGGER eval', ['premortem'], { ...RECORDED, instrumentSha: '000000000000' })], NOW);
  assert.equal(r.stale[0].instrumentChanged, true);
  assert.equal(r.stale[0].corpusChanged, false);
});

test('freshness: a run is compared with the current text of the workflow it recorded', () => {
  const viaCombined = { ...RECORDED, instrumentSha: '999999999999', instrument: 'scripts/eval/eval.workflow.mjs' };
  const r = checkRoutingFreshness([card('2026-12-20-trigger-eval.json', 'TRIGGER eval', ['premortem'], viaCombined)], NOW);
  assert.equal(r.fresh.length, 1, 'a full pass through eval.workflow.mjs is not stale against route.workflow.mjs');
});

test('extract-cases.mjs --workflow prepares the input for the combined runner, and refuses anything else', () => {
  const ok = spawnSync(process.execPath, [join(ROOT, 'scripts/eval/extract-cases.mjs'), '--workflow', 'scripts/eval/eval.workflow.mjs', 'premortem'], { encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr);
  const ri = JSON.parse(ok.stdout).summary.routingInput;
  assert.equal(ri.workflow, 'scripts/eval/eval.workflow.mjs');
  assert.equal(ri.instrumentSha, instrumentFingerprint(read('scripts/eval/eval.workflow.mjs')));
  const bad = spawnSync(process.execPath, [join(ROOT, 'scripts/eval/extract-cases.mjs'), '--workflow', 'scripts/eval/output.workflow.mjs'], { encoding: 'utf8' });
  assert.equal(bad.status, 2);
});

test('freshness: a run with no per-entry map reports a whole-file change, not every entry', () => {
  const { corpusEntrySha, ...noMap } = RECORDED;
  const r = checkRoutingFreshness([card('2026-12-20-trigger-eval.json', 'TRIGGER eval', ['premortem'], { ...noMap, corpusSha: 'eeeeeeeeeeee' })], NOW);
  assert.equal(r.stale[0].corpusChanged, true);
  assert.deepEqual(r.stale[0].changedEntries, []);
});

test('extract-cases.mjs refuses --workflow=<path> rather than ignoring it', () => {
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts/eval/extract-cases.mjs'), '--workflow=scripts/eval/eval.workflow.mjs', 'premortem'], { encoding: 'utf8' });
  assert.equal(r.status, 2);
});

test('freshness: a scorecard with no routing input is unrecorded, never stale', () => {
  const r = checkRoutingFreshness([card('2026-12-07-trigger-eval.json', 'TRIGGER eval', ['premortem'], { casesSha: 'x' })], NOW);
  assert.deepEqual([r.stale.length, r.unrecorded.length], [0, 1]);
});

test('freshness: each kind is compared with its own newest run, and a same-day tie goes to the later name', () => {
  const r = checkRoutingFreshness([
    card('2026-12-20-b-trigger-eval.json', 'TRIGGER eval', ['premortem'], RECORDED),
    card('2026-12-20-a-trigger-eval.json', 'TRIGGER eval', ['premortem'], { ...RECORDED, corpusSha: 'eeeeeeeeeeee' }),
    card('2026-12-21-skill-selection-trigger-eval.json', 'SKILL-SELECTION eval', ['premortem'], { corpusSha: '111111111111', instrumentSha: '222222222222' }),
  ], NOW);
  assert.deepEqual(r.fresh.map((x) => x.file), ['2026-12-20-b-trigger-eval.json'], 'the later name wins the tie, whatever the listing order');
  assert.deepEqual(r.stale.map((x) => x.kind), ['SKILL-SELECTION eval'], 'the selection run is not compared with the framework corpus');
});
