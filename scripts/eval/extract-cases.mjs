#!/usr/bin/env node
// =============================================================================
// extract-cases.mjs - the deterministic answer-key for the behavioral TRIGGER eval.
//
// what-it-is:   the CLI that builds pooled routing cases (and, with --roster, the
//               skill-selection cases) from every skill's eval/cases.md.
// what-it-does: turns each "Should trigger" bullet into a trigger case (expected =
//               the authoring skill), resolves each "Should NOT trigger" bullet's
//               named alternative (or "none") against the chosen corpus, and emits
//               [gate] bullets as excluded-from-scoring gate cases, then annotates
//               `none` anti cases from scripts/eval/none-split.json when it has entries.
//               Prints { summary, cases } as JSON to stdout.
// why:          router agents must judge cases BLIND, never knowing which skill
//               authored one, so the score reflects the catalog's discriminability
//               and not an agent defending itself. This file is the one place that
//               resolves the answer key, so the blind copies handed to routers can
//               never see it.
// used-by:      run manually per scripts/eval/README.md (`node scripts/eval/extract-cases.mjs`
//               [--roster] [--none-split <path> | --no-none-split] [slugs...]); its output feeds route.workflow.mjs /
//               skill-selection.workflow.mjs (the blind prompts) and score.mjs /
//               finalize.mjs (the answer key).
// =============================================================================
//
// Parses each skill's eval/cases.md into pooled routing cases so that router agents can
// judge them BLIND (without seeing which skill authored a case, removing the bias of an
// agent "defending" its own skill). The harness scores routed-vs-expected afterward.
//
// A "## Should trigger" bullet  -> expected route = the authoring skill.
// A "## Should NOT trigger" bullet names the correct tool as `think-<slug>` in its
//   explanation (or says "unrelated") -> expected route = that named slug, or "none".
// A bullet tagged `[gate]` before its quoted prompt -> type "gate": the authoring skill
//   SHOULD fire, but its correct behavior is something other than a normal run (e.g. ask
//   one clarifying question). That is an OUTPUT-level contract, not a routing one, so a
//   trigger eval cannot score it either way; it is emitted, excluded from scoring, and
//   counted in the scorecard rather than silently dropped or mis-scored as a false fire.
//
// TWO CORPORA (the distinction this file is built around):
//   default      - the 63 shipped FRAMEWORKS (registry). Answers "which framework fits?"
//   --roster     - the INSTALLED surface from manifest.generated.json: 67 skills + 10
//                  commands. Answers "which skill does an agent invoke?" This is the only
//                  mode in which the four meta-skills are scoreable at all, because they
//                  are deliberately absent from the advisor's own recommendable corpus.
//
// Usage:
//   node scripts/eval/extract-cases.mjs                        # all shipped frameworks
//   node scripts/eval/extract-cases.mjs slugA slugB ...        # a subset (the pilot)
//   node scripts/eval/extract-cases.mjs --roster               # every skill, roster corpus
//   node scripts/eval/extract-cases.mjs --roster slugA slugB   # a subset, roster corpus
//   node scripts/eval/extract-cases.mjs --none-split <path>    # use a draft split file
//   node scripts/eval/extract-cases.mjs --no-none-split        # ignore the split file
// Prints a JSON object { cases: [...], summary } to stdout. A stale split entry (one that matches
// no case) is printed to stderr and the run exits 1, so a stale entry cannot pass quietly.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname, join, relative, basename, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRoster, resolveExpected, resolveAccepted, rosterCorpusText } from '../lib/selection-lib.mjs';
import { applyNoneSplit, validateNoneSplit } from '../lib/none-split-lib.mjs';
import { casesFingerprint, frameworkCorpusInput, rosterCorpusInput, instrumentFingerprint } from '../lib/fingerprint-lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..', '..');
const reg = (await import('file://' + join(ROOT, 'frameworks', 'registry.mjs').replace(/\\/g, '/'))).default;

const argv = process.argv.slice(2);
const useRoster = argv.includes('--roster');
const splitFlagAt = argv.indexOf('--none-split');
const splitPath = splitFlagAt === -1 ? null : argv[splitFlagAt + 1];
if (splitFlagAt !== -1 && (!splitPath || splitPath.startsWith('--'))) { console.error('extract-cases: --none-split needs a path'); process.exit(2); }
const skipSplit = argv.includes('--no-none-split');
// Which runner will route these cases: route.workflow.mjs by default, or the combined
// eval.workflow.mjs for a full pass. The routing input fingerprints that script.
if (argv.some((a) => a.startsWith('--workflow='))) { console.error('extract-cases: write --workflow <path>, with a space, not --workflow=<path>'); process.exit(2); }
const wfFlagAt = argv.indexOf('--workflow');
const FRAMEWORK_WORKFLOWS = ['scripts/eval/route.workflow.mjs', 'scripts/eval/eval.workflow.mjs'];
const wfArg = wfFlagAt === -1 ? FRAMEWORK_WORKFLOWS[0] : String(argv[wfFlagAt + 1] || '').replace(/\\/g, '/');
if (wfFlagAt !== -1 && (useRoster || !FRAMEWORK_WORKFLOWS.includes(wfArg))) {
  console.error(`extract-cases: --workflow takes one of ${FRAMEWORK_WORKFLOWS.join(', ')}, and not with --roster`);
  process.exit(2);
}
const want = argv.filter((a, i) => !a.startsWith('--') && !(splitFlagAt !== -1 && i === splitFlagAt + 1) && !(wfFlagAt !== -1 && i === wfFlagAt + 1));

const shippedSlugs = reg.frameworks.filter((f) => f.status === 'shipped').map((f) => f.slug);

// The corpus an anti-case's named alternative must exist in to be a scoreable expectation,
// and the default set of skills whose cases.md we read.
let corpus, defaultSlugs, rosterMeta = null, routingInput;
// The routing input (backlog B5): the corpus the routers will read and the workflow that will ask
// them, fingerprinted now because a Workflow script cannot read files. Pass `summary.routingInput`
// to the workflow as `args.routingInput`; it comes back with the routes and lands in the scorecard.
// Anything edited between this extraction and the run is not seen, so extract right before routing.
const FRAMEWORK_CORPUS = 'skills/think-framework-advisor/references/recommendable.json';
if (useRoster) {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'manifest.generated.json'), 'utf8'));
  const roster = buildRoster(manifest);
  corpus = roster.slugs;
  defaultSlugs = roster.entries.filter((e) => e.kind === 'skill').map((e) => e.slug);
  rosterMeta = { counts: roster.counts, collisions: roster.collisions };
  const workflow = 'scripts/eval/skill-selection.workflow.mjs';
  routingInput = {
    corpus: 'roster', corpusPath: 'extract-roster.mjs --corpus', ...rosterCorpusInput(rosterCorpusText(roster.entries)),
    workflow, instrumentSha: instrumentFingerprint(readFileSync(join(ROOT, workflow), 'utf8')),
  };
} else {
  corpus = new Set(shippedSlugs);
  defaultSlugs = shippedSlugs;
  const workflow = wfArg;
  routingInput = {
    corpus: 'frameworks', corpusPath: FRAMEWORK_CORPUS, ...frameworkCorpusInput(readFileSync(join(ROOT, FRAMEWORK_CORPUS), 'utf8')),
    workflow, instrumentSha: instrumentFingerprint(readFileSync(join(ROOT, workflow), 'utf8')),
  };
}
const slugs = want.length ? want : defaultSlugs;

// section between a "## <name>" heading and the next "## " heading
function section(md, nameRe) {
  const lines = md.split(/\r?\n/);
  const start = lines.findIndex((l) => /^## /.test(l) && nameRe.test(l));
  if (start === -1) return [];
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) if (/^## /.test(lines[i])) { end = i; break; }
  return lines.slice(start + 1, end);
}
const bullets = (ls) => ls.filter((l) => /^\s*-\s+/.test(l));
const firstQuoted = (s) => { const m = s.match(/"([^"]+)"/); return m ? m[1].trim() : null; };
// Where the first quoted span ends in `s`, measured on the RAW span (inner whitespace included), so
// text after the closing quote is never confused with text inside it.
const quoteEnd = (s) => { const m = s.match(/"([^"]+)"/); return m ? m.index + m[0].length : -1; };
const namedSkill = (s) => { const m = s.match(/`?think-([a-z0-9-]+)`?/); return m ? m[1] : null; };
// The tag sits BEFORE the quoted prompt, so neither firstQuoted nor the `after` slice below
// is affected by its presence.
const isGate = (b) => /^\s*-\s+\**\[gate\]/i.test(b);

const cases = [];
const namedById = new Map();
let id = 0;
const perSkill = {};
for (const slug of slugs) {
  const p = join(ROOT, 'skills', 'think-' + slug, 'eval', 'cases.md');
  if (!existsSync(p)) { console.error(`(skip ${slug}: no eval/cases.md)`); continue; }
  const md = readFileSync(p, 'utf8');
  perSkill[slug] = { trigger: 0, anti: 0, gate: 0 };

  // A bullet with no quoted prompt is silently unusable as a case. Say so (audit D-06): dropping
  // it quietly shrinks the corpus a published accuracy number is computed over, and the run still
  // reports success. extract-output.mjs already logs its equivalent skips; this matches it.
  for (const b of bullets(section(md, /Should trigger/i))) {
    const prompt = firstQuoted(b);
    if (!prompt) { console.error(`(skip ${slug}: a "Should trigger" bullet has no quoted prompt)`); continue; }
    cases.push({ id: `c${++id}`, prompt, expected: slug, type: 'trigger', source: slug });
    perSkill[slug].trigger++;
  }
  for (const b of bullets(section(md, /Should NOT trigger/i))) {
    const prompt = firstQuoted(b);
    if (!prompt) { console.error(`(skip ${slug}: a "Should NOT trigger" bullet has no quoted prompt)`); continue; }
    if (isGate(b)) {
      // The skill is the right tool here; only its behavior differs. Not routable either way.
      cases.push({ id: `c${++id}`, prompt, expected: slug, type: 'gate', source: slug });
      perSkill[slug].gate++;
      continue;
    }
    // strip the prompt span before looking for the named tool, so a think- inside the prompt is not mistaken for the answer
    const after = b.slice(quoteEnd(b));
    const rawNamed = namedSkill(after);
    const expected = resolveExpected(rawNamed, slug, corpus);
    // A redirect that resolved to `none` (absent from this corpus, or the skill itself) is kept aside
    // for the none-split rule only. It is never put on the case, so the key's bytes do not move.
    if (rawNamed && expected === 'none' && rawNamed !== slug) namedById.set(`c${id + 1}`, rawNamed);
    const accept = resolveAccepted(after, expected, slug, corpus);
    cases.push({ id: `c${++id}`, prompt, expected, type: 'anti', source: slug, ...(accept ? { accept } : {}) });
    perSkill[slug].anti++;
  }
}

// The `none` split (scripts/eval/none-split.json): a maintainer-owned file saying what `none` means
// for specific anti cases. Absent file = no entries. With no entries nothing below changes, so the
// output stays byte-identical to what it was before the split existed.
let annotated = cases, noneSplit = null, staleSplit = [];
if (!skipSplit) {
  const file = splitPath ? resolve(splitPath) : join(HERE, 'none-split.json');
  if (existsSync(file)) {
    const text = readFileSync(file, 'utf8');
    let doc;
    // Every real skill, whatever this extraction includes: an entry for an unknown skill is an error.
    const inventory = new Set(readdirSync(join(ROOT, 'skills'), { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name.startsWith('think-') && existsSync(join(ROOT, 'skills', d.name, 'eval', 'cases.md')))
      .map((d) => d.name.slice('think-'.length)));
    let r;
    try {
      doc = JSON.parse(text);
      // Every id either corpus can route to, whichever corpus this extraction uses: an accept slug
      // spelled as neither corpus spells it would be dropped in both and score a right pick as a miss.
      const known = new Set([...shippedSlugs, ...buildRoster(JSON.parse(readFileSync(join(ROOT, 'manifest.generated.json'), 'utf8'))).slugs]);
      validateNoneSplit(doc, inventory, known);
      if (doc.entries.length) r = applyNoneSplit(cases, doc, corpus, { named: namedById, inventory });
    } catch (err) { console.error(`extract-cases: ${file}: ${err.message}`); process.exit(1); }
    if (r) {
      annotated = r.cases;
      staleSplit = r.unmatched;
      const rel = relative(ROOT, file);
      const shown = rel && !rel.startsWith('..') && !isAbsolute(rel) ? rel.split(sep).join('/') : basename(file);
      noneSplit = { applied: r.applied.length, unmatched: r.unmatched.length, dropped: r.dropped.length, outOfScope: r.outOfScope, sha: casesFingerprint(text), path: shown };
    }
  }
}
for (const u of staleSplit) console.error(`extract-cases: stale none-split entry (${u.entry.skill}): ${u.reason}: "${u.entry.prompt}"`);

const summary = {
  corpus: useRoster ? 'roster' : 'frameworks',
  skills: Object.keys(perSkill).length,
  cases: cases.length,
  trigger: cases.filter((c) => c.type === 'trigger').length,
  anti: cases.filter((c) => c.type === 'anti').length,
  gate: cases.filter((c) => c.type === 'gate').length,
  antiNamed: cases.filter((c) => c.type === 'anti' && c.expected !== 'none').length,
  antiDecline: cases.filter((c) => c.type === 'anti' && c.expected === 'none').length,
  perSkill,
};
if (rosterMeta) summary.roster = rosterMeta;
summary.routingInput = routingInput;
if (noneSplit) summary.noneSplit = noneSplit;
if (staleSplit.length) process.exit(1);
process.stdout.write(JSON.stringify({ summary, cases: annotated }, null, 2) + '\n');
