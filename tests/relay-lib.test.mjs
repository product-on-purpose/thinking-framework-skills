import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseRelay, renderRelay, splitHandoff, inlineMd } from "../scripts/lib/relay-lib.mjs";
import { frontmatterBlock, stepNames } from "../scripts/lib/recipe-command-lib.mjs";
import { isWorkflowFile } from "../scripts/lib/workflow-mirror-lib.mjs";

// The relay on a recipe page is read out of the recipe's own numbered lines, so the page cannot
// say something the workflow file does not. That only holds while the parser refuses what it
// cannot read. Negative-first: each way a relay could show a chain the recipe does not run.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const recipe = (body, steps = ["think-issue-tree", "think-premortem"]) =>
  `---\nname: think-sample\ndescription: A sample.\nsteps:\n${steps.map((s) => `  - ${s}`).join("\n")}\n---\n\n# Sample\n\n${body}\n`;

const GOOD_BODY = [
  "Run in order:",
  "",
  "1. `think-issue-tree` (Problem Analysis) -> carry the **most-probable cause** of the deviation. The grid is a worksheet convention, not a separate move.",
  "2. `think-premortem` -> carry the **top risks**.",
  "",
  "Composite artifact: a decision brief - cause, then risks. Full prose: `recipes/sample.md`.",
].join("\n");

const skillOf = (name) => ({
  "think-issue-tree": { title: "Issue Tree", href: "../../frameworks/think-issue-tree/", badge: '<span class="tier tier-P">P</span>', tierColor: "P", artifact: "issue-tree" },
  "think-premortem": { title: "Premortem", href: "../../frameworks/think-premortem/", badge: '<span class="tier tier-M">S/M</span>', tierColor: "M", artifact: "" },
}[name] || null);

test("refuses a numbered step it cannot read", () => {
  const body = GOOD_BODY.replace("2. `think-premortem` -> carry the **top risks**.", "2. Then run a premortem on it.");
  assert.throws(() => parseRelay(recipe(body), ["think-issue-tree", "think-premortem"]), /cannot read step 2/);
});

test("refuses a skill step with no handoff", () => {
  const body = GOOD_BODY.replace("2. `think-premortem` -> carry the **top risks**.", "2. `think-premortem`");
  assert.throws(() => parseRelay(recipe(body), ["think-issue-tree", "think-premortem"]), /cannot read step 2/);
});

test("refuses step numbers that do not run 1, 2, 3 in order", () => {
  const steps = ["think-issue-tree", "think-premortem"];
  const lazy = GOOD_BODY.replace("2. `think-premortem`", "1. `think-premortem`");
  assert.throws(() => parseRelay(recipe(lazy), steps), /position 2 is numbered 1/);
  const gap = GOOD_BODY.replace("2. `think-premortem`", "3. `think-premortem`");
  assert.throws(() => parseRelay(recipe(gap), steps), /position 2 is numbered 3/);
});

test("refuses a body whose skills differ from the frontmatter steps", () => {
  assert.throws(() => parseRelay(recipe(GOOD_BODY), ["think-issue-tree", "think-swot"]), /differ from the frontmatter steps/);
  assert.throws(() => parseRelay(recipe(GOOD_BODY), ["think-premortem", "think-issue-tree"]), /differ from the frontmatter steps/);
  assert.throws(() => parseRelay(recipe(GOOD_BODY), ["think-issue-tree"]), /differ from the frontmatter steps/);
});

test("refuses a recipe with no numbered steps or no composite artifact", () => {
  assert.throws(() => parseRelay(recipe("Composite artifact: a brief."), []), /no numbered step lines/);
  const noComposite = GOOD_BODY.replace(/^Composite artifact:.*$/m, "");
  assert.throws(() => parseRelay(recipe(noComposite), ["think-issue-tree", "think-premortem"]), /no "Composite artifact:" line/);
  const emptyComposite = GOOD_BODY.replace(/^Composite artifact:.*$/m, "Composite artifact: Full prose: `recipes/sample.md`.");
  assert.throws(() => parseRelay(recipe(emptyComposite), ["think-issue-tree", "think-premortem"]), /names no artifact/);
});

test("reads the role, the handoff, the note and the composite", () => {
  const r = parseRelay(recipe(GOOD_BODY), ["think-issue-tree", "think-premortem"]);
  assert.equal(r.stations.length, 2);
  assert.deepEqual(r.stations[0], {
    n: 1,
    kind: "skill",
    skill: "think-issue-tree",
    role: "Problem Analysis",
    lead: "carry the **most-probable cause** of the deviation.",
    note: "The grid is a worksheet convention, not a separate move.",
  });
  assert.equal(r.stations[1].role, "");
  assert.equal(r.stations[1].note, "");
  assert.equal(r.composite, "a decision brief - cause, then risks.");
  assert.equal(r.optional, "");
});

test("keeps a step that happens in the world, with the file's own step number", () => {
  const body = [
    "1. `think-issue-tree` -> carry the **cause**.",
    "2. *(Do - run the change in the world; this emits no thinking artifact.)*",
    "3. `think-premortem` -> carry the **risks**.",
    "",
    "Optional adds when stakes justify the tokens: `think-swot` after step 1.",
    "",
    "Composite artifact: a brief.",
  ].join("\n");
  const r = parseRelay(recipe(body), ["think-issue-tree", "think-premortem"]);
  assert.deepEqual(r.stations.map((s) => [s.n, s.kind]), [[1, "skill"], [2, "world"], [3, "skill"]]);
  assert.equal(r.stations[1].text, "Do - run the change in the world; this emits no thinking artifact.");
  assert.equal(r.optional, "Optional adds when stakes justify the tokens: `think-swot` after step 1.");
});

test("splitHandoff never drops text", () => {
  assert.deepEqual(splitHandoff("carry the **frame**."), { lead: "carry the **frame**.", note: "" });
  assert.deepEqual(splitHandoff("carry the frame (e.g. the first one). Then stop."), { lead: "carry the frame (e.g. the first one).", note: "Then stop." });
  assert.deepEqual(splitHandoff("carry v1.2 of the plan"), { lead: "carry v1.2 of the plan", note: "" });
});

test("inlineMd escapes HTML and links only what it is told to", () => {
  assert.equal(inlineMd("a <b> & **c** *d*"), "a &lt;b&gt; &amp; <strong>c</strong> <em>d</em>");
  assert.equal(inlineMd("run `think-x` then `<script>`", (c) => (c === "think-x" ? "../x/" : null)),
    'run <a href="../x/"><code>think-x</code></a> then <code>&lt;script&gt;</code>');
});

test("renderRelay emits one block with no blank line, and one station per step", () => {
  const html = renderRelay(parseRelay(recipe(GOOD_BODY), ["think-issue-tree", "think-premortem"]), skillOf);
  assert.ok(!/\n\s*\n/.test(html), "a blank line would end the raw HTML block in markdown");
  assert.ok(html.startsWith('<ol class="relay not-content" role="list">'), "a list with no markers states its role");
  assert.equal((html.match(/<span class="relay-num"><span class="relay-sr">Step <\/span>\d+<\/span>/g) || []).length, 2, "each step number is spoken, with a label");
  assert.equal((html.match(/aria-hidden="true"/g) || []).length, 1, "only the finish mark is hidden from a screen reader");
  assert.equal((html.match(/<li class="relay-step/g) || []).length, 3, "two steps and the finish");
  assert.match(html, /data-tier="P"/);
  assert.match(html, /data-tier="M"[^\n]*<span class="tier tier-M">S\/M<\/span>/, "color from the conservative tier, full grade printed");
  assert.match(html, /<a class="relay-title" href="\.\.\/\.\.\/frameworks\/think-issue-tree\/">Issue Tree<\/a>/);
  assert.match(html, /Produces <code>issue-tree<\/code>/);
  assert.match(html, /Handoff<\/span> Carry the <strong>most-probable cause<\/strong> of the deviation\./);
  assert.match(html, /relay-note">The grid is a worksheet convention, not a separate move\./);
  assert.match(html, /relay-finish[\s\S]*A decision brief - cause, then risks\./);
});

test("renderRelay refuses a step that names no skill in the library, or one with no tier", () => {
  const relay = parseRelay(recipe(GOOD_BODY), ["think-issue-tree", "think-premortem"]);
  assert.throws(() => renderRelay(relay, (n) => (n === "think-issue-tree" ? skillOf(n) : null)), /think-premortem, which is not a skill/);
  assert.throws(() => renderRelay(relay, (n) => ({ ...skillOf(n), badge: "" })), /has no evidence tier/);
});

test("every shipped recipe parses, and its relay covers exactly its steps", () => {
  const dir = join(ROOT, "_workflows");
  const files = readdirSync(dir).filter(isWorkflowFile);
  assert.ok(files.length >= 9, "expected the shipped recipes");
  for (const f of files) {
    const text = readFileSync(join(dir, f), "utf8");
    const steps = stepNames(frontmatterBlock(text).fm);
    const r = parseRelay(text, steps);
    assert.deepEqual(r.stations.filter((s) => s.kind === "skill").map((s) => s.skill), steps, f);
    assert.ok(!/Full prose/.test(r.composite), `${f}: the pointer to the prose file is not part of the artifact`);
    for (const s of r.stations.filter((x) => x.kind === "skill")) assert.ok(s.lead.length > 10, `${f} step ${s.n} has a handoff`);
  }
});
