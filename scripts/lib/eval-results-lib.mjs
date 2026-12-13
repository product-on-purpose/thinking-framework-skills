// =============================================================================
// eval-results-lib.mjs - pure checks over docs/internal/eval-results/.
//
// what-it-is:   the pure validation rules for the eval-results scorecard directory.
// what-it-does: runs two scopes (review M3) over the directory listing it is handed: (1) PAIRING -
//               every .md has a matching .json and vice versa, checked over every entry regardless
//               of schema, so the older advisor-routing files still pass; (2) SHAPE/contract -
//               only .json files that carry a `generated` eval-kind field are checked for the
//               required totals.* keys for that kind, and the required provenance.* keys: per
//               kind for kinds introduced after provenance was required, and for every eval kind
//               dated on or after RUN_PROVENANCE_FROM (roadmap C2-1), and the routing-input
//               fingerprints of a routing scorecard (format when present, presence from
//               ROUTING_INPUT_FROM). Also exports the advisory checkFreshness and
//               checkRoutingFreshness used by `npm run eval:freshness`.
// why:          a scorecard with no sibling doc (or vice versa) is an eval result nobody can find
//               the write-up for, and a scorecard missing its required totals/provenance can't be
//               trusted or reproduced later; this keeps the gate schema-agnostic so it can't red
//               committed history that predates the provenance requirement.
// used-by:      scripts/check-eval-results.mjs (run by scripts/check.mjs / npm run check);
//               tests/check-eval-results.test.mjs
// =============================================================================

import { ROUTING_INPUT_FROM, SHA12 } from './fingerprint-lib.mjs';

const REQUIRED_TOTALS = {
  'TRIGGER eval': ['triggerTop1Pct', 'falseFires'],
  'SKILL-SELECTION eval': ['triggerTop1Pct', 'falseFires'],
  'OUTPUT eval': ['passPct', 'failedChecks'],
};

// Provenance is required only for eval kinds introduced after this repo learned that an
// unattributed number cannot be reproduced, only re-measured. The older TRIGGER/OUTPUT
// scorecards genuinely carry none, and demanding it retroactively would red the gate on
// committed history rather than improve anything.
const REQUIRED_PROVENANCE = {
  'SKILL-SELECTION eval': ['model', 'corpus'],
};

// From this date, every behavioral scorecard must say which model and which case set produced it
// (roadmap C2-1). finalize.mjs and score-selection.mjs write these keys by construction and refuse
// to run without a model, so the rule costs a correct run nothing. Gated by the date in the
// filename, so the committed history - which genuinely carries no model - stays valid; inventing
// a model for it after the fact would be worse than its honest absence.
export const RUN_PROVENANCE_FROM = '2026-10-14';
const RUN_PROVENANCE = ['model', 'modelTier', 'casesSha'];

// Which sidecar field a scorecard kind stamps. TRIGGER and SKILL-SELECTION are different
// instruments against different corpora, but both measure triggering and both stamp the same
// field, so the newest of EITHER is what a sidecar's trigger date should reflect.
const STAMP_FIELD_FOR = {
  'OUTPUT eval': 'output_eval_status',
  'TRIGGER eval': 'trigger_eval_status',
  'SKILL-SELECTION eval': 'trigger_eval_status',
};

// Did the stamps a scorecard implies actually land on the sidecars?
//
// The hole this closes was hit live on 2026-09-13: a run reported `on 0 skill(s) (skipped 0)`,
// wrote its scorecard, and exited 0, leaving a scorecard dated that day beside 67 sidecars still
// claiming an older measurement date. The pairing and shape checks above saw nothing wrong,
// correctly - the scorecard was perfectly well-formed. What was wrong is that the sidecars never
// moved, which is a different assertion, and nothing made it. #139 guarded the two commit paths
// at the source; this guards the RESULT, so a third path (or a hand-edited sidecar) cannot
// reintroduce it.
//
// The naive rule - "every scorecard's date matches its skills' sidecars" - is WRONG and would red
// the gate on committed history: a sidecar carries ONE date per field, so an older run is
// legitimately superseded by a newer one. The rule that actually holds (measured across all 134
// slug x field pairs in the committed directory before being encoded here) is:
//
//     a sidecar's <field> must equal the date of the NEWEST scorecard of that field's kind
//     whose perSkill includes that skill.
//
// `readSidecar(slug)` returns the sidecar text, or null when there is no such skill directory -
// the referential checks in check-registry.mjs own that case, so it is skipped rather than
// double-reported here.
// field -> slug -> { date, file, parsed }: the newest scorecard of each field's kind per skill.
function newestByField(entries) {
  const newest = {};
  for (const e of entries || []) {
    const parsed = e && e.parsed;
    if (!parsed || !parsed.perSkill || typeof parsed.perSkill !== 'object') continue;
    const field = STAMP_FIELD_FOR[parsed.generated];
    if (!field) continue; // advisor-routing files and anything without a known kind
    const date = (String(e.name).match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (!date) continue;
    newest[field] = newest[field] || {};
    for (const slug of Object.keys(parsed.perSkill)) {
      const cur = newest[field][slug];
      if (!cur || date > cur.date) newest[field][slug] = { date, file: e.name, parsed };
    }
  }
  return newest;
}

export function checkStampsLanded(entries, readSidecar) {
  const newest = newestByField(entries);

  const problems = [];
  for (const field of Object.keys(newest).sort()) {
    for (const slug of Object.keys(newest[field]).sort()) {
      const { date, file } = newest[field][slug];
      const text = readSidecar(slug);
      if (text == null) continue;
      const m = String(text).match(new RegExp(`^\\s*${field}:\\s*(\\S+)`, 'm'));
      const got = m ? m[1] : '(absent)';
      if (got === `measured-${date}`) continue;
      problems.push(
        `${file} is the newest ${field} scorecard covering "${slug}", but ` +
        `skills/think-${slug}/skill.meta.yml reads ${field}: ${got} (expected measured-${date}). ` +
        `The scorecard claims a measurement the sidecar does not carry - most likely a stamping ` +
        `step that silently stamped nothing.`,
      );
    }
  }
  return problems;
}

// Advisory re-eval queue (roadmap C2-1): which skills' eval/cases.md changed since the newest
// scorecard that measured them? `currentSha` maps slug -> today's fingerprint (fingerprint-lib).
// A scorecard that predates fingerprints cannot answer, so its skills are counted as
// `unrecorded` rather than guessed at. Never a gate: the eval is deliberately offline, so this
// gives visibility into what is stale, not a red build that demands a paid re-run.
export function checkFreshness(entries, currentSha) {
  const out = { changed: [], fresh: 0, unrecorded: 0 };
  const newest = newestByField(entries);
  for (const field of Object.keys(newest).sort()) {
    for (const slug of Object.keys(newest[field]).sort()) {
      const { file, parsed } = newest[field][slug];
      const recorded = parsed.provenance?.skillCasesSha?.[slug];
      if (recorded === undefined) { out.unrecorded++; continue; }
      if (recorded === (currentSha[slug] ?? null)) { out.fresh++; continue; }
      out.changed.push({ field, slug, file, recorded, current: currentSha[slug] ?? null });
    }
  }
  return out;
}

// Routing input (backlog B5, decided 2026-12-12): which corpus the routers read and which workflow
// asked them. One line per scorecard that is the newest of its kind for at least one skill, because
// a changed entry changes the run's corpus for every skill that run measured, not just its own.
// `current` maps a kind to { corpusSha, corpusEntrySha, instruments: { <workflow path>: sha } } as
// they are now, and a run is compared with the current text of the workflow it recorded. A
// scorecard without corpusSha is counted as unrecorded, never as stale. Same-day ties go to the
// later file name, so the answer does not depend on the order a file system lists the directory.
const ROUTING_KINDS = ['TRIGGER eval', 'SKILL-SELECTION eval'];
export function checkRoutingFreshness(entries, current) {
  const out = { stale: [], fresh: [], unrecorded: [] };
  const sorted = [...(entries || [])].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const kind of ROUTING_KINDS) {
    const newest = {};
    for (const e of sorted) {
      const p = e && e.parsed;
      if (!p || p.generated !== kind || !p.perSkill || typeof p.perSkill !== 'object') continue;
      const date = (String(e.name).match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
      if (!date) continue;
      for (const slug of Object.keys(p.perSkill)) {
        const cur = newest[slug];
        if (!cur || date >= cur.date) newest[slug] = { date, file: e.name, parsed: p };
      }
    }
    const byFile = new Map();
    for (const { file, parsed } of Object.values(newest)) {
      const rec = byFile.get(file) || { file, parsed, skills: 0 };
      rec.skills++;
      byFile.set(file, rec);
    }
    const now = current[kind] || {};
    for (const { file, parsed, skills } of [...byFile.values()].sort((a, b) => (a.file < b.file ? -1 : 1))) {
      const prov = parsed.provenance || {};
      if (prov.corpusSha === undefined) { out.unrecorded.push({ kind, file, skills }); continue; }
      const was = prov.corpusEntrySha;
      const is = now.corpusEntrySha || {};
      const changedEntries = was ? [...new Set([...Object.keys(was), ...Object.keys(is)])].sort().filter((k) => was[k] !== is[k]) : [];
      const corpusChanged = prov.corpusSha !== now.corpusSha;
      const instrumentChanged = prov.instrumentSha !== (now.instruments || {})[prov.instrument];
      const rec = { kind, file, skills, corpusChanged, changedEntries, instrumentChanged };
      (corpusChanged || instrumentChanged ? out.stale : out.fresh).push(rec);
    }
  }
  return out;
}

// The routing-input fields' format, whenever a scorecard carries them, and their presence on
// routing scorecards dated from ROUTING_INPUT_FROM. A legacy rescore says why it has none.
function routingInputProblems(base, p, date) {
  const problems = [];
  const prov = p.provenance || {};
  for (const k of ['corpusSha', 'instrumentSha']) {
    if (k in prov && !SHA12.test(String(prov[k]))) problems.push(`${base}.json provenance.${k} is not a 12-hex fingerprint`);
  }
  if ('corpusEntrySha' in prov) {
    const m = prov.corpusEntrySha;
    if (!m || typeof m !== 'object' || Array.isArray(m) || Object.values(m).some((v) => !SHA12.test(String(v)))) {
      problems.push(`${base}.json provenance.corpusEntrySha must map each entry to a 12-hex fingerprint`);
    }
  }
  if (ROUTING_KINDS.includes(p.generated) && date && date >= ROUTING_INPUT_FROM) {
    const has = 'corpusSha' in prov && 'instrumentSha' in prov && typeof prov.instrument === 'string' && prov.instrument !== '';
    const legacy = typeof prov.routingInputNote === 'string' && prov.routingInputNote.trim() !== '';
    if (!has && !legacy) {
      problems.push(`${base}.json (${p.generated}) records no routing input: it needs provenance.corpusSha, provenance.instrumentSha and provenance.instrument, or a provenance.routingInputNote saying why not`);
    }
  }
  return problems;
}

export function checkEvalResults(entries) {
  const problems = [];
  const byBase = new Map();
  for (const e of entries) {
    const m = e.name.match(/^(.*)\.(md|json)$/i);
    if (!m) continue;
    const base = m[1];
    const ext = m[2].toLowerCase();
    const rec = byBase.get(base) || {};
    rec[ext] = e;
    byBase.set(base, rec);
  }
  for (const [base, rec] of [...byBase].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (rec.md && !rec.json) problems.push(`${base}.md has no matching .json sibling`);
    if (rec.json && !rec.md) problems.push(`${base}.json has no matching .md sibling`);
    if (rec.json) {
      const p = rec.json.parsed;
      if (p == null || typeof p !== 'object') { problems.push(`${base}.json does not parse as JSON`); continue; }
      const required = REQUIRED_TOTALS[p.generated]; // only eval scorecards have `generated`
      if (required) {
        for (const k of required) {
          if (!p.totals || !(k in p.totals)) problems.push(`${base}.json (${p.generated}) missing totals.${k}`);
        }
      }
      const date = (base.match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
      const requiredProv = [
        ...(REQUIRED_PROVENANCE[p.generated] || []),
        ...(required && date && date >= RUN_PROVENANCE_FROM ? RUN_PROVENANCE : []),
      ];
      for (const k of new Set(requiredProv)) {
        if (!p.provenance || !(k in p.provenance)) problems.push(`${base}.json (${p.generated}) missing provenance.${k}`);
      }
      problems.push(...routingInputProblems(base, p, date));
    }
  }
  return problems;
}
