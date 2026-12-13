// =============================================================================
// skill-selection.workflow.mjs - the blind router for the skill-selection eval.
//
// what-it-is:   the Workflow-tool script that asks blind agents which INSTALLED tool they
//               would invoke for each eval-case situation.
// what-it-does: shards the blind prompts into batches, fans out router agents in throttle-safe
//               serial groups against the roster corpus, and returns {routes:[{id,top1,top3}]}.
// why:          the sibling of route.workflow.mjs, and deliberately different in three ways: it
//               routes against the installed roster rather than recommendable.json, its persona
//               is an agent choosing a tool rather than "the routing core of an advisor" (an
//               advisor persona structurally never selects itself), and it shows name +
//               description only. That is what makes the meta-skills measurable.
// used-by:      the Workflow tool (scriptPath); scored by scripts/eval/score-selection.mjs
//
// Run via the Workflow tool:
//   Workflow({ scriptPath: "scripts/eval/skill-selection.workflow.mjs",
//              args: { model, blindPath, rosterPath, count, batchSize, agentType, interleave } })
//
//   model      : REQUIRED. The tier every eval agent runs on (haiku | sonnet | opus | fable),
//                returned as modelTier so finalize.mjs records what actually ran.
//   blindPath  : absolute path to a JSON array of {id, prompt} situations (ids c1..cN),
//                the BLIND copy (no answer key) written from extract-cases.mjs --roster.
//   rosterPath : absolute path to the roster corpus from extract-roster.mjs --corpus:
//                [{id, kind, description}] for every installed skill and command.
//   count      : N (the number of situations).
//   batchSize  : situations per router agent (default 25).
//   agentType  : optional subagent type for the routers, returned in the result. Leave it out to
//                use the default Workflow subagent. See "WHAT THE ROUTERS SEE" below.
//   interleave : optional. true deals prompts across routers instead of cutting contiguous batches,
//                and is returned in the result. This changes the router prompt's wording, so a run
//                with it is a different instrument from one without, and the two do not compare.
//   routingInput : the `summary.routingInput` object from extract-cases.mjs --roster, passed
//                through unchanged and returned with the routes, so the scorecard can say which
//                roster and which script the routers had. Omit it and none is recorded.
//   wholeRead  : optional, default true. The router prompt tells routers to read both files whole,
//                because a default Read returns 25,000 tokens and the blind file is larger. The
//                framework catalog was the file most routers cut short (2026-11-06,
//                docs/internal/experiments/2026-11-06-clean-router-run.md).
//                The result carries reading: "whole-file". Pass false only to reproduce a run from
//                before 2026-11-07; it restores the old wording and omits the field.
//
// WHAT THE ROUTERS SEE (measured 2026-11-04, roadmap C2-4): the roster shows name + description
// only, but the default Workflow subagent also receives the project's AGENTS.md, whose skill
// table lists each skill's family, tier and artifact, and the auto-memory index. An installed
// user's agent gets neither, so "name + description only" holds for the roster file and not for
// a default router's whole context. Pass agentType to run routers without that context, and
// confirm from the transcripts that it worked.
//
// HOW THIS DIFFERS FROM route.workflow.mjs, and why both exist:
//
//   route.workflow.mjs  routes against recommendable.json - the 63 shipped FRAMEWORKS,
//                       enriched with anti_triggers / not_use / overlaps. It answers
//                       "which framework fits this situation?".
//   this workflow       routes against the INSTALLED ROSTER - 67 skills + 10 commands,
//                       name + description only. It answers "which tool would an agent
//                       actually invoke?".
//
// Three consequences that are the whole point:
//   1. The four meta-skills are IN this corpus. They are deliberately absent from
//      recommendable.json (which is the advisor's list of things to recommend, not a
//      roster of installed skills), so the framework eval can never return
//      `framework-advisor` as a pick - it is the wrong instrument, not a failing skill.
//   2. The persona is an AGENT CHOOSING A TOOL, not "the routing core of an advisor".
//      An advisor persona structurally never selects itself, which would bake in exactly
//      the blindness this eval exists to remove.
//   3. Only name + description are shown - the surface an agent really sees. Passing the
//      enriched fields would quietly turn this back into the framework eval.
//
// Commands are kind-qualified (`command:<slug>`) so a command pick is a distinct string
// from a skill pick; that is what makes guardrail-6 interference countable at scoring time.
// Score with scripts/eval/score-selection.mjs. See scripts/eval/README.md.
//
// The router agents deliberately INHERIT the session model rather than pinning a cheaper
// tier: the whole value of running both evals on the same day is that `provenance.model`
// matches the framework eval's, so the two corpora can be compared with the model held
// constant. A cheaper router would confound the one variable this design isolates.
// =============================================================================

export const meta = {
  name: 'tfs-skill-selection-eval-router',
  description: 'Behavioral skill-selection router: blind agents choose which installed skill or command they would invoke for each eval-case situation, against the roster an agent actually sees, so skill selection (not framework routing) can be scored.',
  phases: [{ title: 'Select', detail: 'blind agents pick the one installed skill or command they would invoke (top1 + top3)' }],
}

const A = typeof args === 'string' ? JSON.parse(args) : (args || {})
const blindPath = A.blindPath
const rosterPath = A.rosterPath
const count = A.count
const batchSize = A.batchSize || 25
const agentType = A.agentType
const interleave = A.interleave === true
const wholeRead = A.wholeRead !== false
const routingInput = A.routingInput
if (!blindPath || !rosterPath || !count) throw new Error('skill-selection.workflow.mjs requires args { model, blindPath, rosterPath, count, batchSize?, agentType?, interleave?, wholeRead?, routingInput? }')
if (routingInput && (routingInput.corpus !== 'roster' || routingInput.workflow !== 'scripts/eval/skill-selection.workflow.mjs')) throw new Error('skill-selection.workflow.mjs: args.routingInput was prepared for ' + routingInput.workflow + ' (' + routingInput.corpus + ' corpus); pass summary.routingInput from extract-cases.mjs --roster.')

// The model every eval agent below runs on (roadmap C2-1). Required, so a run's model is a
// deliberate choice rather than whatever the session inherits, and returned as modelTier so
// finalize.mjs records the tier that actually ran instead of one an operator retypes.
const MODEL_TIERS = ['haiku', 'sonnet', 'opus', 'fable']
const modelTier = A.model
if (!MODEL_TIERS.includes(modelTier)) {
  throw new Error(`skill-selection.workflow.mjs requires args.model, one of ${MODEL_TIERS.join(' | ')} (got ${JSON.stringify(modelTier)}): the model the run measures, which the scorecard records.`)
}

const SELECT_SCHEMA = {
  type: 'object', additionalProperties: false, required: ['routes'],
  properties: {
    routes: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false, required: ['id', 'top1', 'top3'],
        properties: {
          id: { type: 'string' },
          top1: { type: 'string', description: "the id you would invoke, or 'none'" },
          top3: { type: 'array', items: { type: 'string' }, description: 'up to 3 ids, best first' },
        },
      },
    },
  },
}

function selectPrompt(startN, endN, ids) {
  const scope = ids ? `one of ${ids.map((n) => `c${n}`).join(', ')}` : `c${startN} through c${endN} inclusive`
  const cover = ids ? 'listed above' : `in c${startN}..c${endN}`
  const readLine = wholeRead
    ? 'Read these two files whole, using the Read tool. Either may be larger than one default Read returns, so pass `allow_large: true`, and if a result says it stopped early, keep reading with `offset` until you reach the end. Do not use a search such as Grep, Glob or a shell command in place of reading a file. Route nothing until you have read both files in full:'
    : 'Read these two files (use the Read tool):'
  return `You are an AI agent with a library of thinking-framework tools installed. For each user prompt below, decide which SINGLE installed tool you would invoke to handle it - or decline when none of them is the right response.

${readLine}
- ${rosterPath} - the tools installed, as a JSON array of {id, kind, description}. This is the whole of what you know about each tool: its id and its description.
- ${blindPath} - a JSON array of {id, prompt} user situations.

The roster contains two kinds of tool:
- kind "skill" (id is a bare slug like \`premortem\`) - runs ONE thinking method and emits its artifact.
- kind "command" (id is prefixed, like \`command:stress-test-decision\`) - runs a CHAIN of several methods end to end as a single pre-built sequence.
A command is the right pick only when the situation genuinely calls for the whole chain; a skill is the right pick when one method does the job. Return the id EXACTLY as it appears in the roster, including the \`command:\` prefix when you pick a command.

Process ONLY the situations whose id is ${scope}. For each, judge purely on the match between the user's prompt and each tool's description:
- top1: the id of the single tool you would invoke, OR the literal "none" if the situation is trivial, unrelated to structured thinking, already-decided, a plain factual or coding request, or genuinely better handled with no tool at all. Do NOT force a fit - many of these situations are deliberately wrong-tool or no-tool, and "none" is often the right answer.
- top3: up to three ids in rank order, best first; [] if nothing fits.

You do NOT know which tool (if any) authored a situation, and you must not assume one did. Judge fit only. Return {routes: [{id, top1, top3}]} covering every id ${cover}.`
}

function chunkRanges(total, size) {
  const out = []
  for (let s = 1; s <= total; s += size) out.push([s, Math.min(s + size - 1, total)])
  return out
}
// Deals the ids out one at a time, so prompts that sit next to each other never share a router. The
// prompts for one skill are adjacent in the blind file, so a contiguous batch lets one router move
// a whole skill's cases (2026-11-04, c529 c531 c533). No randomness, so a run's batches reproduce.
function interleavedBatches(total, size) {
  const n = Math.ceil(total / size)
  const out = Array.from({ length: n }, () => [])
  for (let i = 1; i <= total; i++) out[(i - 1) % n].push(i)
  return out
}
function groupz(arr, n) { const o = []; for (let i = 0; i < arr.length; i += n) o.push(arr.slice(i, i + n)); return o }

phase('Select')
const ranges = chunkRanges(count, batchSize)
const GROUP = 5
const batches = interleave
  ? interleavedBatches(count, batchSize).map((ids, i) => ({ label: `select:batch-${i + 1}`, prompt: selectPrompt(0, 0, ids) }))
  : ranges.map(([a, b]) => ({ label: `select:c${a}-c${b}`, prompt: selectPrompt(a, b) }))
const groups = groupz(batches, GROUP)
log(`Selecting for ${count} blind situations in ${batches.length} ${interleave ? 'interleaved ' : ''}batches (<=${batchSize} each), ${groups.length} serial groups of <=${GROUP} (throttle-safe), against the installed roster.`)

const parts = []
for (let g = 0; g < groups.length; g++) {
  const got = await parallel(groups[g].map(({ label, prompt }) => () =>
    agent(prompt, { label, phase: 'Select', schema: SELECT_SCHEMA, model: modelTier, ...(agentType ? { agentType } : {}) })
      .then((r) => (r && r.routes) || [])
      .catch(() => [])
  ))
  parts.push(...got)
  log(`Group ${g + 1}/${groups.length} done - ${parts.flat().length}/${count} situations selected so far.`)
}

const routes = parts.flat()
log(`Selection complete: ${routes.length}/${count} situations selected.`)
return { modelTier, ...(agentType ? { agentType } : {}), ...(interleave ? { interleave } : {}), ...(wholeRead ? { reading: 'whole-file' } : {}), batchSize, ...(routingInput ? { routingInput } : {}), count, routed: routes.length, routes }
