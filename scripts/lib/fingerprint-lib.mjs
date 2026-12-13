// =============================================================================
// fingerprint-lib.mjs - content fingerprints for eval cases, and the run provenance built on them.
//
// what-it-is:   the pure functions that say WHICH case set and WHICH model produced a scorecard
//               (roadmap C2-1, SPEC-03).
// what-it-does: fingerprints a skill's eval/cases.md (sha256 of LF-normalized text, first 12 hex),
//               folds the per-skill fingerprints into one run fingerprint, resolves the run's model
//               from the sources that name it, and renders the one-line provenance header a
//               scorecard's .md carries.
// why:          a scorecard that records only a date can be re-measured but not reproduced. When the
//               model behind a published figure changes, or a skill's cases are edited after it was
//               measured, the figure moves and nothing says why. Recording the model and a case
//               fingerprint in every scorecard is what lets a later run be compared like for like.
// used-by:      scripts/eval/finalize.mjs (buildArtifacts, CLI); scripts/eval/score-selection.mjs;
//               scripts/eval/check-eval-freshness.mjs; tests/fingerprint-lib.test.mjs
//
// LF normalization matters here specifically: this repo is edited on Windows and CI runs on Linux,
// and an unnormalized hash of the same file would differ between the two checkouts.
// =============================================================================

import { createHash } from 'node:crypto';

export const MODEL_TIERS = ['haiku', 'sonnet', 'opus', 'fable'];

/** sha256 of LF-normalized text, first 12 hex characters. */
export function casesFingerprint(text) {
  return createHash('sha256').update(String(text).replace(/\r\n?/g, '\n'), 'utf8').digest('hex').slice(0, 12);
}

/**
 * One fingerprint per measured skill, keyed by bare slug, sorted. `readCases(slug)` returns the text
 * of skills/think-<slug>/eval/cases.md, or null when there is none (recorded as null, not skipped,
 * so a missing file is visible in the scorecard rather than silently absent).
 */
export function skillCasesFingerprints(slugs, readCases) {
  const out = {};
  for (const slug of [...new Set(slugs)].sort()) {
    const text = readCases(slug);
    out[slug] = text == null ? null : casesFingerprint(text);
  }
  return out;
}

/** The run's single fingerprint: a hash over the sorted per-skill fingerprints. */
export function combinedFingerprint(perSkill) {
  const lines = Object.keys(perSkill).sort().map((s) => `${s} ${perSkill[s] ?? 'missing'}`);
  return casesFingerprint(lines.join('\n'));
}

/**
 * Resolve the model a run measured. `model` is the resolved model ID the operator names
 * (e.g. claude-opus-5-5); the tier comes from the run output the workflow returned, with an
 * explicit tier as the fallback for output that predates the workflows recording it. Throws with
 * an operator-readable message on anything ambiguous, because a guessed model is worse than none.
 */
export function resolveRunModel({ model, tierSources }) {
  if (!model) throw new Error('--model <id> is required: the resolved model ID the run measured (e.g. claude-opus-5-5).');
  const tiers = [...new Set((tierSources || []).filter(Boolean))];
  if (tiers.length === 0) {
    throw new Error('no model tier: the run output carries no modelTier (it predates C2-1), so pass --model-tier <haiku|sonnet|opus|fable>.');
  }
  if (tiers.length > 1) {
    throw new Error(`the run's sources name different model tiers (${tiers.join(', ')}); finalize each run separately.`);
  }
  const [modelTier] = tiers;
  if (!MODEL_TIERS.includes(modelTier)) throw new Error(`unknown model tier "${modelTier}"; expected one of ${MODEL_TIERS.join(', ')}.`);
  if (!String(model).toLowerCase().includes(modelTier)) {
    throw new Error(`--model "${model}" does not name the tier the run used ("${modelTier}"); check which model actually ran.`);
  }
  return { model, modelTier };
}

/** The provenance a scorecard records for a run, given the slugs it scored. */
export function runProvenance({ model, modelTier, readCases }, slugs) {
  const skillCasesSha = skillCasesFingerprints(slugs, readCases);
  return { model, modelTier, casesSha: combinedFingerprint(skillCasesSha), skillCasesSha };
}

/**
 * How a routing run's agents were set up, from what the workflow returned. Figures compare only on
 * the same agent type (2026-11-04: Explore and the default subagent have different system prompts),
 * and an interleaved run words its router prompt differently, so a scorecard has to say which it was.
 * From 2026-11-07 the router prompt tells routers to read both files whole, and the workflow returns
 * reading: "whole-file". A run without the field used the older prompt, so the field is recorded
 * only when present, and older scorecards and goldens stay byte-identical.
 */
export function routerProvenance(routedRaw) {
  return {
    agentType: routedRaw?.agentType || 'default',
    batching: routedRaw?.interleave ? 'interleaved' : 'contiguous',
    ...(routedRaw?.reading ? { reading: routedRaw.reading } : {}),
    ...(Number.isInteger(routedRaw?.batchSize) ? { batchSize: routedRaw.batchSize } : {}),
  };
}

// -----------------------------------------------------------------------------
// The routing input: what the routers read, and the instrument that asked them (backlog B5,
// decided 2026-12-12). `casesSha` above says which ANSWER KEY scored a run. These say which
// CORPUS the routers chose from and which WORKFLOW (router prompt, schema, batching code) asked
// them, so that `eval:freshness` can see a description edit, a "When NOT to Use" write-back or a
// router-prompt edit, none of which touches any eval/cases.md.
//
// A Workflow script cannot read files, so these are taken when the run is PREPARED, by
// extract-cases.mjs, and handed to the workflow as `args.routingInput`. The workflow returns them
// with its routes, and the scorer records what the routes carry. A rescore of stored routes from
// before this existed therefore records no routing input, which is the truth, rather than the
// corpus on disk on the day of the rescore.
// -----------------------------------------------------------------------------

export const SHA12 = /^[0-9a-f]{12}$/;

/** JSON with object keys sorted at every depth, so an entry's hash ignores key order. */
export function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

/** One 12-hex hash per corpus entry, keyed by `keyOf(entry)`, sorted by key. */
export function entryFingerprints(entries, keyOf, valueOf = (e) => e) {
  const out = {};
  const pairs = (entries || []).map((e) => [keyOf(e), casesFingerprint(stableStringify(valueOf(e)))]);
  for (const [k, sha] of pairs.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))) out[k] = sha;
  return out;
}

/**
 * The framework corpus as the trigger-eval routers read it: recommendable.json. The whole-file hash
 * says whether the run's corpus differs; the per-entry hashes only name WHICH entries changed. Every
 * router chooses among the full set, so one changed entry can move picks for any skill.
 */
export function frameworkCorpusInput(text) {
  const doc = JSON.parse(String(text));
  const entries = [
    ...(doc.skills || []).map((s) => ({ key: s.name, entry: s })),
    ...(doc.recipes || []).map((r) => ({ key: `recipe:${r.name || r.slug}`, entry: r })),
  ];
  return {
    corpusSha: casesFingerprint(text),
    corpusEntrySha: entryFingerprints(entries, (x) => x.key, (x) => x.entry),
  };
}

/** The roster corpus as the skill-selection routers read it: the extract-roster --corpus text. */
export function rosterCorpusInput(corpusText) {
  const entries = JSON.parse(String(corpusText));
  return {
    corpusSha: casesFingerprint(corpusText),
    corpusEntrySha: entryFingerprints(entries, (e) => e.id),
  };
}

/**
 * The instrument: a workflow script with its full-line comments and blank lines removed. Those
 * lines cannot change what a router is asked, so a header edit does not mark every scorecard
 * stale. Everything else counts, including the router prompt, the output schema and the batching.
 */
export function instrumentFingerprint(workflowText) {
  const kept = String(workflowText).replace(/\r\n?/g, '\n').split('\n')
    .filter((l) => l.trim() !== '' && !l.trim().startsWith('//'));
  return casesFingerprint(kept.join('\n'));
}

/**
 * What a scorer records about the routing input, or the error that stops it. `legacyNote` is the
 * operator's stated reason to score routes that carry no routing input, such as a rescore of a run
 * from before 2026-12-12. From ROUTING_INPUT_FROM a scorecard needs one or the other, so a run that
 * forgot to pass `routingInput` is caught when it is scored, not after it is published.
 */
export function routingInputForScorecard({ routedRaw, expectedCorpus, date, legacyNote }) {
  const prov = routingInputProvenance(routedRaw, expectedCorpus);
  if (prov && legacyNote) throw new Error('the routes carry routing input, so --legacy-routing-input does not apply; drop it.');
  if (prov) return prov;
  if (legacyNote) return { routingInputNote: legacyNote };
  if (date >= ROUTING_INPUT_FROM) {
    throw new Error(
      'the routes carry no routing input. Pass summary.routingInput from extract-cases.mjs to the workflow as ' +
      'args.routingInput, or, to score routes from before that existed, pass --legacy-routing-input "<why>".',
    );
  }
  return null;
}

// From this date a routing scorecard must record its routing input or say why it cannot. It is
// later than every committed scorecard, so history stays valid without a rewrite.
export const ROUTING_INPUT_FROM = '2026-12-13';

/**
 * The routing-input provenance a scorecard records, from what the routes carried back. Returns
 * null when the routes carry none (a run prepared before 2026-12-12, or a workflow called without
 * `routingInput`). Throws when the routes carry input for the other corpus, because a scorecard
 * would then describe a file its routers never read.
 */
export function routingInputProvenance(routedRaw, expectedCorpus) {
  const ri = routedRaw && routedRaw.routingInput;
  if (!ri) return null;
  if (ri.corpus !== expectedCorpus) {
    throw new Error(`the routes carry routing input for the "${ri.corpus}" corpus, but this scorer reads the "${expectedCorpus}" corpus.`);
  }
  for (const k of ['corpusSha', 'instrumentSha']) {
    if (!SHA12.test(String(ri[k]))) throw new Error(`routingInput.${k} is not a 12-hex fingerprint (got ${JSON.stringify(ri[k])}).`);
  }
  return {
    corpusSha: ri.corpusSha,
    ...(ri.corpusEntrySha ? { corpusEntrySha: ri.corpusEntrySha } : {}),
    instrumentSha: ri.instrumentSha,
    instrument: ri.workflow,
  };
}

/** Insert the one-line provenance header directly under a scorecard's H1 title. */
export function withRunLine(md, date, prov) {
  const n = Object.keys(prov.skillCasesSha || {}).length;
  const whose = n === 1 ? "1 skill's" : `${n} skills'`;
  const reads = prov.reading ? `, ${prov.reading} reads` : '';
  const routers = prov.agentType ? ` | routers: \`${prov.agentType}\` agent, ${prov.batching} batches${reads}` : '';
  const line = `Run: ${date} | model: \`${prov.model}\` (tier \`${prov.modelTier}\`) | cases: \`${prov.casesSha}\` (fingerprint of ${whose} eval/cases.md)${routers}`;
  const i = md.indexOf('\n\n');
  return i === -1 ? `${md}\n\n${line}\n` : `${md.slice(0, i)}\n\n${line}${md.slice(i)}`;
}
