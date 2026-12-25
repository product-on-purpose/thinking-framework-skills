// =============================================================================
// warning-count-lib.mjs - keeping the gate's headline warning count honest, as a pure lib.
//
// what-it-is:   the parser for the toolkit evaluator's totals and per-requirement tally, plus the
//               list of every place the gate's numbers are published in prose.
// what-it-does: reads `N error(s), M warning(s).` and the `[warn] <REQ>:` lines out of an evaluator
//               run, compares the breakdown with the committed one, and names each present-tense
//               published claim as a {label, where, pattern} surface that check-counts.mjs can
//               assert with checkCountSurface.
// why:          this number has gone stale FOUR times - at v0.11.0 when the contested lenses
//               shipped, when docs/troubleshooting.md shipped without taxonomy frontmatter,
//               again when the skill-selection eval added four files with no header docblock
//               (129 -> 133, making the published figure wrong the moment it merged), and again
//               when the G9 docblock sweep took it 129 -> 90. A count copied onto N pages goes
//               stale on N-1 of them, and CI already runs the evaluator, so the figure can be
//               ASSERTED instead of re-typed.
//
//               The fourth time also showed that a TOTAL alone is not enough: the breakdown
//               published beside it can go stale while the total still matches. So the
//               per-requirement tally is asserted too, in both directions.
// used-by:      scripts/check-counts.mjs; scripts/check.mjs; tests/warning-count-lib.test.mjs
//
// Two canonical files, each with one job:
//   docs/internal/gate-warning-count.txt   the headline TOTAL, one integer. check.mjs proves a
//                                          live run still matches it.
//   docs/internal/gate-composition.json    the BREAKDOWN per requirement. check.mjs proves the
//                                          live tally matches, and that it sums to the total above.
//
// Both read zero since 2026-12-25. The seven warnings before that came from U5 (description
// quality), which is a house rule, and this plugin does not name U5 in askit.config.json. An empty
// breakdown is therefore a valid state, and compositionProblems below is what keeps "no warnings"
// apart from "the parser found nothing".
//
// Two more figures were published beside the total until 2026-12-25: a subtotal of documentation
// warnings held back by the declared Standard edition, and a count of errors under an older
// edition. Neither page states them any more, so their surfaces are gone from this file.
//
// A deliberate non-goal: the HISTORICAL provenance paragraph in docs/conformance.md (how the count
// moved 0 -> 7 -> 128 -> 129 -> 90 and on) is a dated record. It must keep its original numbers,
// so every pattern below matches only the present-tense claim.
// docs/internal/backlog.md and the earlier reviews in docs/internal/release-process.md are dated
// records as well, and are not surfaces for the same reason.
// The same applies to site/src/content/docs/changelog/full.md, a dated mirror, which is out of
// scope for every surface here.
// =============================================================================

export const COUNT_FILE = 'docs/internal/gate-warning-count.txt';
export const COMPOSITION_FILE = 'docs/internal/gate-composition.json';

// The evaluator ends with a line of exactly `N error(s), M warning(s).`. Anchored to a whole
// line so an individual `[warn]` message that happens to say "warning(s)" cannot match.
export function parseEvaluatorTotals(text) {
  for (const raw of String(text == null ? '' : text).split(/\r?\n/)) {
    const m = raw.trim().match(/^(\d+) error\(s\), (\d+) warning\(s\)\.$/);
    if (m) return { errors: Number(m[1]), warnings: Number(m[2]) };
  }
  return null;
}

// Every place the CURRENT warning count is stated in prose. Each pattern captures the number
// in group 1 and is written tightly enough to miss the historical provenance sentences that
// sit a few lines away in the same files. Patterns are /g because checkCountSurface uses
// matchAll: every occurrence is checked, so a second stale copy cannot hide behind a
// correct first one.
export const WARNING_SURFACES = [
  {
    label: 'README two-dials paragraph',
    where: 'README.md',
    pattern: /the run reports \*\*0 errors and (\d+) warnings\*\*/g,
  },
  {
    label: 'conformance current-run claim',
    where: 'docs/conformance.md',
    pattern: /\*\*The current run: 0 errors, (\d+) warnings\.\*\*/g,
  },
  {
    label: 'conformance reproduce block',
    where: 'docs/conformance.md',
    pattern: /Expected: `0 error\(s\), (\d+) warning\(s\)\.`/g,
  },
];

/**
 * Tally an evaluator run's `[warn] <REQ>: ...` lines by requirement id.
 *
 * Returns {} for text with no warn lines. That is ambiguous on its own - a clean run, or a parser
 * that has fallen behind the format - so the caller must weigh it against the totals line.
 * compositionProblems does that.
 */
export function parseEvaluatorComposition(text) {
  const out = {};
  for (const raw of String(text == null ? '' : text).split(/\r?\n/)) {
    const m = raw.match(/^\s*\[warn\]\s+([A-Z]+\d+):/);
    if (m) out[m[1]] = (out[m[1]] || 0) + 1;
  }
  return out;
}

/**
 * Compare a live per-requirement tally against the committed breakdown, in BOTH directions.
 *
 * Both directions matter and only one is obvious. A new requirement family appearing in the run
 * is the obvious drift. The subtle one is a family DISAPPEARING - which is exactly what the G9
 * sweep did - because a one-way check would call that a pass while the published breakdown went
 * on naming 39 docblock warnings that no longer exist.
 */
export function diffComposition(live, committed) {
  const problems = [];
  const reqs = [...new Set([...Object.keys(live || {}), ...Object.keys(committed || {})])].sort();
  for (const req of reqs) {
    const l = (live || {})[req] || 0;
    const c = (committed || {})[req] || 0;
    if (l === c) continue;
    if (!c) problems.push(`${req}: the run reports ${l} warning(s) but ${COMPOSITION_FILE} does not list ${req} at all`);
    else if (!l) problems.push(`${req}: ${COMPOSITION_FILE} says ${c} but the run reports none - if the debt was paid off, remove ${req} from the breakdown and update the prose`);
    else problems.push(`${req}: the run reports ${l} warning(s) but ${COMPOSITION_FILE} says ${c}`);
  }
  return problems;
}

/**
 * Everything wrong with one run's breakdown: against its own totals line, then against the
 * committed breakdown.
 *
 * The totals line decides what an empty tally means. With 0 warnings an empty tally is the clean
 * run it looks like. With any other total it means the `[warn]` parser no longer matches the
 * evaluator's output, and treating that as "no warnings" would let this assertion pass forever
 * without comparing anything.
 */
export function compositionProblems({ live, warnings, committed }) {
  const sum = Object.values(live || {}).reduce((n, v) => n + v, 0);
  if (sum === 0 && warnings > 0) {
    return [`could not parse any \`[warn] <REQ>:\` line although the totals line says ${warnings} warning(s); the composition was not compared`];
  }
  const problems = diffComposition(live, committed);
  if (sum !== warnings) {
    problems.push(`the per-requirement tally sums to ${sum} but the totals line says ${warnings} warning(s) - the warn-line parser may no longer match the evaluator's format`);
  }
  return problems;
}
