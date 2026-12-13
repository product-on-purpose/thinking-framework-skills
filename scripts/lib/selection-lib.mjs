// =============================================================================
// selection-lib.mjs - the pure rules behind the skill-selection eval.
//
// what-it-is:   the corpus half of the SKILL-SELECTION behavioral eval: the installed roster
//               an agent actually sees, plus how a case resolves against it.
// what-it-does: builds the roster from the plugin manifest (skills bare, commands
//               kind-qualified `command:<slug>`), reports skill/command name collisions,
//               resolves an anti-case's named alternative against a supplied corpus, and
//               tallies how often a command took the top pick away from a skill.
// why:          framework routing and skill selection are different questions. The trigger eval
//               routes against the advisor's 63-framework corpus, which contains no meta-skills,
//               so it can never return `framework-advisor` and cannot see command interference
//               at all. This is the corpus half of the instrument that can.
// used-by:      scripts/eval/extract-roster.mjs; scripts/eval/extract-cases.mjs (--roster);
//               scripts/eval/score-selection.mjs; tests/selection-lib.test.mjs
//
// The two evals answer different questions and the difference is the whole point:
//
//   framework routing  - "which of the 63 shipped FRAMEWORKS fits this situation?"
//                        corpus: skills/think-framework-advisor/references/recommendable.json
//   skill selection    - "which of the INSTALLED skills/commands does an agent invoke?"
//                        corpus: manifest.generated.json (what an installer actually loads)
//
// The first cannot measure the four meta-skills: they are deliberately absent from the
// advisor's own corpus of things to recommend, so a router reading it can never return
// `framework-advisor` as a pick. That is not a bug in the corpus - it is the wrong
// instrument for the question. This lib builds the right one.
//
// Two invariants this file exists to hold:
//   1. A roster entry carries ONLY name + description (what an agent actually sees).
//      Leaking anti_triggers / not_use / overlaps would quietly turn this back into the
//      framework eval.
//   2. Commands are kind-qualified (`command:<slug>`) so a command pick is a distinct
//      string from a skill pick. That is what makes guardrail-6 interference measurable
//      without touching the scorer, which compares picks by strict equality.
//
// Sibling to cases-lib.mjs / score-lib.mjs: pure, no fs, no process exit. Callers own IO.
// =============================================================================

const COMMAND_PREFIX = 'command:';

const stripThink = (name) => String(name).replace(/^think-/, '');

// Build the roster an agent actually sees from the generated plugin manifest.
// Returns { entries, slugs, collisions, counts, problems }.
//   entry: { id, slug, kind: 'skill'|'command', name, description }
//   id: the bare slug for a skill, `command:<slug>` for a command.
/**
 * The roster corpus exactly as the skill-selection routers read it: the text that
 * `extract-roster.mjs --corpus` writes. extract-cases.mjs --roster hashes this same text, so the
 * fingerprint a run records describes the file its routers were handed.
 */
export function rosterCorpusText(entries) {
  return JSON.stringify(entries.map((e) => ({ id: e.id, kind: e.kind, description: e.description })), null, 2) + '\n';
}

export function buildRoster(manifest) {
  const problems = [];
  const entries = [];
  const skillSlugs = new Set();
  const commandSlugs = new Set();

  const take = (raw, kind) => {
    const list = Array.isArray(raw) ? raw : [];
    for (const item of list) {
      const name = item && item.name;
      if (!name) { problems.push(`${kind} entry has no name`); continue; }
      const slug = stripThink(name);
      const description = item.description;
      if (!description || !String(description).trim()) {
        problems.push(`${name}: no description - an agent would see a nameless tool`);
      }
      (kind === 'skill' ? skillSlugs : commandSlugs).add(slug);
      entries.push({
        id: kind === 'command' ? COMMAND_PREFIX + slug : slug,
        slug,
        kind,
        name,
        description: description ? String(description) : '',
      });
    }
  };
  take(manifest && manifest.skills, 'skill');
  take(manifest && manifest.commands, 'command');

  // A name that ships as BOTH a skill and a command is the same capability reached two
  // ways (the command is the runnable wrapper). Everything else in commands/ maps to a
  // recipe chain, which is genuinely a different surface from any single skill.
  const collisions = [...commandSlugs].filter((s) => skillSlugs.has(s)).sort();

  return {
    entries,
    slugs: new Set(entries.map((e) => e.id)),
    collisions,
    counts: { skills: skillSlugs.size, commands: commandSlugs.size, total: entries.length },
    problems,
  };
}

// Resolve the expected route for an anti-case that names an alternative tool in its prose.
//
// This is the parameterized form of the single line in extract-cases.mjs that made five
// meta-skill anti-cases unscoreable: the alternative was named plainly in the text but
// absent from the corpus being searched, so it silently degraded to 'none'. Same rule,
// different corpus.
export function resolveExpected(named, source, corpus) {
  if (!named) return 'none';
  if (named === source) return 'none';
  const has = corpus instanceof Set ? corpus.has(named) : Array.isArray(corpus) && corpus.includes(named);
  return has ? named : 'none';
}

// The further right answers an anti-case accepts, beyond its first-named alternative.
//
// A maintainer widens an answer key by writing `also accept think-<slug>` in the bullet's
// parenthetical, after the primary redirect. Only that explicit phrase widens: a bare
// "think-a or think-b" already appears in authored bullets (contradiction-resolution,
// process-tracing) and was always scored against the first slug alone, so reading "or" as
// a second answer would silently move published figures nobody decided to move.
//
// Returns the full accepted list (primary first) when the key was widened, else null, so a
// case object only grows an `accept` field when it genuinely has more than one right answer.
export function resolveAccepted(after, primary, source, corpus) {
  if (primary === 'none') return null;
  const extra = [...String(after).matchAll(/also accept\s+`?think-([a-z0-9-]+)`?/gi)]
    .map((m) => resolveExpected(m[1], source, corpus))
    .filter((s) => s !== 'none' && s !== primary);
  const accept = [...new Set([primary, ...extra])];
  return accept.length > 1 ? accept : null;
}

// Collapse a routed pick onto the skill it is indistinguishable from.
// ONLY applies to a genuine skill/command name collision - normalizing every command
// would erase the exact signal guardrail 6 asks about.
export function normalizeRouted(routedId, collisionSet) {
  if (typeof routedId !== 'string' || !routedId.startsWith(COMMAND_PREFIX)) {
    return { id: routedId, normalized: false };
  }
  const slug = routedId.slice(COMMAND_PREFIX.length);
  const collides = collisionSet instanceof Set ? collisionSet.has(slug) : Array.isArray(collisionSet) && collisionSet.includes(slug);
  return collides ? { id: slug, normalized: true } : { id: routedId, normalized: false };
}

// Apply the collision normalization to what the SCORER sees, not only to the command tally.
// Until 2026-12-06 the tally normalized `command:<colliding slug>` to the skill while scoreTrigger
// received the raw route, so a pick of `command:research-framework` on a research-framework anti
// case counted as no fire: the two are one capability, so that pick is a false fire. Routes
// (top1 and top3) and the key's own slugs (expected, accept, noneAccept) are mapped the same way,
// so a key that spells the colliding command still matches the normalized pick.
// Returns { cases, routedRaw, normalized }; the inputs are not mutated, and every other field on
// routedRaw (agentType, modelTier) is kept, because the finalizer reads them for provenance.
export function normalizeForScoring(cases, routedRaw, collisionSet) {
  const norm = (s) => normalizeRouted(s, collisionSet).id;
  const normList = (xs) => (Array.isArray(xs) ? [...new Set(xs.map(norm))] : xs);
  let normalized = 0;
  const mapRoute = (r) => {
    if (!r || typeof r !== 'object') return r;
    const out = { ...r };
    if ('top1' in r) {
      const n = normalizeRouted(r.top1, collisionSet);
      if (n.normalized) normalized++;
      out.top1 = n.id;
    }
    if (Array.isArray(r.top3)) out.top3 = r.top3.map(norm);
    return out;
  };
  const routes = Array.isArray(routedRaw) ? routedRaw : (routedRaw && routedRaw.routes) || [];
  const mapped = routes.map(mapRoute);
  const outRouted = Array.isArray(routedRaw) ? mapped : { ...routedRaw, routes: mapped };
  const outCases = (cases || []).map((c) => {
    const o = { ...c };
    if (typeof c.expected === 'string') o.expected = norm(c.expected);
    if ('accept' in c) o.accept = normList(c.accept);
    if ('noneAccept' in c) o.noneAccept = normList(c.noneAccept);
    return o;
  });
  return { cases: outCases, routedRaw: outRouted, normalized };
}

// What the key says about one command pick, so the scorecard can describe it truthfully.
// Before 2026-12-06 every example printed "wanted `<expected>`", which on a classified `none` case
// read "wanted `none`" even when the key's accepted list contained the very command picked, and the
// preamble pointed such a pick at the other-tool list, which leaves classified cases out.
//   key:  'trigger' | 'named' | 'no-tool' | 'category' | 'either' | 'unclassified'
//   ok:   true when the scorer counts the pick as right, false when wrong, null when no figure
//         counts it (an unclassified `none` case, which is listed under the other-tool picks)
//   want: the accepted answer as the scorer reads it
function pickVerdict(c, got) {
  if (c.type === 'trigger') return { key: 'trigger', ok: got === c.expected, want: c.expected };
  if (c.expected !== 'none') {
    const accept = Array.isArray(c.accept) && c.accept.length ? c.accept : [c.expected];
    return { key: 'named', ok: accept.includes(got), want: accept.join(' or ') };
  }
  const accepted = Array.isArray(c.noneAccept) ? c.noneAccept : [];
  if (c.noneMeaning === 'no-tool') return { key: 'no-tool', ok: false, want: 'none' };
  if ((c.noneMeaning === 'category' || c.noneMeaning === 'either') && accepted.length) {
    const want = c.noneMeaning === 'either' ? `none or ${accepted.join(' or ')}` : accepted.join(' or ');
    return { key: c.noneMeaning, ok: accepted.includes(got), want };
  }
  return { key: 'unclassified', ok: null, want: 'none' };
}

// The guardrail-6 number: how often an always-loaded COMMAND took the top pick on a case
// that a skill authored. Gate cases are excluded because they are excluded from scoring
// entirely - counting their picks would report a number over a denominator the scorecard
// never shows.
export function tallyCommandPicks(cases, routes, collisionSet) {
  const byId = new Map((routes || []).map((r) => [r.id, r]));
  const out = { onTrigger: 0, onAnti: 0, total: 0, normalized: 0, examples: [] };
  for (const c of cases || []) {
    if (c.type === 'gate') continue;
    const r = byId.get(c.id);
    if (!r) continue;
    const { id, normalized } = normalizeRouted(r.top1, collisionSet);
    if (normalized) out.normalized++;
    if (typeof id !== 'string' || !id.startsWith(COMMAND_PREFIX)) continue;
    if (c.type === 'trigger') out.onTrigger++; else out.onAnti++;
    out.total++;
    out.examples.push({ id: c.id, type: c.type, want: c.expected, got: id, ...pickVerdict(c, id) });
  }
  return out;
}

export { COMMAND_PREFIX };
