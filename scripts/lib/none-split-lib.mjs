// =============================================================================
// none-split-lib.mjs - the pure rules behind the `none` split answer-key file.
//
// what-it-is:   the validator and the applier for scripts/eval/none-split.json, a maintainer-
//               owned file that says what `expected: "none"` means for a given anti case.
// what-it-does: validateNoneSplit checks the file's shape and throws on a malformed entry.
//               applyNoneSplit finds each entry's anti case by skill plus exact prompt and
//               returns annotated copies (`noneMeaning`, and `noneAccept` for a category or an
//               either entry; either means declining and picking an accepted tool are both right).
// why:          `none` in the key has two meanings the scorer cannot tell apart: "no tool fits,
//               the router should decline" and "the bullet names a category, so some other tool
//               is right". The split cannot live in the cases.md bullets, because
//               gen-recommendable copies those bullets verbatim into the router corpus. A
//               separate file outside skills/ keeps the change to rescoring only.
// used-by:      scripts/eval/extract-cases.mjs; tests/none-split-lib.test.mjs;
//               tests/none-split-file.test.mjs
//
// Pure: no fs, no process exit. Callers own IO. Entries key on skill + prompt and never on a
// case id, because ids are positional and shift whenever a skill is added.
// =============================================================================

// `either` (decline or category): declining is right AND picking a tool in `accept` is right.
export const MEANINGS = ['no-tool', 'category', 'either'];

const SLUG_RE = /^(command:)?[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const bare = (s) => String(s).replace(/^command:/, '');
// A slug is acceptable when its bare part is a plain slug without the installable `think-` prefix.
const goodSlug = (s) => typeof s === 'string' && SLUG_RE.test(s) && !bare(s).startsWith('think-');
const realDate = (s) => {
  if (typeof s !== 'string' || !DATE_RE.test(s)) return false;
  const d = new Date(s);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};
export const DEFAULT_SPLIT_PATH = 'scripts/eval/none-split.json';

/**
 * Throws an Error naming the first problem found; returns the entries array when valid.
 * `inventory` (optional Set of every real skill slug, from skills/think-*\/eval/cases.md) makes an
 * unknown skill an error, so a mistyped or deleted skill cannot pass as out of scope.
 * `known` (optional Set of every id that exists in at least one routing corpus: the shipped
 * framework slugs plus the roster ids, where commands are spelled `command:<slug>`) makes an accept
 * slug spelled as no corpus spells it an error. Without it, `stress-test-decision` (a command that
 * only exists as `command:stress-test-decision`) validated and was then dropped in both corpora, so
 * a router picking the named command scored a miss (2026-12-04 Codex review; fixed 2026-12-06).
 */
export function validateNoneSplit(doc, inventory, known) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw new Error('none-split: the file must be a JSON object');
  if (typeof doc.about !== 'string' || !doc.about.trim()) throw new Error('none-split: "about" must be a non-empty string');
  if (!Array.isArray(doc.entries)) throw new Error('none-split: "entries" must be an array');
  const seen = new Set();
  doc.entries.forEach((e, i) => {
    const where = `none-split: entries[${i}]`;
    if (!e || typeof e !== 'object' || Array.isArray(e)) throw new Error(`${where} must be an object`);
    if (typeof e.skill !== 'string' || !goodSlug(e.skill) || e.skill.startsWith('command:')) {
      throw new Error(`${where}.skill must be a bare slug (no think- prefix)`);
    }
    if (inventory && !inventory.has(e.skill)) throw new Error(`${where}.skill "${e.skill}" is not a skill with an eval/cases.md (mistyped or deleted?)`);
    if (typeof e.prompt !== 'string' || !e.prompt.trim()) throw new Error(`${where}.prompt must be a non-empty string`);
    if (!MEANINGS.includes(e.meaning)) throw new Error(`${where}.meaning must be one of ${MEANINGS.join(', ')} (got ${JSON.stringify(e.meaning)})`);
    if (e.meaning === 'category' || e.meaning === 'either') {
      if (!Array.isArray(e.accept) || e.accept.length === 0) throw new Error(`${where}.accept is required and non-empty for meaning "${e.meaning}"`);
      for (const a of e.accept) {
        if (!goodSlug(a)) throw new Error(`${where}.accept has a bad slug ${JSON.stringify(a)} (use a bare slug or "command:<slug>", no think- prefix)`);
        if (bare(a) === e.skill) throw new Error(`${where}.accept lists the case's own skill "${a}", which would score a false fire as a hit`);
        if (known && !known.has(a)) {
          const hint = known.has(`command:${a}`) ? ` (it exists only as a command: write "command:${a}")`
            : (a.startsWith('command:') && known.has(bare(a)) ? ` (it exists only as a skill: write "${bare(a)}")` : '');
          throw new Error(`${where}.accept slug "${a}" exists in no routing corpus${hint}`);
        }
      }
    } else if ('accept' in e) {
      throw new Error(`${where}.accept is forbidden for meaning "no-tool"`);
    }
    if (!realDate(e.decided)) {
      throw new Error(`${where}.decided must be a YYYY-MM-DD date`);
    }
    if ('note' in e && typeof e.note !== 'string') throw new Error(`${where}.note must be a string`);
    const key = `${e.skill}\u0000${e.prompt}`;
    if (seen.has(key)) throw new Error(`${where} duplicates an earlier entry for skill "${e.skill}" and the same prompt`);
    seen.add(key);
  });
  return doc.entries;
}

/**
 * Annotate copies of the matching anti cases. `corpus` is a Set of slugs as the extraction names
 * them (bare slugs; roster commands appear as `command:<slug>`).
 *
 * `named` (optional Map of case id -> the raw `think-<slug>` the bullet names) lets the rule see a
 * redirect that resolved to `none` because the slug is not in this corpus (for example a command in
 * the frameworks corpus). A no-tool entry for such a case is an error. A category entry for it must
 * accept the named redirect, as `<slug>` or `command:<slug>`.
 * `inventory` is passed to validateNoneSplit.
 *
 * Returns { cases, applied, unmatched, dropped, outOfScope }:
 *   applied    entries that annotated a case
 *   unmatched  entries (all errors) in scope that match no case, match more than one case, match a
 *              case whose bullet names a slug, or break the named-redirect rule
 *   dropped    { entry, slugs, reason } where an accept slug is not in this corpus, or a category
 *              ends with no accept slug here (the case is then left un-annotated)
 *   outOfScope count of entries whose skill is not among the cases' sources
 */
export function applyNoneSplit(cases, doc, corpus, { named, inventory } = {}) {
  const entries = validateNoneSplit(doc, inventory);
  const inCorpus = (s) => (corpus instanceof Set ? corpus.has(s) : Array.isArray(corpus) && corpus.includes(s));
  const out = (cases || []).map((c) => ({ ...c }));
  const sources = new Set(out.map((c) => c.source));
  const applied = [], unmatched = [], dropped = [];
  let outOfScope = 0;
  for (const e of entries) {
    if (!sources.has(e.skill)) { outOfScope++; continue; }
    const hits = out.filter((x) => x.type === 'anti' && x.source === e.skill && x.prompt === e.prompt);
    if (!hits.length) { unmatched.push({ entry: e, reason: 'no anti case with this skill and exact prompt' }); continue; }
    if (hits.length > 1) { unmatched.push({ entry: e, reason: `the prompt matches ${hits.length} anti cases (${hits.map((h) => h.id).join(', ')}), so the entry cannot say which it classifies` }); continue; }
    const c = hits[0];
    if (c.expected !== 'none') { unmatched.push({ entry: e, reason: `the bullet names \`${c.expected}\`, so the split must not override it` }); continue; }
    const redirect = named && named.get(c.id);
    if (redirect) {
      if (e.meaning === 'no-tool') { unmatched.push({ entry: e, reason: `the bullet names think-${redirect}, a redirect missing from this corpus, so a no-tool entry is wrong; use a category entry that accepts it` }); continue; }
      if (!e.accept.some((a) => bare(a) === redirect)) { unmatched.push({ entry: e, reason: `the bullet names think-${redirect}, so the accept list must include \`${redirect}\` or \`command:${redirect}\`` }); continue; }
    }
    if (e.meaning === 'no-tool') { c.noneMeaning = 'no-tool'; applied.push(e); continue; }
    const kept = e.accept.filter(inCorpus);
    const lost = e.accept.filter((s) => !inCorpus(s));
    if (lost.length) dropped.push({ entry: e, slugs: lost, reason: kept.length ? 'accept slug not in this corpus' : 'no accept slug exists in this corpus; case left un-annotated' });
    if (!kept.length) continue;
    c.noneMeaning = e.meaning;
    c.noneAccept = kept;
    applied.push(e);
  }
  return { cases: out, applied, unmatched, dropped, outOfScope };
}

/**
 * The provenance a finalizer records for a cases file: the split file's sha and path, but only when
 * a case in the key really carries a classification. Null otherwise, so an unsplit run records
 * nothing new. `casesDoc` is the parsed output of extract-cases.mjs.
 */
export function noneSplitProvenance(casesDoc) {
  const ns = casesDoc && casesDoc.summary && casesDoc.summary.noneSplit;
  const cs = (casesDoc && casesDoc.cases) || [];
  if (!ns || !ns.sha || !cs.some((c) => c.noneMeaning)) return null;
  return { noneSplitSha: ns.sha, noneSplitPath: ns.path || DEFAULT_SPLIT_PATH };
}
