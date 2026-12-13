import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import registry from "../frameworks/registry.mjs";
import {
  useWhenClause, useWhenParts, confidenceLine, whenNotToUse, buildLabel, renderLabel, labelMd, WHEN_NOT_ANCHOR, DEFAULT_SHOWN,
} from "../scripts/lib/method-label-lib.mjs";

// The method label on a framework page is read out of the skill's own files, so the label cannot
// say something the skill does not, and it cannot drop a caveat without saying so. That only holds
// while the readers refuse what they cannot read. Negative-first: each way a label could leave a
// row empty or lose a "When NOT to Use" bullet in silence.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const SKILL_BODY = [
  "Intro paragraph.",
  "",
  "## When to Use",
  "",
  "- Before a launch.",
  "",
  "## When NOT to Use",
  "",
  "- **After the outcome is known.** That is a postmortem.",
  "- For trivial decisions; use `think-one-way-vs-two-way-door` first.",
  "- **To choose among options.**",
  "- As a ritual to bless a decision already made.",
  "",
  "## Instructions",
  "",
  "1. Frame the decision.",
].join("\n");

const DOSSIER = [
  "# Evidence Dossier: Sample",
  "",
  "| | |",
  "|---|---|",
  "| **Evidence tier** | **S/M** |",
  "| **Confidence** | Moderate-high that the mechanism helps; low that *published* effect sizes mean much |",
  "| **Status** | draft |",
].join("\n");

const INPUT = {
  name: "think-sample",
  grade: "S/M",
  badge: '<span class="tier tier-M">S/M</span>',
  tierName: "Moderate evidence",
  artifact: "risk-register",
  description: "Generates a risk register. Use when about to commit to a risky decision.",
  skillBody: SKILL_BODY,
  dossier: DOSSIER,
};

// The visible text of an HTML fragment: tags removed, the four entities the renderer writes decoded.
const textOf = (html) => html.replace(/<[^>]+>/g, "")
  .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

test("useWhenClause drops the words the heading says, and keeps a restriction", () => {
  assert.equal(useWhenClause("Does X. Use when about to commit."), "About to commit.");
  assert.equal(useWhenClause("Runs it caveat-first. Use only when it is asked for by name; prefer think-issue-tree."),
    "Only when it is asked for by name; prefer think-issue-tree.");
  assert.equal(useWhenClause("Use when you need a number. Not for base rates (use reference-class-forecasting)."),
    "You need a number. Not for base rates (use reference-class-forecasting).", "a trailing 'Not for' sentence stays");
  assert.equal(useWhenClause("Does X, which you can use when stuck."), null, "a lower-case 'use when' inside a sentence is not the clause");
  assert.equal(useWhenClause("Does X."), null);
  assert.equal(useWhenClause("Does X. Use when"), null, "a clause with nothing after it is no clause");
});

test("useWhenParts gives a reader the clause and whether it is restricted", () => {
  assert.equal(useWhenParts("Does X."), null, "no clause is no parts, not an empty clause");
  assert.equal(useWhenParts("Does X. Use only when"), null);
  assert.deepEqual(useWhenParts("Does X. Use when about to commit."), { only: false, rest: "about to commit." });
  assert.deepEqual(useWhenParts("Runs it caveat-first. Use only when it is asked for by name."),
    { only: true, rest: "it is asked for by name." }, "the restriction is reported, so a reader cannot drop it");
});

test("confidenceLine reads the dossier's Confidence header line, and only that", () => {
  assert.equal(confidenceLine(DOSSIER), "Moderate-high that the mechanism helps; low that *published* effect sizes mean much");
  assert.equal(confidenceLine("| **Evidence tier** | S |"), null);
  assert.equal(confidenceLine("| **Confidence** |  |"), null, "an empty cell is no line");
  assert.equal(confidenceLine("Confidence: high"), null, "only the header table row counts");
});

test("whenNotToUse reads whole bullets and refuses text it would drop", () => {
  assert.deepEqual(whenNotToUse(SKILL_BODY), [
    "**After the outcome is known.** That is a postmortem.",
    "For trivial decisions; use `think-one-way-vs-two-way-door` first.",
    "**To choose among options.**",
    "As a ritual to bless a decision already made.",
  ]);
  const wrapped = SKILL_BODY.replace("- **To choose among options.**", "- **To choose among options.**\n  Use a decision review instead.");
  assert.equal(whenNotToUse(wrapped)[2], "**To choose among options.** Use a decision review instead.", "a wrapped bullet joins its first line");
  const paragraph = SKILL_BODY.replace("- As a ritual", "Also note this.\n\n- As a ritual");
  assert.doesNotThrow(() => whenNotToUse(paragraph), "a line right after a bullet is that bullet's lazy continuation");
  const loose = SKILL_BODY.replace("- As a ritual", "\nA closing paragraph.\n\n- As a ritual");
  assert.throws(() => whenNotToUse(loose), /not a bullet/);
  const nested = SKILL_BODY.replace("- As a ritual", "  - a nested point\n- As a ritual");
  assert.throws(() => whenNotToUse(nested), /nested or numbered list/);
  const sub = SKILL_BODY.replace("- As a ritual", "### A subheading\n\n- As a ritual");
  assert.throws(() => whenNotToUse(sub), /not a bullet/, "a subheading inside the section would be dropped");
  assert.equal(whenNotToUse("## When to Use\n\n- Always."), null);
  assert.equal(whenNotToUse(SKILL_BODY).length, 4, "the section ends at the next H2");
});

test("labelMd reads bold that wraps a code span, and leaves a code span's own asterisks alone", () => {
  const hrefFor = (c) => (c === "think-issue-tree" ? "../../frameworks/think-issue-tree/" : null);
  assert.equal(labelMd("**Coverage questions go to `think-issue-tree`.** Exhaustive decomposition.", hrefFor),
    '<strong>Coverage questions go to <a href="../../frameworks/think-issue-tree/"><code>think-issue-tree</code></a>.</strong> Exhaustive decomposition.');
  assert.equal(labelMd("a `x*y*z` and *b* <c>"), "a <code>x*y*z</code> and <em>b</em> &lt;c&gt;");
});

test("buildLabel refuses each row it cannot fill, naming the skill and the row", () => {
  const cases = [
    [{ badge: "" }, /think-sample cannot fill the "Evidence" row/],
    [{ tierName: "" }, /"Evidence" row: its grade "S\/M" has no tier name/],
    [{ dossier: "# Dossier" }, /"What the evidence supports" row/],
    [{ artifact: " " }, /"Produces" row/],
    [{ description: "Generates a risk register." }, /"Use when" row/],
    [{ skillBody: "## When to Use\n\n- Before a launch." }, /"Do not use when" row: SKILL.md has no/],
    [{ skillBody: "## When NOT to Use\n\n## Instructions" }, /"Do not use when" row: its .* section has no bullets/],
    [{ skillBody: "## When NOT to Use\n\nProse, not a list." }, /"Do not use when" row: .*not a bullet/],
  ];
  for (const [patch, re] of cases) assert.throws(() => buildLabel({ ...INPUT, ...patch }), re);
});

test("renderLabel emits one block with no blank line, five rows in one order and wording", () => {
  const html = renderLabel(buildLabel({ ...INPUT, domain: { label: "Risk & Resilience", href: "../../families/risk-and-resilience/" } }));
  assert.ok(!/\n\s*\n/.test(html), "a blank line would end the raw HTML block in markdown");
  assert.ok(html.startsWith('<section class="mlabel not-content" aria-label="Method label">'));
  assert.deepEqual([...html.matchAll(/<dt>([^<]+)<\/dt>/g)].map((m) => m[1]),
    ["Evidence", "What the evidence supports", "Produces", "Use when", "Do not use when"]);
  assert.match(html, /<dt>Evidence<\/dt><dd><span class="tier tier-M">S\/M<\/span> <span class="mlabel-tier">Moderate evidence<\/span> <span class="mlabel-aside">\(a split grade: the more conservative tier governs\)<\/span><\/dd>/);
  assert.match(html, /<dd>Moderate-high that the mechanism helps; low that <em>published<\/em> effect sizes mean much<\/dd>/);
  assert.match(html, /<dt>Produces<\/dt><dd><code>risk-register<\/code><\/dd>/);
  assert.match(html, /<dt>Use when<\/dt><dd><p>About to commit to a risky decision\.<\/p><\/dd>/);
  assert.match(html, /Domain: <a href="\.\.\/\.\.\/families\/risk-and-resilience\/">Risk &amp; Resilience<\/a>/);
  assert.ok(!/Contested lens/.test(html), "only a contested lens carries the marker");
});

test("'Use when' and 'Do not use when' get the same class, so neither is quieter", () => {
  const html = renderLabel(buildLabel(INPUT));
  const use = html.match(/<div class="([^"]+)"><dt>Use when<\/dt>/);
  const avoid = html.match(/<div class="([^"]+)"><dt>Do not use when<\/dt>/);
  assert.ok(use && avoid);
  assert.equal(use[1], avoid[1]);
});

test("a shortened 'Do not use when' list says how many more and links to the full section", () => {
  const label = buildLabel(INPUT);
  const three = renderLabel(label, { shown: 3 });
  assert.equal((three.match(/<li>/g) || []).length, 3);
  assert.match(three, new RegExp(`1 more reason is in <a href="#${WHEN_NOT_ANCHOR}">When NOT to Use</a> below\\.`));
  const two = renderLabel(label, { shown: 2 });
  assert.match(two, /2 more reasons are in <a href="#when-not-to-use">When NOT to Use<\/a> below\./);
  const all = renderLabel(label, { shown: 10 });
  assert.equal((all.match(/<li>/g) || []).length, 4);
  assert.ok(!/mlabel-more/.test(all), "no count line when nothing is hidden");
  assert.equal((renderLabel(label, { shown: 0 }).match(/<li>/g) || []).length, 1, "the row is never empty");
  assert.match(renderLabel(label, { shown: 4 }), /<li><strong>After the outcome is known\.<\/strong> That is a postmortem\.<\/li>/, "a bullet is shown whole, never cut");
});

test("a contested lens keeps its marker in the first row and its restriction in 'Use when'", () => {
  const html = renderLabel(buildLabel({
    ...INPUT,
    grade: "X",
    badge: '<span class="tier tier-X">X</span>',
    tierName: "Poor or contradictory evidence",
    contested: true,
    description: "Runs it caveat-first. Use only when it is asked for by name.",
  }));
  const rows = [...html.matchAll(/<dt>([^<]+)<\/dt><dd>(.*?)<\/dd><\/div>/g)].map((m) => [m[1], m[2]]);
  assert.equal(rows[0][0], "Evidence");
  assert.match(rows[0][1], /tier-X">X<\/span> <span class="mlabel-tier">Poor or contradictory evidence<\/span> <span class="mlabel-contested"><strong>Contested lens<\/strong> \(caveat-first, explicit-request-only\)/);
  assert.match(rows[3][1], /^<p>Only when it is asked for by name\.<\/p>$/);
});

// --- the real library --------------------------------------------------------------------------

const lib = JSON.parse(readFileSync(join(ROOT, "library.json"), "utf8"));
const regBySkill = new Map(registry.frameworks.map((e) => [`think-${e.slug}`, e]));
const shipped = lib.components.skills.filter((c) => regBySkill.has(c.name)).map((c) => {
  const dir = join(ROOT, dirname(c.path));
  const skillMd = readFileSync(join(ROOT, c.path), "utf8");
  const sidecar = readFileSync(join(dir, "skill.meta.yml"), "utf8");
  const grade = (skillMd.match(/^\s*evidence-tier:\s*"?([A-Z/]+)"?\s*$/m) || [])[1] || "";
  return {
    name: c.name,
    grade,
    badge: `<span class="tier">${grade}</span>`,
    tierName: `Tier ${regBySkill.get(c.name).tier}`,
    artifact: (sidecar.match(/primary_artifact_type:\s*([^\n#]+)/) || [])[1]?.trim() || "",
    description: (skillMd.match(/^description:\s*(.+)$/m) || [])[1] || "",
    skillBody: skillMd,
    dossier: readFileSync(join(dir, "evidence", "dossier.md"), "utf8"),
    contested: /(^|\n)\s*caveat_first:\s*true\b/.test(sidecar),
  };
});

// The chooser prints each skill's clause through useWhenParts. Before 2026-12-12 it used its own
// pattern, which missed "Use only when", so the 7 contested lenses had no text there at all.
test("every shipped framework skill has a clause for the chooser, and exactly the contested ones are restricted", () => {
  for (const s of shipped) {
    const parts = useWhenParts(s.description);
    assert.ok(parts && parts.rest, `${s.name}: the description has no "Use when" or "Use only when" clause`);
    assert.equal(parts.only, s.contested, `${s.name}: "Use only when" and caveat_first must agree`);
  }
  assert.ok(shipped.some((s) => s.contested), "the library has contested lenses, so the restricted branch is exercised");
});

test("every shipped framework skill fills all five rows, and the label drops no bullet in silence", () => {
  assert.ok(shipped.length >= 66, `expected the shipped framework skills, found ${shipped.length}`);
  for (const s of shipped) {
    const label = buildLabel(s);
    const html = renderLabel(label, { hrefFor: (code) => (regBySkill.has(code) ? `../../frameworks/${code}/` : null) });
    assert.equal((html.match(/<dt>/g) || []).length, 5, s.name);
    assert.ok(!/\n\s*\n/.test(html), `${s.name}: no blank line in the block`);
    const shown = (html.match(/<li>/g) || []).length;
    const more = Number((html.match(/(\d+) more reasons? (?:is|are) in/) || [])[1] || 0);
    assert.equal(shown, Math.min(DEFAULT_SHOWN, label.avoid.length), s.name);
    assert.equal(shown + more, whenNotToUse(s.skillBody).length, `${s.name}: shown plus counted equals the section`);
    const supports = html.match(/<dt>What the evidence supports<\/dt><dd>(.*?)<\/dd>/)[1];
    assert.equal(textOf(supports), confidenceLine(s.dossier).replace(/\*/g, ""), `${s.name}: the dossier's own line, verbatim`);
    // Raw HTML skips the markdown renderer, so any markdown the inline renderer missed would print.
    assert.ok(!/\*|`/.test(textOf(html)), `${s.name}: a stray * or backtick reached the page`);
  }
});

test("on the seven contested lenses the deficiency leads the label and nothing softens it", () => {
  const contested = shipped.filter((s) => s.contested);
  assert.equal(contested.length, 7, "the seven caveat-first lenses");
  for (const s of contested) {
    const html = renderLabel(buildLabel(s));
    const rows = [...html.matchAll(/<dt>([^<]+)<\/dt><dd>(.*?)<\/dd><\/div>/g)];
    assert.equal(rows[0][1], "Evidence", s.name);
    assert.match(rows[0][2], /Contested lens<\/strong> \(caveat-first, explicit-request-only\)/, `${s.name}: the marker is in the first row`);
    assert.equal(rows[1][1], "What the evidence supports", s.name);
    assert.equal(textOf(rows[1][2]), confidenceLine(s.dossier).replace(/\*/g, ""), `${s.name}: the dossier's own line, verbatim`);
    assert.match(textOf(rows[3][2]), /^Only when /, `${s.name}: "only" survives in "Use when"`);
  }
});
