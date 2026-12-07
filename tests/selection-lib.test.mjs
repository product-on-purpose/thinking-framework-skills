import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRoster,
  resolveExpected,
  resolveAccepted,
  normalizeRouted,
  tallyCommandPicks,
  normalizeForScoring,
} from '../scripts/lib/selection-lib.mjs';
import { scoreTrigger } from '../scripts/eval/score-lib.mjs';

// Pure-function tests with in-memory fixtures (no fs), matching the cases-lib / score-lib
// precedent. Negative-first: each block leads with the defect it exists to catch.

const MANIFEST = {
  skills: [
    { name: 'think-premortem', path: 'skills/think-premortem/SKILL.md', description: 'Imagine the failure first.' },
    { name: 'think-framework-advisor', path: 'skills/think-framework-advisor/SKILL.md', description: 'Route a situation.' },
    { name: 'think-research-framework', path: 'skills/think-research-framework/SKILL.md', description: 'Research a method.' },
  ],
  commands: [
    { name: 'think-stress-test-decision', path: 'commands/think-stress-test-decision.md', description: 'Run the chain.', mapsTo: 'think-stress-test-decision' },
    { name: 'think-research-framework', path: 'commands/think-research-framework.md', description: 'Run the engine.', mapsTo: 'think-research-framework' },
  ],
};

// --- buildRoster -------------------------------------------------------------------

test('buildRoster: a command sharing a skill name does NOT collapse into one entry', () => {
  // The defect: keying the roster by bare slug silently drops one of the two
  // `think-research-framework` surfaces, so the eval can never see the collision it exists
  // to measure.
  const { entries } = buildRoster(MANIFEST);
  assert.equal(entries.length, 5, 'all 3 skills + 2 commands must survive');
  const ids = entries.map((e) => e.id);
  assert.ok(ids.includes('research-framework'), 'the skill keeps the bare slug');
  assert.ok(ids.includes('command:research-framework'), 'the command is kind-qualified');
  assert.equal(new Set(ids).size, ids.length, 'ids must be unique');
});

test('buildRoster: reports the skill/command name collision explicitly', () => {
  // The defect: an unreported collision makes a `research-framework` pick ambiguous at
  // scoring time, and nothing in the artifact says so.
  const { collisions } = buildRoster(MANIFEST);
  assert.deepEqual(collisions, ['research-framework']);
});

test('buildRoster: a non-colliding command is not reported as a collision', () => {
  const { collisions } = buildRoster(MANIFEST);
  assert.ok(!collisions.includes('stress-test-decision'));
});

test('buildRoster: commands are kind-qualified, skills are bare', () => {
  const { entries } = buildRoster(MANIFEST);
  const byId = Object.fromEntries(entries.map((e) => [e.id, e]));
  assert.equal(byId['premortem'].kind, 'skill');
  assert.equal(byId['command:stress-test-decision'].kind, 'command');
  assert.equal(byId['command:stress-test-decision'].slug, 'stress-test-decision');
});

test('buildRoster: entries carry ONLY what an agent actually sees', () => {
  // The defect: leaking anti_triggers / not_use / overlaps turns the skill-selection eval
  // back into the framework-routing eval, which already exists and measures something else.
  const { entries } = buildRoster({
    skills: [{ name: 'think-premortem', path: 'p', description: 'd', anti_triggers: ['x'], overlaps: ['y'] }],
    commands: [],
  });
  assert.deepEqual(Object.keys(entries[0]).sort(), ['description', 'id', 'kind', 'name', 'slug']);
});

test('buildRoster: an entry with no description is a problem, not a silent blank', () => {
  const { problems } = buildRoster({ skills: [{ name: 'think-x', path: 'p' }], commands: [] });
  assert.ok(problems.some((p) => /think-x/.test(p) && /description/i.test(p)), problems.join('; '));
});

test('buildRoster: counts report skills and commands separately', () => {
  const { counts } = buildRoster(MANIFEST);
  assert.deepEqual(counts, { skills: 3, commands: 2, total: 5 });
});

// --- resolveExpected ---------------------------------------------------------------

test('resolveExpected: a named tool outside the corpus degrades to "none"', () => {
  // This is the exact line that made 5 meta-skill anti-cases unscoreable: the tool was
  // named in the prose but absent from the corpus being searched.
  assert.equal(resolveExpected('framework-advisor', 'top3', new Set(['premortem'])), 'none');
});

test('resolveExpected: the same name IS resolved once the corpus contains it', () => {
  const corpus = new Set(['premortem', 'framework-advisor']);
  assert.equal(resolveExpected('framework-advisor', 'top3', corpus), 'framework-advisor');
});

test('resolveExpected: a self-reference never becomes the expected route', () => {
  const corpus = new Set(['top3']);
  assert.equal(resolveExpected('top3', 'top3', corpus), 'none');
});

test('resolveExpected: no named tool means "none"', () => {
  assert.equal(resolveExpected(null, 'top3', new Set(['top3', 'premortem'])), 'none');
});

// --- normalizeRouted ---------------------------------------------------------------

test('normalizeRouted: a colliding command pick resolves to the skill it shares a name with', () => {
  // `command:research-framework` and the skill `research-framework` are the same
  // capability (the command is the runnable wrapper), so counting them as different picks
  // would manufacture a routing miss that did not happen.
  const r = normalizeRouted('command:research-framework', new Set(['research-framework']));
  assert.deepEqual(r, { id: 'research-framework', normalized: true });
});

test('normalizeRouted: a non-colliding command pick is left alone', () => {
  // The defect: normalizing every command would erase exactly the signal guardrail 6 wants
  // (a command stealing a pick from a skill).
  const r = normalizeRouted('command:stress-test-decision', new Set(['research-framework']));
  assert.deepEqual(r, { id: 'command:stress-test-decision', normalized: false });
});

test('normalizeRouted: a plain skill pick passes through untouched', () => {
  assert.deepEqual(normalizeRouted('premortem', new Set(['research-framework'])), { id: 'premortem', normalized: false });
});

test('normalizeRouted: tolerates a missing/undefined pick', () => {
  assert.deepEqual(normalizeRouted(undefined, new Set()), { id: undefined, normalized: false });
});

// --- tallyCommandPicks -------------------------------------------------------------

const CASES = [
  { id: 'c1', type: 'trigger', source: 'premortem', expected: 'premortem' },
  { id: 'c2', type: 'anti', source: 'top3', expected: 'framework-advisor' },
  { id: 'c3', type: 'gate', source: 'framework-advisor', expected: 'none' },
];

test('tallyCommandPicks: counts a command stealing a pick on a trigger case', () => {
  // The guardrail-6 number. The defect it catches: scoring only top1 === expected reports
  // "a miss" without ever revealing that the thief was an always-loaded command.
  const routes = [{ id: 'c1', top1: 'command:stress-test-decision', top3: [] }];
  const t = tallyCommandPicks(CASES, routes, new Set());
  assert.equal(t.onTrigger, 1);
  assert.equal(t.total, 1);
});

test('tallyCommandPicks: counts trigger and anti separately', () => {
  const routes = [
    { id: 'c1', top1: 'command:stress-test-decision', top3: [] },
    { id: 'c2', top1: 'command:reframe-problem', top3: [] },
  ];
  const t = tallyCommandPicks(CASES, routes, new Set());
  assert.equal(t.onTrigger, 1);
  assert.equal(t.onAnti, 1);
  assert.equal(t.total, 2);
});

test('tallyCommandPicks: a normalized collision pick is NOT counted as a command pick', () => {
  const routes = [{ id: 'c1', top1: 'command:research-framework', top3: [] }];
  const t = tallyCommandPicks(CASES, routes, new Set(['research-framework']));
  assert.equal(t.total, 0, 'it resolved to the skill, so no command stole anything');
  assert.equal(t.normalized, 1);
});

test('tallyCommandPicks: gate cases are excluded from the tally', () => {
  // Gate cases are excluded from scoring entirely, so counting their picks would report a
  // number over a denominator the scorecard never shows.
  const routes = [{ id: 'c3', top1: 'command:reframe-problem', top3: [] }];
  const t = tallyCommandPicks(CASES, routes, new Set());
  assert.equal(t.total, 0);
});

test('tallyCommandPicks: records examples for the scorecard, not just a count', () => {
  const routes = [{ id: 'c1', top1: 'command:stress-test-decision', top3: [] }];
  const t = tallyCommandPicks(CASES, routes, new Set());
  assert.deepEqual(t.examples, [{ id: 'c1', type: 'trigger', want: 'premortem', got: 'command:stress-test-decision', key: 'trigger', ok: false }]);
});

test('tallyCommandPicks: no command picks yields an explicit zero, not an empty object', () => {
  const routes = [{ id: 'c1', top1: 'premortem', top3: [] }];
  const t = tallyCommandPicks(CASES, routes, new Set());
  assert.deepEqual(t, { onTrigger: 0, onAnti: 0, total: 0, normalized: 0, examples: [] });
});

// --- resolveAccepted ------------------------------------------------------------------

test('resolveAccepted: a bare "think-a or think-b" does NOT widen the key', () => {
  // The defect this catches: two authored bullets already read "think-a or think-b" and were
  // always scored against the first slug alone. Reading "or" as a second answer would move
  // published figures that no maintainer decided to move.
  const after = ' (generate options; route to `think-brainwriting` or `think-far-analogy-ideation`)';
  const corpus = new Set(['brainwriting', 'far-analogy-ideation']);
  assert.equal(resolveAccepted(after, 'brainwriting', 'contradiction-resolution', corpus), null);
});

test('resolveAccepted: "also accept think-x" widens the key, primary first', () => {
  const after = ' (risk surfacing; route to think-red-team-light; also accept think-premortem)';
  const corpus = new Set(['red-team-light', 'premortem']);
  assert.deepEqual(resolveAccepted(after, 'red-team-light', 'five-whys', corpus), ['red-team-light', 'premortem']);
});

test('resolveAccepted: an also-accepted slug outside the corpus, or the source itself, is dropped', () => {
  const corpus = new Set(['red-team-light']);
  assert.equal(resolveAccepted(' (route to think-red-team-light; also accept think-premortem)', 'red-team-light', 'swot', corpus), null);
  assert.equal(resolveAccepted(' (route to think-red-team-light; also accept think-swot)', 'red-team-light', 'swot', new Set(['red-team-light', 'swot'])), null);
});

test('resolveAccepted: a decline ("none") is never widened', () => {
  assert.equal(resolveAccepted(' (trivial; also accept think-premortem)', 'none', 'swot', new Set(['premortem'])), null);
});

// --- normalizeForScoring (2026-12-06: the scorer sees what the tally sees) -----------------

const OWN = [
  { id: 'a1', type: 'anti', source: 'research-framework', expected: 'none', prompt: 'p' },
  { id: 't1', type: 'trigger', source: 'research-framework', expected: 'research-framework', prompt: 'q' },
];
const COL = new Set(['research-framework']);

test('normalizeForScoring: a command that IS the case\'s own skill scores as a false fire', () => {
  // The defect: the tally normalized `command:research-framework` to the skill, but the scorer got
  // the raw route, compared it with the source `research-framework`, and counted no fire.
  const routes = { routes: [{ id: 'a1', top1: 'command:research-framework', top3: [] }] };
  assert.equal(scoreTrigger(OWN, routes).json.totals.falseFires, 0, 'the raw route hides the false fire');
  const n = normalizeForScoring(OWN, routes, COL);
  assert.equal(n.normalized, 1);
  assert.equal(scoreTrigger(n.cases, n.routedRaw).json.totals.falseFires, 1);
});

test('normalizeForScoring: maps top3 and the key\'s own slugs, and leaves other commands alone', () => {
  const cases = [{ id: 'x', type: 'anti', source: 'premortem', expected: 'none', noneMeaning: 'category', noneAccept: ['command:research-framework', 'command:stress-test-decision'], accept: ['command:research-framework'] }];
  const routes = [{ id: 'x', top1: 'command:stress-test-decision', top3: ['command:research-framework', 'woop'] }];
  const n = normalizeForScoring(cases, routes, COL);
  assert.equal(n.routedRaw[0].top1, 'command:stress-test-decision', 'a non-colliding command is a distinct pick');
  assert.deepEqual(n.routedRaw[0].top3, ['research-framework', 'woop']);
  assert.deepEqual(n.cases[0].noneAccept, ['research-framework', 'command:stress-test-decision']);
  assert.deepEqual(n.cases[0].accept, ['research-framework']);
});

test('normalizeForScoring: keeps routedRaw fields and does not mutate its inputs', () => {
  const routes = { agentType: 'Explore', modelTier: 'opus', routes: [{ id: 't1', top1: 'command:research-framework', top3: [] }] };
  const before = JSON.stringify({ OWN, routes });
  const n = normalizeForScoring(OWN, routes, COL);
  assert.equal(n.routedRaw.agentType, 'Explore');
  assert.equal(n.routedRaw.modelTier, 'opus');
  assert.equal(n.routedRaw.routes[0].top1, 'research-framework');
  assert.equal(JSON.stringify({ OWN, routes }), before);
  assert.equal(scoreTrigger(n.cases, n.routedRaw).json.totals.triggerTop1, 1);
});

// --- command-pick verdicts (2026-12-06: the preamble says what the key says) ----------------

test('tallyCommandPicks: a command the key accepts on a category case is marked a hit, not "wanted none"', () => {
  const cases = [
    { id: 'k1', type: 'anti', source: 'premortem', expected: 'none', noneMeaning: 'category', noneAccept: ['command:stress-test-decision'] },
    { id: 'k2', type: 'anti', source: 'premortem', expected: 'none', noneMeaning: 'either', noneAccept: ['woop'] },
    { id: 'k3', type: 'anti', source: 'premortem', expected: 'none', noneMeaning: 'no-tool' },
    { id: 'k4', type: 'anti', source: 'premortem', expected: 'none' },
    { id: 'k5', type: 'anti', source: 'premortem', expected: 'woop', accept: ['woop', 'command:stress-test-decision'] },
  ];
  const routes = cases.map((c) => ({ id: c.id, top1: 'command:stress-test-decision', top3: [] }));
  const byId = Object.fromEntries(tallyCommandPicks(cases, routes, new Set()).examples.map((e) => [e.id, e]));
  assert.deepEqual([byId.k1.key, byId.k1.ok, byId.k1.want], ['category', true, 'command:stress-test-decision']);
  assert.deepEqual([byId.k2.key, byId.k2.ok, byId.k2.want], ['either', false, 'none or woop']);
  assert.deepEqual([byId.k3.key, byId.k3.ok], ['no-tool', false]);
  assert.deepEqual([byId.k4.key, byId.k4.ok], ['unclassified', null], 'no figure counts an unclassified pick');
  assert.deepEqual([byId.k5.key, byId.k5.ok], ['named', true]);
});
