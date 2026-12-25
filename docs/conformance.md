---
title: "Conformance"
description: "Says what the gate checks, rule by rule and layer by layer, for anyone who wants to verify or repeat the result"
audience: engineer
level: advanced
---

# Conformance: what is checked, and how to check it yourself

`thinking-framework-skills` is built to the [agent-skills-toolkit](https://github.com/product-on-purpose/agent-skills-toolkit) **Advanced Skill Library Standard** ([`STANDARD.md`](https://github.com/product-on-purpose/agent-skills-toolkit/blob/main/STANDARD.md)). This page is the breakdown behind the one-line claim in the README: *Checked in CI by agent-skills-toolkit, 0 errors, against Standard 0.18.*

**Three settings decide what runs, and confusing them is the easiest mistake to make here.**

| Setting | Where | What it controls |
|---|---|---|
| **Pinned toolkit** | `.github/workflows/ci.yml` `ref:` | *Which validator runs.* It may be newer than the declared Standard |
| **Declared Standard** | `library.json` `"standard"` | *Which edition of the rules the library holds itself to.* Currently `0.18` |
| **House rules** | `askit.config.json` `"rules"` | *Which of the toolkit's own conventions this plugin keeps.* Currently G4, S1, S3, S4, S5, S6 and S7 |

Running a newer validator against an older declared Standard is supported by design. Findings from rules introduced after the declared edition are held at `warn` instead of counted as failures. A consumer can therefore take validator bug fixes without adopting every new requirement in the same step.

**The current run: 0 errors, 0 warnings.** The error count is the number that gates, and it is zero.

**What happened to the seven warnings this page used to explain.** The toolkit's `U5` rule scores how well a description says what a skill does and when to use it. The seven contested lenses score low, because their descriptions lead with an evidence caveat rather than a trigger phrase. The library keeps the caveats: the caveat-first contract (gate layer 10) requires the deficiency to lead, and rewording seven descriptions to score better than the evidence warrants is exactly the laundering this project exists to refuse. `U5` is one of the toolkit's house rules, and this plugin does not switch it on. The warnings are gone because the rule no longer runs, and not because the descriptions changed.

**Provenance of the count**, so a reader can tell drift from change: `0 errors / 0 warnings` through v0.10.0; `0 errors / 7 warnings` from v0.11.0 when the contested lenses shipped; `0 errors / 128 warnings` from v0.13.x when the toolkit pin moved forward to pick up the workflow-component fix; `0 errors / 129 warnings` once `docs/troubleshooting.md` shipped without taxonomy frontmatter, adding one more `G7`; `0 errors / 90 warnings` once the `G9` docblock sweep paid off all 39 source-docblock warnings; `0 errors / 89 warnings` once `docs/reference/` gave the reference quadrant its first page, clearing one `G10`; `0 errors / 7 warnings` once the Standard 0.17 re-pin shipped the 74 folder READMEs that closed the remaining `G4`/`G7`/`G8`/`G10` gaps; and `0 errors / 0 warnings` on 2026-12-25, when the plugin dropped its quality tier and stopped running `U5`. The published claim was not updated at the v0.11.0 step and read `0 / 0` until 2026-08-15, when grading against the pinned ref caught it.

**The count is asserted, not re-typed (since 2026-09-11).** It had gone stale four times - at v0.11.0 when the contested lenses shipped, when `docs/troubleshooting.md` shipped without taxonomy frontmatter, again when the skill-selection eval added four source files with no header docblock, and again when the `G9` docblock sweep took it 129 -> 90. A number hand-copied onto several pages goes stale on all but one of them, and CI already runs the evaluator, so the figure is now proved rather than promised.

The fourth time exposed a gap in the fix for the third: only the headline **total** was asserted, so the breakdown published beside it could go stale behind a green gate. Three comparisons now do it:

1. `scripts/check.mjs` reads the headline `N error(s), M warning(s).` line from the live evaluator run and fails if it disagrees with `docs/internal/gate-warning-count.txt` - the single canonical number.
2. `scripts/check.mjs` also tallies the run's `[warn] <REQ>:` lines and fails if the per-requirement breakdown disagrees with `docs/internal/gate-composition.json`, **in both directions**. A new requirement family appearing is the obvious drift; a family *disappearing* is the one that actually happened, and a one-way check would have called it a pass while every page went on naming 39 source-docblock warnings. An empty tally counts as "no warnings" only when the headline line also says 0. Otherwise it means that the parser no longer reads the evaluator's output, and the gate fails.
3. `scripts/check-counts.mjs` asserts every present-tense published claim about the total against `gate-warning-count.txt`, and it fails if the breakdown in `gate-composition.json` does not add up to that total. `scripts/lib/warning-count-lib.mjs` names the surfaces.

**The words are asserted too (since 2026-10-20, rewritten 2026-12-25).** `scripts/lib/tier-claim-lib.mjs` reads every current page: the root pages, `docs/`, the script guides and the pages about the gate. It fails a page that claims one of the toolkit's retired quality tiers, because this plugin declares none. It fails a page that names a Standard edition other than the one in `library.json`. It also checks that each sentence carrying the claim is still there, and that a sentence listing the house rules lists the ones `askit.config.json` switches on. The evidence tiers that grade each method are a different thing, and the check leaves them alone.

So a commit that adds a warning reds the gate and forces an explicit choice: fix the warning, or move the canonical numbers and the prose together. A Standard re-pin or a change of house rules does the same at every sentence that names the old value. The historical sentences above are deliberately **not** asserted - they are dated records and keep their original numbers, and a test reds if any pattern ever widens far enough to match them.


**Why the pin moved.** The previous pin predated agent-skills-toolkit ADR 0047, whose validator could not resolve a command mapped to a workflow: it reported `maps-to "x" but no skill or workflow by that name exists on disk` for files that were on disk. That made the nine recipe commands unshippable. Moving the pin was the honest fix; suppressing the check would have traded a true statement for a passing gate.

If you only want to verify it yourself, skip to [Reproduce it locally](#reproduce-it-locally).

## The rules that run

The toolkit has two kinds of rules, and its [rules page](https://github.com/product-on-purpose/agent-skills-toolkit/blob/main/docs/reference/rules.md) lists them all.

**The 13 core rules** ask whether a plugin works: the headers parse, the links resolve, the manifests agree, no agent declares a field that Claude Code refuses. They run for every plugin. One of them, `U4` (a component's name equals its folder name), only warns by default. This plugin sets it to `error`, so a mismatch blocks a merge.

**House rules** are the toolkit's own conventions, and a plugin switches on the ones it wants. This plugin keeps seven. Each one catches a broken reference or a stale file.

| House rule | What it checks | How this plugin meets it |
|---|---|---|
| **G4** index current | The generated `INDEX.md` is up to date. | [`INDEX.md`](../INDEX.md) is produced by the toolkit's `gen-index` from the authored [`library.json`](../library.json) and the component headers. A hand edit is an error. The manifests are generated too, and a separate CI step compares them byte for byte. |
| **S1** agent targets | `library.json` names the agents the plugin supports. | `agent-targets` lists `claude` and `codex`. |
| **S3** component list | The component list in `library.json` matches the files on disk. | Every skill, subagent, command and workflow is listed, and nothing is listed that does not exist. |
| **S4** agent chains | Every call from one component to another is permitted and points to something real. | No component declares a `chain:` today, so the contract in `agents/_chain-permitted.yaml` is empty. The rule fails the first undeclared one. |
| **S5** workflow steps | Every workflow step names a skill that exists. | All nine recipes in [`_workflows/`](../_workflows/) name shipped skills. |
| **S6** manifest per agent | Every supported agent has its own manifest file. | [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) and [`.codex-plugin/plugin.json`](../.codex-plugin/plugin.json) are both generated and committed. |
| **S7** command mapping | Every command names the one skill or workflow it runs. | Each file in [`commands/`](../commands/) carries a `maps-to`. |

**What no toolkit rule checks here any more.** Until 2026-12-25 this plugin declared the toolkit's highest quality tier, which switched on every house rule. The toolkit is retiring its tiers. The repository still has a README in each folder, frontmatter on its docs pages, header comments on its scripts, curated release notes, and an `eval/cases.md` for every skill. Layers 2 and 14 below cover the eval cases and the release notes. The others are now habits, and no gate fails if one is missed.

## Why running the check in CI matters

This plugin does not only state a result. It runs the checker against itself in CI, and `check` is a **required status check** on `main`, so a failure blocks the merge. Two design choices make that trustworthy here:

- **No second source of truth.** `scripts/check.mjs` is a thin locator that shells out to the toolkit's `evaluate.mjs`. The checks live in the toolkit, not vendored into this repo where they could quietly diverge.
- **Reproducible by anyone.** CI clones the toolkit at a pinned commit and runs the same command a contributor runs locally, so a green check is something you can re-derive, not take on faith.

## Reproduce it locally

```bash
# 1. Clone this repo
git clone https://github.com/product-on-purpose/thinking-framework-skills.git
cd thinking-framework-skills

# 2. Put the validators on disk at the ref CI grades against
npm run setup

# 3. Run the gate (the same command CI runs)
npm run check
```

`npm run setup` reads the pinned ref out of `.github/workflows/ci.yml` - the single place it
lives - then clones (or fetches) `.agent-skills-toolkit` at exactly that commit and installs its
dependencies. It refuses rather than clobbers: if that path already holds something that is not a
checkout of the toolkit, it stops and says so. Doing it by hand is still fine, but then pinning the
ref is your job:

```bash
git clone https://github.com/product-on-purpose/agent-skills-toolkit.git .agent-skills-toolkit
git -C .agent-skills-toolkit checkout <the ref from ci.yml>
npm --prefix .agent-skills-toolkit ci
```

Expected: `0 error(s), 0 warning(s).` after a line that starts with `Pass` and counts the rules that ran, then one OK line per further layer, and an exit code of 0. The ref matters: grading against the toolkit's `main` reports check families the pinned run does not, which is confusing rather than informative. `check.mjs` finds the toolkit via `AGENT_SKILLS_TOOLKIT`, a sibling `../agent-skills-toolkit`, or a local `./.agent-skills-toolkit` checkout (the path CI uses).

## The check.mjs gate: fifteen layers

`scripts/check.mjs` is the repo's own conformance gate. The toolkit's rules are its first layer, and fourteen layers specific to this repo follow. Its fifteen layers are:

1. **Structural** (`agent-skills-toolkit` `evaluate.mjs`) - the toolkit's core rules, plus the house rules that `askit.config.json` switches on. Any error fails the layer.
2. **Eval cases** (`scripts/eval-cases.mjs`) - every `skills/*/eval/cases.md` is well-formed and name-safe.
3. **Registry** (`scripts/check-registry.mjs`) - schema, generated-view drift, referential integrity, IP/attribution lint, eval-coupling, tier consistency, registry cross-check, lifecycle-metadata truth (every skill on disk says `status: active`, and a skill with both eval stamps measured says `maturity: measured`), the workflows mirror (`library.json` `components.workflows` and `_workflows/` describe the same set, both directions), and the manifest roster (`manifest.generated.json` still lists every on-disk skill and command with its current path, description and `maps-to`, carries `library.json`'s name, version and standard, and carries no quality tier), and the confirm-note ratchet (the count of unresolved "confirm ... before a public claim" notes across skill and library dossiers equals the baseline in `docs/internal/confirm-note-count.txt`, and any `Reviewed` row in a dossier holds a real, past date). All four rule sets are pure libs (`scripts/lib/lifecycle-lib.mjs`, `scripts/lib/workflow-mirror-lib.mjs`, `scripts/lib/manifest-roster-lib.mjs`, `scripts/lib/confirm-notes-lib.mjs`) so the guards are unit-tested rather than only exercised against the real tree. The manifest roster compares fields and needs no toolkit; the byte-exact half is a regenerate-and-diff step in the CI `check` job, which also covers both native manifests.
4. **Engine drift** (`scripts/gen-engine.mjs --check`) - the shared applicator engine copy is byte-identical.
5. **Recipe-command drift** (`scripts/gen-recipe-commands.mjs --check`) - every `commands/think-<recipe>.md`, and each allowlisted recipe's `agents/think-<recipe>.md` subagent, is regenerated byte-identically from its `_workflows/` source, so a hand-edited recipe command or subagent cannot drift from the chain it claims to run.
6. **AGENTS.md drift** (`scripts/gen-agents.mjs --check`) - the Skills + Recipes tables in the agent guide are in sync with the catalog.
7. **Counts** (`scripts/check-counts.mjs`) - the four hand-authored count surfaces in `README.md` match the registry, every shipped skill's `metadata.family` is a valid slug, and the conformance claim on every current page agrees with `library.json` and `askit.config.json`.
8. **Example coverage** (`scripts/check-example-coverage.mjs`) - every shipped skill has a worked example or a grandfathered baseline entry; the grandfather set can only shrink.
9. **Catalog drift** (`scripts/gen-catalog.mjs --check`) - the machine-readable agent-discovery surface (`llms.txt`, `llms-full.txt`, `catalog.json`, `evaluated.json`) is byte-identical to a fresh generation. The generator also fails when a registry row has a Framework Library page that `scripts/route-manifest.txt` does not list, because such a row would be published with no link.
10. **Contested-lens contract** (`scripts/check-contested.mjs`) - every `caveatFirst` registry entry leads with its evidence caveat on every surface, and the marker agrees across the registry, SKILL.md frontmatter, and `skill.meta.yml`.
11. **Mermaid validity** (`scripts/check-mermaid.mjs`) - every mermaid block in repo docs and committed site content is syntactically valid.
12. **Canonical links** (`scripts/check-canonical-links.mjs`) - every internal link in repo docs resolves without redirect hops.
13. **Repo-markdown links** (`scripts/check-repo-links.mjs`) - every relative link in repo-facing markdown resolves to a file or anchor that exists.
14. **Changelog consistency** (`scripts/check-changelog.mjs`) - `CHANGELOG.md` and `RELEASE-NOTES.md` agree on the most recent version, and no version block repeats a Keep a Changelog change type.
15. **Eval-results pairing + shape check** (`scripts/check-eval-results.mjs`) - every behavioral-eval scorecard under `docs/internal/eval-results/` is a paired `.md` + `.json` with a valid totals contract. A scorecard dated 2026-10-14 or later must also record `provenance.model`, `modelTier` and `casesSha`: which model and which case set produced it. Older scorecards carry none and stay valid.

The gate combines the toolkit's rules with the repo's own layers:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#eef2ff','primaryBorderColor':'#c7d2fe','lineColor':'#6366f1'}}}%%
flowchart TD
  pr["PR / push to main"]:::trig --> gate["scripts/check.mjs<br/>(the single required gate)"]:::gate
  gate --> L1["Layer 1 Structural<br/>toolkit evaluate.mjs: core rules and chosen house rules"]:::tk
  gate --> L210["Layers 2-10 repo invariants<br/>eval-cases, registry, engine, recipe-commands, AGENTS,<br/>counts, example-coverage, catalog, contested"]:::repo
  gate --> L1115["Layers 11-15 the v0.12.0+ guards<br/>mermaid, canonical-link, repo-links, changelog, eval-pairing"]:::repo
  build["site build (PR + deploy)"]:::trig --> guards["3 build-time guards<br/>rendered-links, route-parity, generated-mermaid"]:::bld
  classDef trig fill:#dcfce7,stroke:#86efac,color:#166534;
  classDef gate fill:#ddd6fe,stroke:#a78bfa,color:#4c1d95;
  classDef tk fill:#fef9c3,stroke:#fde047,color:#854d0e;
  classDef repo fill:#eef2ff,stroke:#c7d2fe,color:#3730a3;
  classDef bld fill:#e0f2fe,stroke:#7dd3fc,color:#075985;
```

**Layer 1 and the other fourteen answer different questions.** Layer 1 runs the toolkit's rules and asks "is this plugin well formed, and does everything it names exist?" Layers 2-15 are guards written for this repo. They ask "is this specific repo internally consistent?" and enforce invariants (registry integrity, count drift, changelog consistency, link health, scorecard pairing) that the toolkit does not know about and that would otherwise need human review on every PR.

## See also

- [`docs/architecture.md`](architecture.md) - how the skills become the generated docs site, and the full conformance-gate description.
- [`docs/contributing.md`](contributing.md) - the selection bar and authoring loop for new skills.
- [agent-skills-toolkit / STANDARD.md](https://github.com/product-on-purpose/agent-skills-toolkit/blob/main/STANDARD.md) - the full Standard.
