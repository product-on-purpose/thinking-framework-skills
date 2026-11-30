#!/usr/bin/env node
// =============================================================================
// check-registry.mjs - the strong CI around frameworks/registry.mjs (SP3 C3).
//
// what-it-is:   the registry conformance guard - the required `check` gate's CI check over
//               the frameworks catalog.
// what-it-does: runs ten check families in order (schema, drift, referential integrity,
//               completeness, IP lint, eval coupling, tier consistency, recommendable
//               cross-check, lifecycle truth, workflows mirror - each detailed in the comment
//               below), collects every problem found, prints them, and exits 1 if any.
// why:          frameworks/registry.mjs is the catalog's single source of truth; a bad entry
//               (a broken slug, a missing skill dir, a stale evidence tier, a drifted
//               generated view) would otherwise reach the shipped site or advisor silently
//               instead of failing CI.
// used-by:      scripts/check.mjs (required gate, spawns this as a subprocess); npm run
//               check:registry
// =============================================================================
//
// Runs in the required `check` gate (invoked from scripts/check.mjs after the
// toolkit evaluator + the SP1 eval-case validator). Collects ALL problems and
// prints them, exits 1 if any. Checks, in order:
//   1. Schema    - every entry validates against frameworks/registry.schema.json
//                  (required fields, enums, no unknown keys, branded conditionals).
//   2. Drift     - delegates to gen-registry.mjs --check (catalog + why-not byte-match).
//   3. Referential - shipped <-> skills/think-<slug>/ (both ways, advisor exempt);
//                  recipe -> _workflows/think-<slug>.md; foldInto -> a shipped slug;
//                  family in the families list; dossierPath (!= pending) resolves;
//                  source URLs well-formed; every skills/think-*/ dir has references/TEMPLATE.md,
//                  references/EXAMPLE.md and evidence/dossier.md (think-research-framework exempt).
//   4. Completeness - no orphan frameworks/<slug>/dossier.md without an entry.
//   5. IP lint   - branded -> non-empty attribution + trademark (SP9 enforcement).
//   6. Eval coupling - every shipped entry's evalCases file exists, is a well-formed
//                  cases doc (SP1 validateCasesDoc), and names no unknown think-* skills.
//   7. Tier consistency - each shipped entry's governing tier is one of the grades in its
//                  SKILL.md evidence-tier, so the catalog grade cannot silently diverge from
//                  the grade the skill (and the advisor + site) publish. 7b: tier X ships only
//                  as a contested lens. 7c: the SKILL.md ## Evidence PROSE must agree with the
//                  frontmatter, and a declared governing grade must be the one the registry
//                  carries - 7 and 7b never read the prose, which is exactly where
//                  think-red-team-light hid a P-vs-M disagreement for three months.
//   8. Recommendable - the shipped registry slugs match the advisor's recommendable set,
//                  and every contested lens (caveatFirst) carries explicit_request_only.
//   9. Lifecycle truth (SPEC-01) - every skill that ships on disk describes itself as shipped
//                  (identity.status active/deprecated/archived, never draft/experimental), and
//                  a skill with both eval stamps at measured-* carries maturity: measured.
//  10. Workflows mirror (SPEC-09) - library.json components.workflows and _workflows/ describe
//                  the same set, both directions. The toolkit's equivalent (ADR 0047, S3) is capped
//                  at warn until Standard 0.15; this repo pins 0.8, so this local copy gates today.
//  11. Manifest roster (SPEC-06, roadmap C1-4) - manifest.generated.json still names every on-disk
//                  skill and command with its current path, description and maps-to, and carries
//                  library.json's name / version / tier / standard. Field equality, no toolkit
//                  needed; CI's regenerate-and-diff step is the byte-exact half.
//  12. Confirm-note ratchet (2026-10-17) - the count of unresolved "confirm ... before a public
//                  claim" notes across skill and library dossiers equals the committed baseline
//                  in docs/internal/confirm-note-count.txt (a rise fails; so does an unrecorded
//                  fall), and any `| **Reviewed** | YYYY-MM-DD |` row holds a real, past date.
//                  Rules live in scripts/lib/confirm-notes-lib.mjs.
//
// Zero-dependency; reuses scripts/lib/cases-lib.mjs (the SP1 source) for eval coupling and
// scripts/lib/lifecycle-lib.mjs (unit-tested separately) for section 9.
// =============================================================================

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import registry from '../frameworks/registry.mjs';
import { validateCasesDoc, findUnknownThinkNames } from './lib/cases-lib.mjs';
import { validateEntry } from './lib/registry-entry-lib.mjs';
import { checkLifecycle } from './lib/lifecycle-lib.mjs';
import { checkTierConsistency } from './lib/tier-lib.mjs';
import { checkWorkflowMirror, checkWorkflowEntryShape, isWorkflowFile, workflowName } from './lib/workflow-mirror-lib.mjs';
import { checkManifestRoster, plainScalar } from './lib/manifest-roster-lib.mjs';
import { frontmatterBlock } from './lib/recipe-command-lib.mjs';
import { checkSkillFiles } from './lib/skill-files-lib.mjs';
import { findConfirmNotes, checkReviewedRow, compareToBaseline } from './lib/confirm-notes-lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..'); // cwd-independent; the script and registry share a checkout
const ADVISOR_DIR = 'think-framework-advisor'; // the meta-router skill: a skill dir but not a framework entry
// Meta-skills are skill dirs that are NOT framework methods, so they carry no registry entry and
// are exempt from the "every think-* skill dir has a shipped entry" referential check. The advisor
// (the router) and think-research-framework (the SP5 research engine) are both meta-skills.
const META_SKILLS = new Set([ADVISOR_DIR, 'think-research-framework', 'think-top3', 'think-random-frameworks']);

const problems = [];
const fail = (msg) => problems.push(msg);

const schema = JSON.parse(readFileSync(resolve(ROOT, 'frameworks', 'registry.schema.json'), 'utf8'));
const fw = registry.frameworks ?? [];

// --- 1. Schema validation ---------------------------------------------------
// Per-entry schema conformance is delegated to the shared, zero-dep
// scripts/lib/registry-entry-lib.mjs (the same logic the SP5 proposed-entry validator uses,
// so there is exactly one copy of the rules). Cross-entry slug uniqueness stays here.

if (registry.version !== schema.properties.version.const) {
  fail(`schema: top-level version must be ${schema.properties.version.const} (got ${registry.version}).`);
}
if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(registry.seededDate ?? '')) {
  fail(`schema: top-level seededDate must be an ISO date (got ${JSON.stringify(registry.seededDate)}).`);
}
// families: array shape, item shape ({slug kebab, name}), and slug uniqueness
const familyList = registry.families ?? [];
if (!Array.isArray(familyList) || familyList.length < (schema.properties.families.minItems ?? 0)) {
  fail(`schema: families must be an array of at least ${schema.properties.families.minItems} entries.`);
}
const familySlugs = new Set();
for (const f of familyList) {
  if (typeof f !== 'object' || f === null) { fail('schema: a families entry is not an object.'); continue; }
  for (const k of Object.keys(f)) if (k !== 'slug' && k !== 'name') fail(`schema: families entry has unknown field "${k}".`);
  if (typeof f.slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug)) fail(`schema: families entry slug ${JSON.stringify(f.slug)} is missing or not kebab-case.`);
  if (typeof f.name !== 'string' || !f.name) fail(`schema: families entry ${JSON.stringify(f.slug)} is missing a name.`);
  if (typeof f.slug === 'string') {
    if (familySlugs.has(f.slug)) fail(`schema: duplicate family slug "${f.slug}".`);
    familySlugs.add(f.slug);
  }
}

if (!Array.isArray(fw) || fw.length < 1) fail('schema: frameworks must be a non-empty array.');

const seenSlugs = new Set();
for (const e of fw) {
  for (const p of validateEntry(e, schema)) fail(p);
  // cross-entry: slug uniqueness (not in the single-entry lib)
  if (e.slug) {
    if (seenSlugs.has(e.slug)) fail(`schema: duplicate slug "${e.slug}".`);
    seenSlugs.add(e.slug);
  }
}

// --- 2. Drift guard ---------------------------------------------------------
const drift = spawnSync('node', [resolve(ROOT, 'scripts', 'gen-registry.mjs'), '--check'], { encoding: 'utf8' });
if (drift.status !== 0) {
  fail('drift: generated views are stale - run `node scripts/gen-registry.mjs`.' + (drift.stderr ? `\n  ${drift.stderr.trim()}` : ''));
}

// --- 3. Referential integrity ----------------------------------------------
const shipped = new Set(fw.filter((e) => e.status === 'shipped').map((e) => e.slug));

for (const e of fw) {
  if (e.family && !familySlugs.has(e.family)) fail(`ref: ${e.slug} family "${e.family}" is not in the families list.`);
  if (e.status === 'shipped' && !existsSync(resolve(ROOT, 'skills', `think-${e.slug}`))) {
    fail(`ref: shipped ${e.slug} has no skills/think-${e.slug}/ directory.`);
  }
  // recipe -> workflow doc (forward only: not every _workflows/*.md is a catalog
  // framework row, so there is deliberately no reverse "orphan workflow" check).
  if (e.status === 'recipe' && !existsSync(resolve(ROOT, '_workflows', `think-${e.slug}.md`))) {
    fail(`ref: recipe ${e.slug} has no _workflows/think-${e.slug}.md.`);
  }
  if (e.status === 'shipped' && e.evalCases && e.evalCases !== `skills/think-${e.slug}/eval/cases.md`) {
    fail(`ref: shipped ${e.slug} evalCases "${e.evalCases}" does not match skills/think-${e.slug}/eval/cases.md.`);
  }
  if (e.foldInto && !shipped.has(e.foldInto)) {
    fail(`ref: ${e.slug} foldInto "${e.foldInto}" does not resolve to a shipped entry.`);
  }
  if (e.dossierPath && e.dossierPath !== 'pending' && !existsSync(resolve(ROOT, e.dossierPath))) {
    fail(`ref: ${e.slug} dossierPath "${e.dossierPath}" does not resolve to a file.`);
  }
  for (const s of e.sources ?? []) {
    if (typeof s !== 'object' || s === null) { fail(`ref: ${e.slug} has a non-object source.`); continue; }
    for (const k of Object.keys(s)) if (!['title', 'url', 'kind'].includes(k)) fail(`ref: ${e.slug} source has unknown field "${k}".`);
    if (typeof s.title !== 'string' || !s.title) fail(`ref: ${e.slug} source is missing a title.`);
    if (!/^https?:\/\/\S+$/.test(s.url || '')) fail(`ref: ${e.slug} has a malformed source url ${JSON.stringify(s.url)}.`);
  }
}

// no skill dir without a shipped entry (advisor exempt)
for (const dir of readdirSync(resolve(ROOT, 'skills'))) {
  if (!dir.startsWith('think-') || META_SKILLS.has(dir)) continue;
  const slug = dir.replace(/^think-/, '');
  if (!shipped.has(slug)) fail(`ref: skills/${dir}/ has no matching shipped registry entry (slug "${slug}").`);
}

// every skill dir (framework and meta-skill alike) carries the three anatomy files;
// think-research-framework, the dispatcher, is the single exemption (see skill-files-lib.mjs)
for (const p of checkSkillFiles(readdirSync(resolve(ROOT, 'skills')), (rel) => existsSync(resolve(ROOT, rel)))) fail(p);

// --- 4. Completeness: no orphan dossier without an entry --------------------
const frameworksDir = resolve(ROOT, 'frameworks');
for (const name of readdirSync(frameworksDir, { withFileTypes: true })) {
  if (!name.isDirectory()) continue;
  // Underscore-prefixed dirs are staging/scaffold, not catalog entries: frameworks/_proposed/<slug>/
  // (where the research engine drafts a dossier before its entry is admitted) and a future
  // frameworks/_template/. They are intentionally exempt from the orphan-dossier check.
  if (name.name.startsWith('_')) continue;
  if (existsSync(resolve(frameworksDir, name.name, 'dossier.md')) && !seenSlugs.has(name.name)) {
    fail(`completeness: frameworks/${name.name}/dossier.md exists with no registry entry.`);
  }
}

// --- 6. Eval coupling (SP1) -------------------------------------------------
// Build the name-safety universe exactly as eval-cases.mjs does: every skill dir
// name + every _workflows recipe name.
const known = new Set();
for (const d of readdirSync(resolve(ROOT, 'skills'))) {
  if (existsSync(resolve(ROOT, 'skills', d, 'SKILL.md'))) known.add(d);
}
for (const f of readdirSync(resolve(ROOT, '_workflows'))) {
  if (!f.endsWith('.md')) continue;
  known.add(f.replace(/\.md$/, '')); // filename
  const m = readFileSync(resolve(ROOT, '_workflows', f), 'utf8').match(/^name:\s*(.+)$/m);
  if (m) known.add(m[1].trim().replace(/^["']|["']$/g, '')); // frontmatter name (parity with eval-cases.mjs)
}
for (const e of fw) {
  if (e.status !== 'shipped') continue;
  const casesPath = resolve(ROOT, e.evalCases ?? '');
  if (!e.evalCases || !existsSync(casesPath)) {
    fail(`eval: shipped ${e.slug} evalCases "${e.evalCases}" does not exist.`);
    continue;
  }
  const text = readFileSync(casesPath, 'utf8');
  for (const p of validateCasesDoc(text)) fail(`eval: ${e.evalCases}: ${p}`);
  const unknown = findUnknownThinkNames(text, known);
  if (unknown.length) fail(`eval: ${e.evalCases} names unknown think-* skills: ${unknown.join(', ')}.`);
}

// --- 7. Tier consistency (shipped) -----------------------------------------
// The registry records a single GOVERNING evidence tier; a shipped skill's SKILL.md
// frontmatter may carry a compound grade (e.g. "M/P"). The registry tier must be one of
// those grades. This closes the source-of-truth loop on the evidence grade itself (not
// just the shipped slug set): the catalog grade cannot drift from the grade the skill,
// the advisor's recommendable feed, and the site framework pages publish.
for (const e of fw) {
  if (e.status !== 'shipped') continue;
  const skillMd = resolve(ROOT, 'skills', `think-${e.slug}`, 'SKILL.md');
  if (!existsSync(skillMd)) continue; // missing dir already flagged by the referential check
  const m = readFileSync(skillMd, 'utf8').match(/^\s*evidence-tier:\s*["']?([^"'\n]+)["']?\s*$/m);
  if (!m) { fail(`tier: shipped ${e.slug} SKILL.md has no evidence-tier frontmatter.`); continue; }
  const grade = m[1].trim();
  const tokens = grade.split('/').map((s) => s.trim());
  if (!tokens.includes(e.tier)) {
    fail(`tier: ${e.slug} registry tier "${e.tier}" is not a grade in SKILL.md evidence-tier "${grade}".`);
  }
}

// --- 7b. Tier X ships only as a contested lens -----------------------------
// Tier X is poor/contradictory evidence and normally never ships. The ONE exception is a contested
// lens (caveatFirst), which ships caveat-first + explicit-request-only with the deficiency leading.
// A shipped X-tier entry WITHOUT the marker would escape the caveat-first contract entirely, so
// require it: an X-tier skill either ships as a contested lens or does not ship.
for (const e of fw) {
  if (e.status === 'shipped' && e.tier === 'X' && e.caveatFirst !== true) {
    fail(`tier: shipped ${e.slug} is tier X but not a contested lens - tier X may ship only as a caveatFirst contested lens (set caveatFirst + posture + recommendationPolicy), or it must not ship.`);
  }
}

// --- 7c. Tier PROSE truth ---------------------------------------------------
// 7 and 7b compare the registry against the frontmatter. Neither reads the ## Evidence section -
// and that is exactly where the defect hid: `think-red-team-light` published tier P in its
// user-facing prose while its metadata said M, for three months, and the site rendered the
// metadata. The evidence tier is the single claim this library stakes its identity on, and it was
// the last published figure with no assertion behind it.
//
// Rules live in scripts/lib/tier-lib.mjs and were MEASURED across all 63 shipped skills before
// being encoded, not assumed - the first draft of this rule was wrong, and the measurement is what
// caught it. That file also records the one invariant deliberately NOT asserted (that a split
// read's registry grade must be the conservative half), because five shipped skills violate it
// today and a guard that reds its own tree teaches people to ignore guards.
for (const e of fw) {
  if (e.status !== 'shipped') continue;
  const skillMd = resolve(ROOT, 'skills', `think-${e.slug}`, 'SKILL.md');
  if (!existsSync(skillMd)) continue; // missing dir already flagged by the referential check
  for (const p of checkTierConsistency(e.slug, readFileSync(skillMd, 'utf8'), e.tier)) fail(p);
}

// --- 8. Recommendable cross-check (policy-aware, DS-02) ---------------------
// The advisor's recommendable set must be exactly the registry's shipped frameworks: a
// contested lens stays IN the corpus (so the advisor can surface it when the user names it),
// but it must carry recommendation_policy "explicit_request_only" so the advisor never makes
// it a default candidate. Shipping == being in the corpus; the policy controls routing, not
// membership.
try {
  const reco = JSON.parse(readFileSync(resolve(ROOT, 'skills', ADVISOR_DIR, 'references', 'recommendable.json'), 'utf8'));
  const recoByName = new Map((reco.skills ?? []).map((s) => [String(s.name).replace(/^think-/, ''), s]));
  const recoSlugs = new Set(recoByName.keys());
  for (const slug of shipped) if (!recoSlugs.has(slug)) fail(`recommendable: shipped ${slug} is missing from recommendable.json.`);
  for (const slug of recoSlugs) if (!shipped.has(slug)) fail(`recommendable: recommendable.json lists think-${slug}, which is not a shipped registry entry.`);
  // Policy-aware: every shipped contested lens must carry its explicit_request_only policy in
  // the corpus, so a weak lens cannot silently become a default advisor recommendation.
  for (const e of fw) {
    if (e.status !== 'shipped' || e.caveatFirst !== true) continue;
    const r = recoByName.get(e.slug);
    if (r && r.recommendation_policy !== 'explicit_request_only') {
      fail(`recommendable: contested lens ${e.slug} must be recommendation_policy "explicit_request_only" in recommendable.json (got ${JSON.stringify(r.recommendation_policy)}).`);
    }
  }
} catch (err) {
  fail(`recommendable: could not cross-check recommendable.json (${err.message}).`);
}

// --- 9. Lifecycle metadata truth (SPEC-01) ---------------------------------
// Scope is every skill DIRECTORY, not every registry entry, deliberately: the four meta-skills
// carry no registry entry but they ship just as hard, and before this check they were the
// easiest place for a stale lifecycle field to hide. The rules themselves live in
// scripts/lib/lifecycle-lib.mjs so they can be unit-tested without a real tree.
for (const dir of readdirSync(resolve(ROOT, 'skills'))) {
  if (!dir.startsWith('think-')) continue;
  const sidecarPath = resolve(ROOT, 'skills', dir, 'skill.meta.yml');
  if (!existsSync(sidecarPath)) {
    fail(`lifecycle: skills/${dir}/ has no skill.meta.yml.`);
    continue;
  }
  for (const p of checkLifecycle(dir, readFileSync(sidecarPath, 'utf8'))) fail(p);
}


// --- 10. Workflows mirror (SPEC-09 phase 1a) --------------------------------
// library.json's declared workflows and _workflows/ must describe the same set, both directions.
// The toolkit enforces this too (ADR 0047, S3), but caps the finding at "warn" until a consumer
// pins Standard 0.15 - and this repo pins 0.8, so the toolkit's version will not gate here for as
// long as that holds. This gates today. Rules live in scripts/lib/workflow-mirror-lib.mjs.
{
  const lib = JSON.parse(readFileSync(resolve(ROOT, 'library.json'), 'utf8'));
  const declaredEntries = lib?.components?.workflows ?? [];
  for (const p of checkWorkflowEntryShape(declaredEntries)) fail(p);
  const declared = declaredEntries.filter((e) => e && typeof e.name === 'string').map((e) => e.name);
  const onDisk = readdirSync(resolve(ROOT, '_workflows'))
    .filter((f) => isWorkflowFile(f))
    .map((f) => workflowName(f));
  for (const p of checkWorkflowMirror(declared, onDisk)) fail(p);
}

// --- 11. Manifest roster (SPEC-06, roadmap C1-4) -----------------------------
// The roster is built the way the toolkit's gen-manifest builds it: every skills/<dir>/ holding a
// SKILL.md (named by the directory), and every commands/*.md except README.md and `_`-prefixed
// control files (named by the filename). Rules live in scripts/lib/manifest-roster-lib.mjs.
{
  const lib = JSON.parse(readFileSync(resolve(ROOT, 'library.json'), 'utf8'));
  const fmOf = (rel) => frontmatterBlock(readFileSync(resolve(ROOT, rel), 'utf8')).fm;
  const skills = readdirSync(resolve(ROOT, 'skills'))
    .filter((d) => existsSync(resolve(ROOT, 'skills', d, 'SKILL.md')))
    .map((d) => {
      const path = `skills/${d}/SKILL.md`;
      return { name: d, path, description: plainScalar(fmOf(path), 'description') };
    });
  const commands = readdirSync(resolve(ROOT, 'commands'))
    .filter((f) => f.endsWith('.md') && !f.startsWith('_') && f !== 'README.md')
    .map((f) => {
      const path = `commands/${f}`;
      const fm = fmOf(path);
      return { name: f.replace(/\.md$/, ''), path, description: plainScalar(fm, 'description'), mapsTo: plainScalar(fm, 'maps-to') };
    });
  const manifestPath = resolve(ROOT, 'manifest.generated.json');
  if (!existsSync(manifestPath)) {
    fail('manifest: manifest.generated.json is missing.');
  } else {
    const expected = { spine: { name: lib.name, version: lib.version, tier: lib.tier, standard: lib.standard }, skills, commands };
    for (const p of checkManifestRoster(JSON.parse(readFileSync(manifestPath, 'utf8')), expected)) fail(p);
  }
}

// --- 12. Confirm-note ratchet (2026-10-17) ----------------------------------
// A dossier note that defers a check "until before any public claim" is resolved by rewriting
// it as a dated check and adding a Reviewed row. The baseline only ever moves down.
{
  const today = new Date().toISOString().slice(0, 10);
  const dossiers = [
    ...readdirSync(resolve(ROOT, 'skills')).map((d) => `skills/${d}/evidence/dossier.md`),
    ...readdirSync(resolve(ROOT, 'frameworks')).map((d) => `frameworks/${d}/dossier.md`),
  ].filter((rel) => existsSync(resolve(ROOT, rel)));
  let notes = 0;
  for (const rel of dossiers) {
    const md = readFileSync(resolve(ROOT, rel), 'utf8');
    notes += findConfirmNotes(md).length;
    const bad = checkReviewedRow(md, today);
    if (bad) fail(`${rel}: ${bad}.`);
  }
  const baselineRel = 'docs/internal/confirm-note-count.txt';
  const baseline = existsSync(resolve(ROOT, baselineRel)) ? Number(readFileSync(resolve(ROOT, baselineRel), 'utf8').trim()) : NaN;
  for (const p of compareToBaseline(notes, baseline, baselineRel)) fail(p);
}

// --- report -----------------------------------------------------------------
if (problems.length) {
  console.error(`Registry conformance: ${problems.length} problem(s):\n`);
  for (const p of problems) console.error(`  - ${p}`);
  console.error('\nFix frameworks/registry.mjs (or regenerate views) and re-run.');
  process.exit(1);
}
console.log(`Registry conformance: OK (${fw.length} frameworks, ${shipped.size} shipped, schema + drift + referential + IP + eval + tier + recommendable + lifecycle + workflows + manifest + confirm-notes).`);
process.exit(0);
