import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import registry from "../frameworks/registry.mjs";
import { groupFolds, renderFoldPanel, foldPanels } from "../scripts/lib/fold-lineage-lib.mjs";

// The panel on a skill page lists the evaluated methods folded into that skill, each linked to its
// Framework Library page. That only holds while the grouping refuses a row it cannot place or
// link. Negative-first: each way the panel could drop a row or print a link that does not resolve.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const ROWS = [
  { slug: "premortem", name: "Premortem", tier: "M", status: "shipped" },
  { slug: "issue-tree", name: "Issue Tree", tier: "P", status: "shipped" },
  { slug: "swot", name: "SWOT", tier: "X", status: "cand" },
  { slug: "inversion", name: "Inversion", tier: "P", status: "fold", foldInto: "premortem", oneLine: "ask how to guarantee failure, then avoid it", dossierPath: "frameworks/inversion/dossier.md" },
  { slug: "fmea-lite", name: "FMEA-lite", tier: "C", status: "fold", foldInto: "premortem", oneLine: "list failure modes by likelihood x severity x detection", dossierPath: "frameworks/fmea-lite/dossier.md" },
  { slug: "pestle", name: "PEST(LE)", tier: "P", status: "fold", foldInto: "issue-tree", oneLine: "scan the macro-environment.", dossierPath: "frameworks/pestle/dossier.md" },
  { slug: "big-swot", name: "Big SWOT", tier: "X", status: "excl", oneLine: "an excluded method" },
];
const OPTS = {
  isSkillPage: (name) => ["think-premortem", "think-issue-tree"].includes(name),
  dossierExists: (p) => p.startsWith("frameworks/"),
  badge: (t) => (t ? `<span class="tier tier-${t}">${t}</span>` : ""),
  trademark: (r) => `${r.name} is a trademark of ${r.trademark}.`,
};
const withRow = (slug, patch) => ROWS.map((r) => (r.slug === slug ? { ...r, ...patch } : r));

test("refuses a fold row that names no foldInto", () => {
  assert.throws(() => groupFolds(withRow("inversion", { foldInto: undefined }), OPTS), /"inversion" names no foldInto/);
});

test("refuses a foldInto that is not a shipped registry row", () => {
  assert.throws(() => groupFolds(withRow("inversion", { foldInto: "no-such-skill" }), OPTS), /"inversion" folds into "no-such-skill", which is not a shipped registry row/);
  assert.throws(() => groupFolds(withRow("inversion", { foldInto: "swot" }), OPTS), /"inversion" folds into "swot", which is not a shipped registry row/);
});

test("refuses a foldInto whose skill has no page on the site", () => {
  const opts = { ...OPTS, isSkillPage: (name) => name === "think-issue-tree" };
  assert.throws(() => groupFolds(ROWS, opts), /"inversion" folds into "premortem", which has no skill page/);
});

test("refuses a fold row with no dossier page, whether absent, pending or missing on disk", () => {
  assert.throws(() => groupFolds(withRow("fmea-lite", { dossierPath: undefined }), OPTS), /"fmea-lite" has no Framework Library page to link to \(dossierPath null\)/);
  assert.throws(() => groupFolds(withRow("fmea-lite", { dossierPath: "pending" }), OPTS), /"fmea-lite" has no Framework Library page to link to \(dossierPath "pending"\)/);
  assert.throws(() => groupFolds(withRow("fmea-lite", { dossierPath: "gone/dossier.md" }), OPTS), /"fmea-lite" has no Framework Library page to link to \(dossierPath "gone\/dossier.md"\)/);
});

test("refuses a fold row with no evidence tier", () => {
  const groups = groupFolds(withRow("pestle", { tier: "" }), OPTS);
  assert.throws(() => renderFoldPanel(groups.get("issue-tree"), OPTS), /"pestle" has no evidence tier/);
});

test("groups fold rows by target, sorted by name, and lists no other status", () => {
  const groups = groupFolds(ROWS, OPTS);
  assert.deepEqual([...groups.keys()].sort(), ["issue-tree", "premortem"]);
  assert.deepEqual(groups.get("premortem").map((r) => r.slug), ["fmea-lite", "inversion"]);
  assert.deepEqual(groups.get("issue-tree").map((r) => r.slug), ["pestle"]);
});

test("a skill with no fold rows gets no panel", () => {
  assert.equal(renderFoldPanel([], OPTS), "");
  assert.equal(renderFoldPanel(undefined, OPTS), "");
  assert.equal(foldPanels(ROWS, OPTS).has("think-swot"), false);
});

test("renderFoldPanel emits a heading, then one block with no blank line and one item per row", () => {
  const section = renderFoldPanel(groupFolds(ROWS, OPTS).get("premortem"), OPTS);
  const [heading, block] = section.split("\n\n");
  assert.equal(heading, "## Folded into this skill");
  assert.equal(section.split("\n\n").length, 2, "the HTML block holds no blank line");
  assert.ok(block.startsWith('<div class="fold-lineage not-content">'));
  assert.match(block, /<ul class="fold-lineage-list" role="list">/, "a list with no markers states its role");
  assert.equal((block.match(/<li class="fold-lineage-item">/g) || []).length, 2);
  assert.match(block, /<a class="fold-lineage-name" href="\.\.\/\.\.\/library\/fmea-lite\/">FMEA-lite<\/a> <span class="tier tier-C">C<\/span>/);
  assert.match(block, /fold-lineage-line">Ask how to guarantee failure, then avoid it\.<\/span>/, "one-line capitalized and closed with a period");
  assert.match(block, /these 2 methods/);
  assert.match(block, /under &quot;Use instead&quot;/, "the same words as the fold row's library page");
  assert.match(block, /The grade beside each name is that method's own evidence grade, not this skill's\./);
  assert.ok(!/fold-lineage-tm/.test(block), "no trademark line for an unbranded row");
});

test("renderFoldPanel speaks of one method when there is one, and keeps a closing period", () => {
  const block = renderFoldPanel(groupFolds(ROWS, OPTS).get("issue-tree"), OPTS);
  assert.match(block, /evaluated this method and folded it/);
  assert.match(block, /The grade beside the name/);
  assert.match(block, />PEST\(LE\)<\/a>/);
  assert.match(block, /Scan the macro-environment\.<\/span>/, "no doubled period");
});

test("renderFoldPanel escapes names and one-lines, and prints a branded row's trademark line", () => {
  const rows = [{ slug: "kai", name: "A <b> & \"B\"", tier: "P", oneLine: "x -> y", branded: true, trademark: "KAI <Foundation>" }];
  const block = renderFoldPanel(rows, OPTS);
  assert.match(block, />A &lt;b&gt; &amp; &quot;B&quot;<\/a>/);
  assert.match(block, /X -&gt; y\./);
  assert.match(block, /<span class="fold-lineage-tm">A &lt;b&gt; &amp; &quot;B&quot; is a trademark of KAI &lt;Foundation&gt;\.<\/span>/);
});

test("every fold row in the registry lands once, on its own target's panel", () => {
  const lib = JSON.parse(readFileSync(join(ROOT, "library.json"), "utf8"));
  const skillNames = new Set(lib.components.skills.map((c) => c.name));
  const opts = { ...OPTS, isSkillPage: (name) => skillNames.has(name), dossierExists: (p) => existsSync(join(ROOT, p)) };
  const folds = registry.frameworks.filter((e) => e.status === "fold");
  // A library page prints "Use instead" for any row with a foldInto, while the panel lists only
  // fold rows. The two directions agree only while no other row carries a foldInto.
  assert.deepEqual(registry.frameworks.filter((e) => e.foldInto && e.status !== "fold").map((e) => e.slug), [],
    "a row that names a foldInto has status fold, so its skill's panel lists it");
  const panels = foldPanels(registry.frameworks, opts);
  assert.equal(panels.size, new Set(folds.map((e) => e.foldInto)).size, "one panel per distinct foldInto");
  let items = 0;
  for (const [skill, section] of panels) {
    assert.equal(section.split(/\n\s*\n/).length, 2, `${skill}: only the gap after the heading is blank`);
    items += (section.match(/<li class="fold-lineage-item">/g) || []).length;
  }
  assert.equal(items, folds.length, "every fold row is listed, and none twice");
  for (const e of folds) {
    const section = panels.get(`think-${e.foldInto}`);
    assert.ok(section.includes(`href="../../library/${e.slug}/"`), `${e.slug} is on the panel of think-${e.foldInto}`);
  }
});
