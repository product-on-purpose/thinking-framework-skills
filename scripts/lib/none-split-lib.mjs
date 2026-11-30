// =============================================================================
// none-split-lib.mjs - the pure rules behind the `none` split answer-key file.
//
// what-it-is:   the validator and the applier for scripts/eval/none-split.json, a maintainer-
//               owned file that says what `expected: "none"` means for a given anti case.
// what-it-does: validateNoneSplit checks the file's shape and throws on a malformed entry.
//               applyNoneSplit finds each entry's anti case by skill plus exact prompt and
//               returns annotated copies (`noneMeaning`, and `noneAccept` for a category).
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

export const MEANINGS = ['no-tool', 'category'];

const SLUG_RE = /^(command:)?[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Throws an Error naming the first problem found; returns the entries array when valid. */
export function validateNoneSplit(doc) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw new Error('none-split: the file must be a JSON object');
  if (typeof doc.about !== 'string' || !doc.about.trim()) throw new Error('none-split: "about" must be a non-empty string');
  if (!Array.isArray(doc.entries)) throw new Error('none-split: "entries" must be an array');
  const seen = new Set();
  doc.entries.forEach((e, i) => {
    const where = `none-split: entries[${i}]`;
    if (!e || typeof e !== 'object' || Array.isArray(e)) throw new Error(`${where} must be an object`);
    if (typeof e.skill !== 'string' || !SLUG_RE.test(e.skill) || e.skill.startsWith('command:') || e.skill.startsWith('think-')) {
      throw new Error(`${where}.skill must be a bare slug (no think- prefix)`);
    }
    if (typeof e.prompt !== 'string' || !e.prompt.trim()) throw new Error(`${where}.prompt must be a non-empty string`);
    if (!MEANINGS.includes(e.meaning)) throw new Error(`${where}.meaning must be one of ${MEANINGS.join(', ')} (got ${JSON.stringify(e.meaning)})`);
    if (e.meaning === 'category') {
      if (!Array.isArray(e.accept) || e.accept.length === 0) throw new Error(`${where}.accept is required and non-empty for meaning "category"`);
      for (const a of e.accept) {
        if (typeof a !== 'string' || !SLUG_RE.test(a) || a.startsWith('think-')) throw new Error(`${where}.accept has a bad slug ${JSON.stringify(a)} (use a bare slug or "command:<slug>")`);
      }
    } else if ('accept' in e) {
      throw new Error(`${where}.accept is forbidden for meaning "no-tool"`);
    }
    if (typeof e.decided !== 'string' || !DATE_RE.test(e.decided) || Number.isNaN(Date.parse(e.decided))) {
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
 * Returns { cases, applied, unmatched, dropped, outOfScope }:
 *   applied    entries that annotated a case
 *   unmatched  entries whose skill is in scope but that match no case, or whose case names a slug
 *   dropped    { entry, slugs, reason } where an accept slug is not in this corpus, or a category
 *              ends with no accept slug here (the case is then left un-annotated)
 *   outOfScope count of entries whose skill is not among the cases' sources
 */
export function applyNoneSplit(cases, doc, corpus) {
  const entries = validateNoneSplit(doc);
  const inCorpus = (s) => (corpus instanceof Set ? corpus.has(s) : Array.isArray(corpus) && corpus.includes(s));
  const out = (cases || []).map((c) => ({ ...c }));
  const sources = new Set(out.map((c) => c.source));
  const applied = [], unmatched = [], dropped = [];
  let outOfScope = 0;
  for (const e of entries) {
    if (!sources.has(e.skill)) { outOfScope++; continue; }
    const c = out.find((x) => x.type === 'anti' && x.source === e.skill && x.prompt === e.prompt);
    if (!c) { unmatched.push({ entry: e, reason: 'no anti case with this skill and exact prompt' }); continue; }
    if (c.expected !== 'none') { unmatched.push({ entry: e, reason: `the bullet names \`${c.expected}\`, so the split must not override it` }); continue; }
    if (e.meaning === 'no-tool') { c.noneMeaning = 'no-tool'; applied.push(e); continue; }
    const kept = e.accept.filter(inCorpus);
    const lost = e.accept.filter((s) => !inCorpus(s));
    if (lost.length) dropped.push({ entry: e, slugs: lost, reason: kept.length ? 'accept slug not in this corpus' : 'no accept slug exists in this corpus; case left un-annotated' });
    if (!kept.length) continue;
    c.noneMeaning = 'category';
    c.noneAccept = kept;
    applied.push(e);
  }
  return { cases: out, applied, unmatched, dropped, outOfScope };
}
