// =============================================================================
// route-parity-lib.mjs - the published-route parity rules, as a pure lib.
//
// what-it-is:   the comparison between a committed route baseline and a freshly built one.
// what-it-does: normalises dist-relative html paths into routes and reports what was removed
//               (a failure: an existing link or bookmark now 404s) and what was added (allowed).
// why:          the asymmetry is the whole design and it is easy to get backwards. REMOVED routes
//               fail; ADDED routes do not, because new pages are expected and forcing a baseline
//               update on every new page would train people to regenerate it reflexively, which
//               is exactly how a removal slips through. Extracting it means that asymmetry has a
//               test instead of living only in a script nobody runs against a dirty tree.
//               A second, narrower rule lives here too: every Framework Library page that is
//               built must be IN the baseline, because the discovery files link a registry row
//               only through it (see missingLibraryRoutes).
// used-by:      scripts/check-route-parity.mjs; scripts/gen-catalog.mjs; scripts/gen-site.mjs;
//               tests/route-parity-lib.test.mjs
// =============================================================================

/**
 * Turn dist-relative file paths into route strings.
 *
 * Routes are dist-relative and do NOT carry the Pages base, which is what makes this guard
 * base-agnostic: only the committed manifest is per-repo. Windows separators are normalised so a
 * baseline generated on one OS compares equal to a build on another.
 */
export function toRoutes(relPaths) {
  return (relPaths || [])
    .filter((p) => String(p).endsWith('.html'))
    .map((p) => '/' + String(p).replace(/\\/g, '/').replace(/^\/+/, ''))
    .sort();
}

/** Parse a committed manifest file's contents into a route list. */
export function parseBaseline(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Compare a baseline against a current build.
 *
 * @returns {{removed: string[], added: string[]}} removed is the failure set.
 */
export function compareRoutes(baseline, current) {
  const currentSet = new Set(current || []);
  const baselineSet = new Set(baseline || []);
  return {
    removed: (baseline || []).filter((r) => !currentSet.has(r)),
    added: (current || []).filter((r) => !baselineSet.has(r)),
  };
}

/**
 * A built site is never empty. An existing-but-empty dist means the build crashed and emptied
 * outDir, which would otherwise report every baseline route as removed and read as "you deleted
 * the entire site" rather than "the build broke". Distinguished so the message can say which.
 */
export function isEmptyBuild(current) {
  return (current || []).length === 0;
}

/** The route of a registry row's Framework Library page, as the baseline spells it. */
export function libraryRoute(slug) {
  return `/library/${slug}/index.html`;
}

/**
 * Does this registry row get a Framework Library page?
 *
 * This is the one test gen-site.mjs applies before it emits library/<slug>/: a dossier path that is
 * set, is not the placeholder 'pending', and names a file that exists. gen-site.mjs and the guard
 * below both call it, so the page rule and the link rule cannot drift apart. `exists` is injected
 * (repo-relative path in, boolean out) to keep this lib free of filesystem access.
 */
export function hasLibraryPage(entry, exists) {
  const p = entry && entry.dossierPath;
  return Boolean(p) && p !== 'pending' && Boolean(exists(p));
}

/**
 * Library pages that are built but that the baseline does not list.
 *
 * The parity check above lets a new route through on purpose. The discovery files are stricter:
 * gen-catalog.mjs links a registry row only when the baseline lists its page. A dossier page that
 * is added without its baseline line is therefore published with `url: null` in evaluated.json and
 * no link in llms-full.txt, and nothing else notices. Twelve pages sat in that state until
 * 2026-12-14. This check is one-directional: a baseline route with no registry row (a redirect
 * such as /library/cynefin/) is not its business.
 *
 * @returns {string[]} the missing baseline lines, in registry order.
 */
export function missingLibraryRoutes(frameworks, baseline, exists) {
  const listed = new Set(baseline || []);
  return (frameworks || [])
    .filter((e) => hasLibraryPage(e, exists))
    .map((e) => libraryRoute(e.slug))
    .filter((r) => !listed.has(r));
}
