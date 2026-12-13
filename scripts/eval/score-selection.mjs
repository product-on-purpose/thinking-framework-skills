#!/usr/bin/env node
// =============================================================================
// score-selection.mjs - finalize a skill-selection run into committed scorecards.
//
// what-it-is:   the commit path for the SKILL-SELECTION eval, the sibling of finalize.mjs.
// what-it-does: scores a routed run, writes the paired .md + .json under
//               docs/internal/eval-results/, records provenance (model, corpus, sampling,
//               gate exclusions) and the guardrail-6 command-pick tally, and stamps ONLY
//               the skills the run actually measured.
// why:          it reuses finalize.buildArtifacts so the paired artifacts cannot drift - the exact
//               failure finalize.mjs was introduced to end - while owning what this eval adds.
//               The scoped stamping matters: finalize's default walks the 63 registry
//               frameworks, so finalizing a meta-skill run through it would re-date 63
//               sidecars the run never looked at.
//               When the cases file carries the `none` split, it records noneSplitSha too.
// used-by:      run by hand after the skill-selection workflow; see scripts/eval/README.md
//
// The sibling of finalize.mjs for the roster corpus. It deliberately REUSES
// finalize.buildArtifacts (so the paired .md/.json can never drift - the exact failure
// finalize.mjs was introduced to end) and adds only what this eval owns:
//
//   - provenance: model, corpus, sampling, gate exclusions, roster counts. A number with
//     no model recorded can only ever be re-measured, not reproduced; gate layer 15
//     requires provenance.model + provenance.corpus for this eval kind.
//   - the guardrail-6 tally: how often an always-loaded COMMAND took the top pick away
//     from a skill. That question is why this instrument exists - the framework trigger
//     eval routes against recommendable.json, which the commands never touched, so it
//     cannot see command interference at all.
//   - stamping EXACTLY the skills this run measured. finalize's default walks the 63
//     registry frameworks, which this run never looked at.
//
// Usage:
//   node scripts/eval/score-selection.mjs <YYYY-MM-DD> <cases.json> <routed.json> \
//        --model <id> [--sampling <text>] [--stamp a,b,c | --no-stamp] [--note <text>] [--dry-run]
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildArtifacts, casesReader } from './finalize.mjs';
import { resolveRunModel, routingInputForScorecard } from '../lib/fingerprint-lib.mjs';
import { stampMeta, missingStampTargets } from './stamp-meta.mjs';
import { noneSplitProvenance } from '../lib/none-split-lib.mjs';
import { buildRoster, tallyCommandPicks, normalizeForScoring } from '../lib/selection-lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const META_SKILLS = ['framework-advisor', 'top3', 'random-frameworks', 'research-framework'];

const argv = process.argv.slice(2);
const flag = (name) => { const i = argv.indexOf(name); return i === -1 ? null : argv[i + 1]; };
const positional = argv.filter((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));
const [date, casesPath, routedPath] = positional;
const model = flag('--model');

const USAGE = 'Usage: node scripts/eval/score-selection.mjs <YYYY-MM-DD> <cases.json> <routed.json> --model <id> [--model-tier <tier>] [--sampling <text>] [--stamp a,b,c | --no-stamp] [--note <text>] [--legacy-routing-input <why>] [--dry-run]';
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !casesPath || !routedPath || !model) {
  console.error(USAGE);
  process.exit(2);
}

const readJson = (p) => JSON.parse(readFileSync(resolve(ROOT, p), 'utf8'));
const casesDoc = readJson(casesPath);
const cases = casesDoc.cases || casesDoc;
const routedRaw = readJson(routedPath);
const routes = routedRaw.routes || routedRaw;

// The tier the run actually used comes back from the workflow (roadmap C2-1); --model-tier is
// only for routed output that predates it. Resolved before anything is written.
let run;
try {
  const resolved = resolveRunModel({ model, tierSources: [routedRaw.modelTier, flag('--model-tier')] });
  run = { ...resolved, readCases: casesReader(ROOT) };
} catch (err) {
  console.error(`score-selection: ${err.message}\n${USAGE}`);
  process.exit(2);
}

const roster = buildRoster(JSON.parse(readFileSync(join(ROOT, 'manifest.generated.json'), 'utf8')));
const collisionSet = new Set(roster.collisions);
const picks = tallyCommandPicks(cases, routes, collisionSet);
const gateCases = cases.filter((c) => c.type === 'gate');
// The `none` split: when extract-cases.mjs annotated the key, record the split file's sha.
const splitProv = noneSplitProvenance(casesDoc);

const provenance = {
  model,
  corpus: 'roster',
  rosterCounts: roster.counts,
  rosterCollisions: roster.collisions,
  sampling: flag('--sampling') || 'all cases supplied',
  casesSupplied: cases.length,
  gateExcluded: gateCases.length,
  commandPicks: { onTrigger: picks.onTrigger, onAnti: picks.onAnti, total: picks.total, collisionNormalized: picks.normalized },
};

if (splitProv) Object.assign(provenance, splitProv);

// The routing input (backlog B5): which roster and which workflow the routers had, as the routes
// carried it back. Never rebuilt here: the roster below comes from today's manifest, not the run's.
try {
  const ri = routingInputForScorecard({ routedRaw, expectedCorpus: 'roster', date, legacyNote: flag('--legacy-routing-input') });
  if (ri) Object.assign(provenance, ri);
} catch (err) {
  console.error(`score-selection: ${err.message} Nothing was written.\n${USAGE}`);
  process.exit(2);
}

// A scorecard that was re-scored from stored routes rather than produced by a fresh run has to
// say so ON ITS FACE, or the date at the top silently claims more than the artifact earned.
// Lands in the .json (so it is assertable) and at the TOP of the .md (so it is unmissable).
// The label is neutral ("Note"), so the note's own text must say what it is: a re-score says
// it was re-scored, and a fresh run's caveat (such as unrouted ids) says that instead. The
// label read "Corrected scorecard" until 2026-11-30, which mislabelled a fresh run's caveat.
const note = flag('--note');
if (note) provenance.note = note;

// What else the routers had in front of them depends on the agent type the run used. A default
// Workflow subagent receives this repo's AGENTS.md and the memory index; a named type such as
// Explore omits them (2026-11-05 router context audit). The sentence used to assert the default
// unconditionally, which was false for every Explore run.
// Only the two setups the audit established get a context claim; any other recorded type is
// reported as recorded, with the transcripts named as the place to check.
const routerContext = routedRaw.agentType === 'Explore'
  ? "The routers ran as the `Explore` agent type, which the 2026-11-05 audit found omits this repo's `AGENTS.md` and the memory index, so this repo's skill table is not in their context. Confirm that from each run's transcripts, as the eval README says."
  : routedRaw.agentType
    ? `The routers ran as the \`${routedRaw.agentType}\` agent type. What that type receives has not been audited, so check the transcripts before saying what else was in their context.`
    : "No agent type is recorded, which means default Workflow subagents. Those received this repo's `AGENTS.md` and the memory index in the 2026-11-05 audit, so this is the roster's content and not the router's whole context.";

// The framework corpus size is read from the catalog, not typed: the sentence said "63" after the
// catalog reached 66.
// The count is incidental to this scorecard, so an unreadable catalog drops the count from the
// sentence rather than failing the scoring.
let frameworkCount = null;
try {
  const catalogDoc = JSON.parse(readFileSync(join(ROOT, 'skills', 'think-framework-advisor', 'references', 'recommendable.json'), 'utf8'));
  const list = Array.isArray(catalogDoc) ? catalogDoc : (catalogDoc && Array.isArray(catalogDoc.skills) ? catalogDoc.skills : null);
  if (list) frameworkCount = list.length;
} catch { frameworkCount = null; }
const frameworkPhrase = frameworkCount ? `the ${frameworkCount} shipped frameworks` : 'the shipped frameworks';

const { cases: scoredCases, routedRaw: scoredRouted } = normalizeForScoring(cases, routedRaw, collisionSet);
const scoringInput = { cases: scoredCases, routedRaw: scoredRouted };
// Where an unclassified pick is listed: the scorer names the section "Unclassified other-tool
// picks" once the key carries the none split, and "Other-tool picks" before that.
const otherToolSection = cases.some((c) => c.noneMeaning) ? 'Unclassified other-tool picks' : 'Other-tool picks';
const unclassifiedPicks = picks.examples.filter((e) => e.key === 'unclassified').length;
const describePick = (e) => {
  const head = `- \`${e.id}\` (${e.type}) got \`${e.got}\``;
  if (e.key === 'unclassified') return `${head}: the key names no alternative and the case is unclassified, so no figure counts it (listed under "${otherToolSection}" below)`;
  const kind = e.key === 'trigger' || e.key === 'named' ? '' : ` (${e.key} case)`;
  return `${head}: the key accepts \`${e.want}\`${kind}, so it is scored as ${e.ok ? 'a hit' : 'a miss'}`;
};

const arts = buildArtifacts({
  date,
  prefix: 'skill-selection',
  // The scorer sees the collision-normalized key and routes, the same mapping the command tally
  // uses, so a pick of a command that IS its own skill scores as that skill (a false fire on its
  // own anti case) instead of slipping past as a different tool. See normalizeForScoring.
  trigger: { ...scoringInput, generated: 'SKILL-SELECTION eval', title: 'Skill-selection eval', provenance, noneSplitPath: splitProv?.noneSplitPath },
  run,
});

// The two things a reader of this scorecard must not have to reconstruct: what the corpus
// was, and whether a command stole a pick. Both go in the .md, not only the .json.
// `null` means "omit this block"; '' is a real blank line and must survive.
const blocks = [
  note ? `> **Note.** ${note}` : null,
  '## What this scorecard measures (and what it does not)',
  `Corpus: the **installed roster** - ${roster.counts.skills} skills + ${roster.counts.commands} commands (\`manifest.generated.json\`), each listed in the roster file as name + description only, which is what an installed agent weighs. ${routerContext}`,
  `This is NOT the framework-routing eval. That one routes against \`recommendable.json\` (${frameworkPhrase}) and answers "which framework fits this situation?". This one answers "which installed skill would an agent invoke?" - the question the meta-skills' trigger contracts actually make, and the only one that can see command interference.`,
  `Sampling: ${provenance.sampling}. Cases supplied: ${cases.length}. (The model and the case fingerprint are on the \`Run:\` line under the title.)`,
  `### Command interference (guardrail 6): ${picks.total} command pick(s)`,
  'The nine recipe commands plus `think-research-framework` are always-loaded description surface. Guardrail 6 asks whether adding them degraded skill selection; the framework trigger eval **cannot** answer that, because it routes against a corpus the commands never touched. Here they compete directly.',
  picks.total === 0
    ? '_No command took the top pick on any scored case. The added command surface did not steal a selection._'
    : [
        `- On trigger cases (a skill was the right answer): **${picks.onTrigger}**`,
        `- On anti cases: **${picks.onAnti}**${unclassifiedPicks ? ` (${unclassifiedPicks} on an unclassified case with no named alternative, which also appear${unclassifiedPicks === 1 ? 's' : ''} under "${otherToolSection}" below)` : ''}`,
        '',
        ...picks.examples.map(describePick),
      ].join('\n'),
  picks.normalized
    ? `${picks.normalized} pick(s) of \`command:research-framework\` were normalized to the skill \`research-framework\`: it ships as both a skill and a command, so the two are the same capability and counting them apart would manufacture a miss that did not happen.`
    : null,
  gateCases.length ? `### Excluded from every figure above: ${gateCases.length} gate case(s)` : null,
  gateCases.length ? gateCases.map((c) => `- \`${c.id}\` (${c.source}): "${c.prompt.slice(0, 90)}"`).join('\n') : null,
  gateCases.length
    ? 'A gate case is one where the authoring skill IS the right tool but its correct behavior is not a normal run (e.g. ask exactly one clarifying question). That is an output-level contract a routing eval cannot judge in either direction, so it is excluded rather than scored. Counting one as an anti-case would report correct behavior as a false fire.'
    : null,
];
const preamble = '\n' + blocks.filter((b) => b !== null).join('\n\n') + '\n\n';

// Splice the preamble in ABOVE the headline figures, so nobody reads "trigger accuracy"
// without first reading which corpus produced it.
for (const a of arts) {
  if (!a.path.endsWith('.md')) continue;
  const lines = a.content.split('\n');
  const cut = lines.findIndex((l) => l.startsWith('- **Trigger accuracy'));
  a.content = cut === -1
    ? a.content + preamble
    : lines.slice(0, cut).join('\n') + preamble + lines.slice(cut).join('\n');
}

const dry = argv.includes('--dry-run');

// Resolve the stamp targets BEFORE writing anything. A scorecard whose stamps silently went
// nowhere is the failure this ordering exists to prevent: on 2026-09-13 a miscomputed slug list
// (mapped over `.slug` on a corpus that carries `id`) reduced to [], stamped zero sidecars, and
// the scorecard was written anyway at exit 0 - leaving a run dated that day beside 67 sidecars
// claiming an older date. stampMeta now throws on an empty list, but throwing AFTER the write
// would still leave a committable artifact behind, so the check happens first.
const wantsStamp = !argv.includes('--no-stamp');
const stampSlugs = wantsStamp
  ? (flag('--stamp') || META_SKILLS.join(',')).split(',').map((s) => s.trim()).filter(Boolean)
  : [];
if (wantsStamp && stampSlugs.length === 0) {
  console.error(
    `score-selection: --stamp resolved to zero targets, which is an operator error rather than an ` +
    `intent (to stamp nothing, pass --no-stamp). No scorecard was written.`,
  );
  process.exit(2);
}
const missingTargets = wantsStamp ? missingStampTargets(ROOT, stampSlugs) : [];
if (missingTargets.length) {
  console.error(
    `score-selection: ${missingTargets.length} of ${stampSlugs.length} --stamp target(s) name no ` +
    `skills/think-<slug>/skill.meta.yml - ${missingTargets.slice(0, 8).join(', ')}` +
    `${missingTargets.length > 8 ? ', ...' : ''}. Note --stamp takes BARE slugs (no think- prefix). ` +
    `No scorecard was written.`,
  );
  process.exit(2);
}

if (!dry) for (const a of arts) writeFileSync(resolve(ROOT, a.path), a.content, 'utf8');

let stampNote = 'skipped (--no-stamp)';
if (wantsStamp) {
  const slugs = stampSlugs;
  if (dry) {
    stampNote = `would stamp ${slugs.length}: ${slugs.join(', ')}`;
  } else {
    const { stamped, skipped } = await stampMeta(date, 'trigger', ROOT, slugs);
    stampNote = `trigger_eval_status -> measured-${date} on ${stamped} skill(s) (skipped ${skipped}): ${slugs.join(', ')}`;
  }
}

console.log(`score-selection: ${dry ? '[dry run] would write' : 'wrote'}\n  ` + arts.map((a) => a.path).join('\n  '));
console.log(`score-selection: command picks ${picks.total} (trigger ${picks.onTrigger}, anti ${picks.onAnti}); gate excluded ${gateCases.length}`);
console.log(`score-selection: stamps ${stampNote}`);
