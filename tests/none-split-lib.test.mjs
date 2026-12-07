// =============================================================================
// none-split-lib.test.mjs - tests for the `none` split validator and applier.
//
// what-it-is:   unit tests for scripts/lib/none-split-lib.mjs.
// what-it-does: checks each validation error, annotation of no-tool and category entries,
//               the unmatched / dropped / outOfScope reports, and that inputs are not mutated.
// used-by:      npm test
// =============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateNoneSplit, applyNoneSplit } from '../scripts/lib/none-split-lib.mjs';

const entry = (over = {}) => ({ skill: 'premortem', prompt: 'p1', meaning: 'no-tool', decided: '2026-11-30', ...over });
const doc = (...entries) => ({ about: 'x', entries });
const CASES = [
  { id: 'c1', prompt: 'p1', expected: 'none', type: 'anti', source: 'premortem' },
  { id: 'c2', prompt: 'p2', expected: 'woop', type: 'anti', source: 'premortem' },
  { id: 'c3', prompt: 'p1', expected: 'premortem', type: 'trigger', source: 'premortem' },
  { id: 'c4', prompt: 'p4', expected: 'none', type: 'anti', source: 'swot' },
];

test('validateNoneSplit accepts the empty file and good entries', () => {
  assert.deepEqual(validateNoneSplit(doc()), []);
  assert.equal(validateNoneSplit(doc(entry(), entry({ prompt: 'p4', meaning: 'category', accept: ['woop', 'command:x'], note: 'n' }))).length, 2);
});

test('validateNoneSplit rejects malformed shapes with a clear message', () => {
  assert.throws(() => validateNoneSplit(null), /JSON object/);
  assert.throws(() => validateNoneSplit({ entries: [] }), /about/);
  assert.throws(() => validateNoneSplit({ about: 'x' }), /entries/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'other' }))), /meaning/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'category' }))), /accept is required/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'category', accept: [] }))), /accept is required/);
  assert.throws(() => validateNoneSplit(doc(entry({ accept: ['woop'] }))), /forbidden/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'category', accept: ['Bad Slug'] }))), /bad slug/);
  assert.throws(() => validateNoneSplit(doc(entry({ decided: '2026-13-45' }))), /decided/);
  assert.throws(() => validateNoneSplit(doc(entry({ decided: 'yesterday' }))), /decided/);
  assert.throws(() => validateNoneSplit(doc(entry({ skill: 'think-premortem' }))), /bare slug/);
  assert.throws(() => validateNoneSplit(doc(entry(), entry())), /duplicates/);
});

test('applyNoneSplit annotates a no-tool and a category case', () => {
  const r = applyNoneSplit(CASES, doc(entry(), entry({ skill: 'swot', prompt: 'p4', meaning: 'category', accept: ['woop', 'premortem'] })), new Set(['woop', 'premortem', 'swot']));
  assert.equal(r.applied.length, 2);
  assert.equal(r.cases.find((c) => c.id === 'c1').noneMeaning, 'no-tool');
  const c4 = r.cases.find((c) => c.id === 'c4');
  assert.equal(c4.noneMeaning, 'category');
  assert.deepEqual(c4.noneAccept, ['woop', 'premortem']);
  assert.equal(r.cases.find((c) => c.id === 'c3').noneMeaning, undefined, 'a trigger case with the same prompt is untouched');
  assert.deepEqual([r.unmatched, r.dropped], [[], []]);
});

test('applyNoneSplit reports an entry as unmatched when the prompt differs by one character', () => {
  const r = applyNoneSplit(CASES, doc(entry({ prompt: 'p1 ' })), new Set());
  assert.equal(r.unmatched.length, 1);
  assert.equal(r.applied.length, 0);
});

test('applyNoneSplit never overrides a bullet that names a slug', () => {
  const r = applyNoneSplit(CASES, doc(entry({ prompt: 'p2' })), new Set());
  assert.equal(r.unmatched.length, 1);
  assert.match(r.unmatched[0].reason, /names `woop`/);
  assert.equal(r.cases.find((c) => c.id === 'c2').noneMeaning, undefined);
});

test('applyNoneSplit drops a command slug in the frameworks corpus but keeps it in the roster corpus', () => {
  const d = doc(entry({ meaning: 'category', accept: ['woop', 'command:stress-test-decision'] }));
  const fw = applyNoneSplit(CASES, d, new Set(['woop']));
  assert.deepEqual(fw.cases[0].noneAccept, ['woop']);
  assert.equal(fw.dropped.length, 1);
  assert.deepEqual(fw.dropped[0].slugs, ['command:stress-test-decision']);
  const ro = applyNoneSplit(CASES, d, new Set(['woop', 'command:stress-test-decision']));
  assert.deepEqual(ro.cases[0].noneAccept, ['woop', 'command:stress-test-decision']);
  assert.equal(ro.dropped.length, 0);
});

test('applyNoneSplit leaves a category case un-annotated when no accept slug is in the corpus', () => {
  const r = applyNoneSplit(CASES, doc(entry({ meaning: 'category', accept: ['command:x'] })), new Set(['woop']));
  assert.equal(r.cases[0].noneMeaning, undefined);
  assert.equal(r.applied.length, 0);
  assert.equal(r.dropped.length, 1);
  assert.equal(r.unmatched.length, 0);
});

test('applyNoneSplit does not mutate its inputs', () => {
  const before = JSON.stringify(CASES);
  const d = doc(entry());
  const dBefore = JSON.stringify(d);
  const r = applyNoneSplit(CASES, d, new Set());
  assert.equal(JSON.stringify(CASES), before);
  assert.equal(JSON.stringify(d), dBefore);
  assert.notEqual(r.cases[0], CASES[0]);
});

test('applyNoneSplit counts entries for skills outside the extraction as outOfScope', () => {
  const r = applyNoneSplit(CASES, doc(entry({ skill: 'not-extracted' })), new Set());
  assert.equal(r.outOfScope, 1);
  assert.deepEqual([r.applied.length, r.unmatched.length], [0, 0]);
});

// --- review fixes -----------------------------------------------------------------------

import { noneSplitProvenance } from '../scripts/lib/none-split-lib.mjs';

test('validateNoneSplit: an unknown skill is an error when an inventory is supplied', () => {
  const inv = new Set(['premortem', 'swot']);
  assert.doesNotThrow(() => validateNoneSplit(doc(entry()), inv));
  assert.throws(() => validateNoneSplit(doc(entry({ skill: 'premorten' })), inv), /not a skill with an eval\/cases\.md/);
  assert.throws(() => applyNoneSplit(CASES, doc(entry({ skill: 'premorten' })), new Set(), { inventory: inv }), /premorten/);
  // A real skill that this extraction did not include stays out of scope, not an error.
  const r = applyNoneSplit(CASES, doc(entry({ skill: 'woop' })), new Set(), { inventory: new Set(['premortem', 'swot', 'woop']) });
  assert.equal(r.outOfScope, 1);
});

test('validateNoneSplit: own skill in accept, command:think- slugs and impossible dates are rejected', () => {
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'category', accept: ['premortem'] }))), /own skill/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'category', accept: ['command:premortem'] }))), /own skill/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'category', accept: ['command:think-research-framework'] }))), /bad slug/);
  assert.throws(() => validateNoneSplit(doc(entry({ decided: '2026-02-30' }))), /decided/);
  assert.doesNotThrow(() => validateNoneSplit(doc(entry({ decided: '2028-02-29' }))));
});

test('applyNoneSplit: a prompt shared by two anti cases of one skill is an error naming both', () => {
  const two = [...CASES, { id: 'c9', prompt: 'p1', expected: 'none', type: 'anti', source: 'premortem' }];
  const r = applyNoneSplit(two, doc(entry()), new Set());
  assert.equal(r.unmatched.length, 1);
  assert.match(r.unmatched[0].reason, /c1, c9/);
  assert.equal(r.applied.length, 0);
});

test('applyNoneSplit: a bullet that names a redirect missing from the corpus takes only a category entry that accepts it', () => {
  const named = new Map([['c1', 'stress-test-decision']]);
  const noTool = applyNoneSplit(CASES, doc(entry()), new Set(), { named });
  assert.equal(noTool.unmatched.length, 1);
  assert.match(noTool.unmatched[0].reason, /no-tool entry is wrong/);
  const wrong = applyNoneSplit(CASES, doc(entry({ meaning: 'category', accept: ['woop'] })), new Set(['woop']), { named });
  assert.equal(wrong.unmatched.length, 1);
  assert.match(wrong.unmatched[0].reason, /accept list must include/);
  const ok = applyNoneSplit(CASES, doc(entry({ meaning: 'category', accept: ['command:stress-test-decision'] })), new Set(['command:stress-test-decision']), { named });
  assert.equal(ok.unmatched.length, 0);
  assert.deepEqual(ok.cases[0].noneAccept, ['command:stress-test-decision']);
  const bare = applyNoneSplit(CASES, doc(entry({ meaning: 'category', accept: ['stress-test-decision'] })), new Set(['stress-test-decision']), { named });
  assert.equal(bare.unmatched.length, 0);
});

test('noneSplitProvenance: only when a case is annotated, and it carries sha and path', () => {
  const summary = { noneSplit: { sha: 'abc', path: 'scripts/eval/none-split.json' } };
  assert.equal(noneSplitProvenance({ summary, cases: [{ id: 'c1' }] }), null);
  assert.equal(noneSplitProvenance({ cases: [{ noneMeaning: 'no-tool' }] }), null);
  assert.deepEqual(noneSplitProvenance({ summary, cases: [{ noneMeaning: 'no-tool' }] }), { noneSplitSha: 'abc', noneSplitPath: 'scripts/eval/none-split.json' });
});

// --- the `either` meaning (decline or category) ----------------------------------------

test('validateNoneSplit: either needs a non-empty accept and may not accept its own skill', () => {
  assert.equal(validateNoneSplit(doc(entry({ meaning: 'either', accept: ['woop'] }))).length, 1);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'either' }))), /accept is required and non-empty for meaning "either"/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'either', accept: [] }))), /accept is required/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'either', accept: ['premortem'] }))), /own skill/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'either', accept: ['command:premortem'] }))), /own skill/);
  assert.throws(() => validateNoneSplit(doc(entry({ meaning: 'either', accept: ['think-woop'] }))), /bad slug/);
});

test('applyNoneSplit annotates an either case with its meaning and accept list', () => {
  const r = applyNoneSplit(CASES, doc(entry({ meaning: 'either', accept: ['woop'] })), new Set(['woop']));
  const c1 = r.cases.find((c) => c.id === 'c1');
  assert.equal(c1.noneMeaning, 'either');
  assert.deepEqual(c1.noneAccept, ['woop']);
  assert.equal(r.applied.length, 1);
});

test('applyNoneSplit: an either entry follows the named-redirect rule like a category entry', () => {
  const named = new Map([['c1', 'stress-test-decision']]);
  const wrong = applyNoneSplit(CASES, doc(entry({ meaning: 'either', accept: ['woop'] })), new Set(['woop']), { named });
  assert.equal(wrong.unmatched.length, 1);
  assert.match(wrong.unmatched[0].reason, /accept list must include/);
  const ok = applyNoneSplit(CASES, doc(entry({ meaning: 'either', accept: ['command:stress-test-decision'] })), new Set(['command:stress-test-decision']), { named });
  assert.equal(ok.unmatched.length, 0);
  assert.equal(ok.cases[0].noneMeaning, 'either');
});

test('applyNoneSplit: an either entry with no accept slug in the corpus is left un-annotated', () => {
  const r = applyNoneSplit(CASES, doc(entry({ meaning: 'either', accept: ['command:x'] })), new Set(['woop']));
  assert.equal(r.cases.find((c) => c.id === 'c1').noneMeaning, undefined);
  assert.equal(r.dropped.length, 1);
});

test('validateNoneSplit: with a known-corpus set, an accept slug spelled as no corpus spells it is an error', () => {
  // The defect (2026-12-04 Codex review): `stress-test-decision` exists only as
  // `command:stress-test-decision`, so the bare spelling validated, was dropped in both corpora, and
  // a router picking the named command scored a miss.
  const known = new Set(['woop', 'premortem', 'command:stress-test-decision']);
  const cat = (accept) => doc(entry({ meaning: 'category', accept }));
  assert.throws(() => validateNoneSplit(cat(['stress-test-decision']), undefined, known), /exists only as a command: write "command:stress-test-decision"/);
  assert.throws(() => validateNoneSplit(cat(['command:woop']), undefined, known), /exists only as a skill: write "woop"/);
  assert.throws(() => validateNoneSplit(cat(['nonesuch']), undefined, known), /exists in no routing corpus/);
  assert.doesNotThrow(() => validateNoneSplit(cat(['command:stress-test-decision', 'woop']), undefined, known));
  assert.doesNotThrow(() => validateNoneSplit(cat(['stress-test-decision'])), 'without the set the check is off, as before');
});
