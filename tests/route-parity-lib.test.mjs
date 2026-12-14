// tests/route-parity-lib.test.mjs
// #104 / audit finding D-03. This guard protects every published URL from silently disappearing
// and had no test of its own. The asymmetry it encodes (removed FAILS, added is fine) is easy to
// get backwards, and backwards means either a wall of false alarms on every new page, or - far
// worse - a removed URL sailing through. Negative-first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  toRoutes, parseBaseline, compareRoutes, isEmptyBuild, libraryRoute, hasLibraryPage, missingLibraryRoutes,
} from '../scripts/lib/route-parity-lib.mjs';

test('THE FAILURE CASE: a baseline route missing from the build is reported removed', () => {
  const r = compareRoutes(['/a/index.html', '/b/index.html'], ['/a/index.html']);
  assert.deepEqual(r.removed, ['/b/index.html'], 'this would 404 for an existing link or bookmark');
});

test('a new route is ALLOWED and is not a failure', () => {
  const r = compareRoutes(['/a/index.html'], ['/a/index.html', '/new/index.html']);
  assert.deepEqual(r.removed, [], 'new pages are expected; failing here would train reflexive baseline updates');
  assert.deepEqual(r.added, ['/new/index.html']);
});

test('a RENAME is caught, because it is one removed plus one added', () => {
  const r = compareRoutes(['/old-name/index.html'], ['/new-name/index.html']);
  assert.deepEqual(r.removed, ['/old-name/index.html']);
  assert.deepEqual(r.added, ['/new-name/index.html']);
});

test('an identical set is clean', () => {
  const routes = ['/a/index.html', '/b/index.html'];
  assert.deepEqual(compareRoutes(routes, routes), { removed: [], added: [] });
});

test('order does not matter (it is a set comparison)', () => {
  const r = compareRoutes(['/a/index.html', '/b/index.html'], ['/b/index.html', '/a/index.html']);
  assert.deepEqual(r, { removed: [], added: [] });
});

test('several removals are all reported, not just the first', () => {
  const r = compareRoutes(['/a.html', '/b.html', '/c.html'], ['/b.html']);
  assert.deepEqual(r.removed, ['/a.html', '/c.html']);
});

// --- the empty-build distinction ---------------------------------------------------------------

test('an empty build is detectable, so the message can say "build broke" not "you deleted the site"', () => {
  assert.equal(isEmptyBuild([]), true);
  assert.equal(isEmptyBuild(['/a.html']), false);
  assert.equal(isEmptyBuild(undefined), true);
});

// --- path normalisation -------------------------------------------------------------------------

test('only .html files become routes', () => {
  assert.deepEqual(toRoutes(['a/index.html', 'a/styles.css', 'b/script.js']), ['/a/index.html']);
});

test('Windows separators normalise, so a baseline compares equal across operating systems', () => {
  assert.deepEqual(toRoutes(['frameworks\\think-premortem\\index.html']), ['/frameworks/think-premortem/index.html']);
});

test('routes are sorted, so the manifest is stable across filesystem orderings', () => {
  assert.deepEqual(toRoutes(['c.html', 'a.html', 'b.html']), ['/a.html', '/b.html', '/c.html']);
});

test('routes carry no Pages base, which is what makes the guard base-agnostic', () => {
  assert.deepEqual(toRoutes(['index.html']), ['/index.html']);
});

test('an empty path list yields no routes rather than throwing', () => {
  assert.deepEqual(toRoutes([]), []);
  assert.deepEqual(toRoutes(undefined), []);
});

// --- baseline parsing ----------------------------------------------------------------------------

test('the baseline parser tolerates blank lines, whitespace and CRLF', () => {
  assert.deepEqual(parseBaseline('/a.html\r\n\r\n  /b.html  \n\n'), ['/a.html', '/b.html']);
});

test('an empty baseline file parses to an empty list', () => {
  assert.deepEqual(parseBaseline(''), []);
  assert.deepEqual(parseBaseline(undefined), []);
});

// --- library pages must be IN the baseline -----------------------------------------------------
// The parity check lets a new route through. The discovery files link a registry row only through
// the baseline, so a dossier page added without its line shipped with url: null. Twelve pages sat
// in that state, with the gate green, until 2026-12-14. Negative-first.

const onDisk = (...paths) => (p) => paths.includes(p);
const row = (slug, dossierPath) => ({ slug, dossierPath });

test('THE FAILURE CASE: a built library page the baseline does not list is reported', () => {
  const rows = [row('tetralemma', 'frameworks/tetralemma/dossier.md'), row('listed', 'frameworks/listed/dossier.md')];
  const baseline = ['/library/index.html', '/library/listed/index.html'];
  const exists = onDisk('frameworks/tetralemma/dossier.md', 'frameworks/listed/dossier.md');
  assert.deepEqual(missingLibraryRoutes(rows, baseline, exists), ['/library/tetralemma/index.html']);
});

test('a row with no page is not reported: no dossier path, the pending placeholder, or a path not on disk', () => {
  const rows = [row('shipped-skill', undefined), row('waiting', 'pending'), row('ghost', 'frameworks/ghost/dossier.md')];
  assert.deepEqual(missingLibraryRoutes(rows, [], onDisk('pending')), [], 'none of these three gets a page, so none needs a line');
});

test('the page test is the one gen-site applies: path set, not pending, file on disk', () => {
  const exists = onDisk('frameworks/a/dossier.md', 'pending');
  assert.equal(hasLibraryPage(row('a', 'frameworks/a/dossier.md'), exists), true);
  assert.equal(hasLibraryPage(row('a', 'pending'), exists), false, 'pending is a placeholder even if a file of that name exists');
  assert.equal(hasLibraryPage(row('a', 'frameworks/b/dossier.md'), exists), false);
  assert.equal(hasLibraryPage(row('a', undefined), exists), false);
  assert.equal(hasLibraryPage(row('a', ''), exists), false);
});

test('the check is one-directional: a baseline route with no registry row passes', () => {
  const rows = [row('complexity-domain-sort', undefined)];
  assert.deepEqual(missingLibraryRoutes(rows, ['/library/cynefin/index.html'], onDisk()), [], 'a redirect page is not a gap');
});

test('a fully listed registry is clean, and the route is spelled as the baseline spells it', () => {
  const rows = [row('a', 'frameworks/a/dossier.md')];
  assert.equal(libraryRoute('a'), '/library/a/index.html');
  assert.deepEqual(missingLibraryRoutes(rows, [libraryRoute('a')], onDisk('frameworks/a/dossier.md')), []);
  assert.deepEqual(missingLibraryRoutes(undefined, undefined, onDisk()), []);
});
