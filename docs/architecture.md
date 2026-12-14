---
title: "Architecture"
description: "Explains the two sources of truth and the generated pipeline built from them, for a contributor changing the registry, skills, or build scripts"
audience: engineer
level: advanced
doc-role: architecture-overview
---

# Architecture

How this repo is built. The short version: there are two coordinated sources of truth - the **registry** (every thinking method the library has evaluated, with its verdict and grade) and the **skills** (the methods that actually shipped) - and everything else (the catalog, the advisor's corpus, the docs site, the plugin manifests) is a pure function of them, regenerated on every build and drift-checked in CI so it can never silently diverge.

## The two sources of truth

**1. The registry: every method we have judged.** `frameworks/registry.mjs` is the single source of truth for the *catalog* - all 166 thinking methods the library has evaluated, shipped or not. Each entry carries `slug`, `name`, `family`, evidence `tier`, `status`, `verdict`, `reasoning`, an optional `foldInto` target, an optional `dossierPath`, `preliminary: true` while a research-wave admission waits for the research engine to vet it, and - for branded methods - `attribution` + `trademark`. It is a zero-dependency ES data module (the repo's scripts are zero-dep and Node ships no YAML parser), validated against a committed JSON Schema, `frameworks/registry.schema.json`. The registry is where "we considered X and folded it into Y" lives, so a rejected method is a recorded decision, not an oversight.

**2. The skills: the methods that shipped.** Each shipped framework lives in `skills/think-<method>/` and is self-contained:

- `SKILL.md` - the agent-executable mechanism, with frontmatter (name, description, metadata: id, family, evidence-tier) and the numbered procedure.
- `evidence/dossier.md` - the graded sources and the honest "what the research does and does not show" note.
- `references/EXAMPLE.md` - a full worked run on the shared scenario, plus a `TEMPLATE.md` for the artifact.
- `skill.meta.yml` - the routing sidecar (primary artifact type, problem contexts, thinking modes).
- `eval/cases.md` - the trigger / anti-trigger / output-check cases for the skill.

The two are bound together in CI: every `status: shipped` registry entry must have a matching `skills/think-<slug>/` directory (both directions), and each shipped entry's governing `tier` must be one of the grades in its skill's `evidence-tier` - so the catalog grade can never drift from the grade the advisor and the site publish.

There are **66 shipped frameworks** across **12 cognitive-operation families** (59 core, plus 7 contested lenses), plus **9 recipes** (composable chains) under `_workflows/` with their prose in `recipes/`. `library.json` is the manifest that lists every skill component, its path, and its version. Skills install with a `think-` prefix and carry IDs of the form `thinking-framework-skills.<method>`.

A **contested lens** is a famous-but-weak framework (graded X/C/P) the library ships *caveat-first*: the deficiency leads the SKILL.md and the artifact, the advisor never auto-recommends it (`recommendation_policy: explicit_request_only`), and a `caveatFirst` + `posture` marker in `frameworks/registry.mjs` is enforced by `scripts/check-contested.mjs`. Two postures: `run_caveat_first` (lead with the deficiency, then still produce the weak artifact) and `warn_redirect` (own the famous name, warn, and route to an evidence-based alternative without reproducing the discredited artifact).

The registry and shipped skills maintain a bidirectional integrity contract:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#eef2ff','primaryBorderColor':'#c7d2fe','lineColor':'#6366f1'}}}%%
flowchart LR
  reg["registry entry<br/>status: shipped<br/>(tier, family, verdict)"]:::reg
  skl["skills/think-SLUG/<br/>SKILL.md (evidence-tier)"]:::skl
  reg <-->|"must match, both directions<br/>(CI fails on either orphan)"| skl
  reg -. "governing tier is one of<br/>the SKILL.md evidence-tiers" .-> skl
  classDef reg fill:#eef2ff,stroke:#c7d2fe,color:#3730a3;
  classDef skl fill:#e0f2fe,stroke:#7dd3fc,color:#075985;
```

### Metadata sourcing: cross-check, not full generation (registry follow-up #2, resolved: keep)

The advisor's `recommendable.{json,md}` and the site framework pages derive each skill's tier / family / description from its `SKILL.md` (and `skill.meta.yml`), and the registry **cross-checks** that the shipped-slug set matches and that each shipped entry's governing tier is one of the grades in its `SKILL.md` evidence-tier. That cross-check closes the drift loop without making the registry the literal source of those surfaces. The stronger move - *generating* the advisor/site metadata from the registry so there is one byte-level source - is deliberately **not** taken: the registry stores a single governing grade, so generating `recommendable.json` from it would lose the per-skill compound grade (e.g. `M/P`) unless the registry schema grew to store it, and the cross-check already prevents divergence. The decision is to keep the per-skill source plus the registry cross-check.

### Two family taxonomies, kept separate by design (registry follow-up #3, resolved: documented mapping)

There are two family taxonomies, cut for different jobs, and they are deliberately **not** 1:1:

- The registry's **13-family catalog universe** (`frameworks/registry.mjs` `family`): the research/evaluation taxonomy over all 166 methods, shipped or not. Two of the 13 (`facilitation-and-group-structures`, `self-and-team-awareness`) have no shipped skills - they exist to classify documented-only methods (group facilitation, person/team instruments).
- The coarser **12-slug skill taxonomy** (`SKILL.md` `metadata.family`): the user-facing grouping the README catalog sections and the Astro `families/` pages use.

They crisscross (they are not just a coarsening): the catalog merges synthesis and reasoning-clarity into one family while the skill taxonomy splits them, and `reasoning-clarity` (skill) draws from two catalog families. `scripts/check-counts.mjs` validates that every skill's `metadata.family` is one of the 12 canonical slugs (a typo guard) but deliberately enforces no registry-to-skill family match, because unifying them would reshuffle user-facing groupings for no correctness gain. The mapping (dominant target per catalog family; cross-family cases noted):

| Registry catalog family | Skill `metadata.family` | Note |
|---|---|---|
| perspective-shifting-and-multi-lens | perspective-and-multi-lens | a few methods group under assumption-and-belief-challenge |
| divergent-ideation-and-idea-expansion | divergent-ideation | |
| problem-framing-and-reframing | problem-framing | |
| assumption-and-belief-challenge | assumption-and-belief-challenge | some methods group under reasoning-clarity or decision-and-option-evaluation |
| risk-failure-and-resilience | risk-and-resilience | |
| systems-and-consequences | systems-and-consequences | |
| decision-and-option-evaluation | decision-and-option-evaluation | one method (the decision journal) groups under meta-thinking-and-reflection |
| strategy-and-opportunity | strategy-and-opportunity | |
| synthesis-and-reasoning-clarity | synthesis + reasoning-clarity | the catalog merges these; the skill taxonomy splits them |
| facilitation-and-group-structures | (none shipped) | catalog-only |
| meta-thinking-and-reflection | meta-thinking-and-reflection | |
| self-and-team-awareness | (none shipped) | catalog-only |
| ethics-values-deliberation | ethics-values-deliberation | |

## Frameworks vs. tools (meta-skills)

Not every skill is a graded thinking method. Four skills are **tools** (meta-skills) - they operate *over* the library rather than being one of its methods:

| Tool | Role |
|---|---|
| `think-framework-advisor` | Router: describe a situation, get a prioritized Thinking Plan of which frameworks to run. |
| `think-top3` | Applicator: rank the most relevant frameworks, apply the top three, cross-synthesize. |
| `think-random-frameworks` | Applicator: draw three frameworks at random to break fixation. |
| `think-research-framework` | Research engine: grade a candidate method and propose a registry entry (see below). |

The discriminator is the registry itself: **a skill dir with no registry entry is a tool.** Tools are exempt from the registry's shipped-entry checks (the `META_SKILLS` exemption in `scripts/check-registry.mjs` and `scripts/gen-recommendable.mjs`), they are excluded from the advisor's recommendable corpus (a router must not recommend itself), and on the docs site they render under `/tools/` - with no evidence-tier badge and no domain, because they are not graded methods. Any evidence grade a tool carries (for example the advisor's routing grade) is about the tool's own behavior, not a framework grade.

The `META_SKILLS` exemption is narrow, and deliberately so: it covers the checks that ask "does this skill have a registry entry", not every check in the file. The lifecycle-truth section scopes itself to skill *directories* precisely so tools are included - they ship just as hard as frameworks, and before that section existed they were the easiest place for a stale lifecycle field to hide. A tool that is shipped but has never been through the behavioral eval says so honestly: `status: active` with `maturity: alpha`. Since 2026-09-10 three of the four tools (`think-framework-advisor`, `think-top3`, `think-random-frameworks`) have been through both halves and read `maturity: measured`; `think-research-framework` remains `alpha` because its output half is not measurable by the generic produce-then-judge harness - it dispatches to a subagent with web search rather than emitting an artifact inline.

## The generated-view principle: no second store

Nothing about a method is hand-duplicated. Every downstream surface is regenerated from the two sources and a `--check` mode byte-compares the committed output against a fresh generation, so a forgotten regenerate fails CI instead of shipping drift.

| Generator | Reads | Emits (all drift-checked) |
|---|---|---|
| `scripts/gen-registry.mjs` | the registry | the `framework-catalog.md` family tables + the public `about/why-not.md` index |
| `scripts/gen-recommendable.mjs` | the skills + recipes | the advisor's `recommendable.{json,md}` corpus (names, tiers, anti-triggers, when-not, overlaps); the registry cross-checks this corpus rather than feeding it |
| `scripts/gen-site.mjs` | the skills + registry + recipes + intros | the Starlight site (frameworks, tools, families, recipes, library, explore lenses, map, chooser, bibliography) |
| `scripts/gen-catalog.mjs` | the registry + skills + recipes + subagents (`agents/*.md`) | the machine-readable agent-discovery surface served at the site root: `site/public/{llms.txt, llms-full.txt, catalog.json, evaluated.json}` |
| `scripts/gen-engine.mjs` | the shared applicator engine | the byte-identical copy of `engine.md` in `think-random-frameworks` |
| `scripts/gen-agents.mjs` | the registry + skills + `_workflows/` | the `AGENTS.md` Skills + Recipes tables (the contributor/agent guide) |
| agent-skills-toolkit `gen-manifest` / `gen-index` | `library.json` | the native plugin manifests + `INDEX.md` |

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#eef2ff','primaryBorderColor':'#c7d2fe','lineColor':'#6366f1'}}}%%
graph LR
  reg["frameworks/registry.mjs<br/>(the catalog: 166 methods)"]:::source
  skl["skills/ + library.json + _workflows/<br/>(the 66 shipped + 4 tools + 9 recipes)"]:::source
  gen["gen-registry · gen-recommendable · gen-site · gen-catalog<br/>gen-engine · gen-agents · gen-manifest"]:::build
  views["catalog · why-not · advisor corpus<br/>Starlight site · plugin manifests · INDEX"]:::site
  pages["GitHub Pages + marketplace"]:::deploy
  reg --> gen
  skl --> gen
  gen --> views --> pages
  classDef source fill:#eef2ff,stroke:#c7d2fe,color:#3730a3;
  classDef build fill:#ddd6fe,stroke:#a78bfa,color:#4c1d95;
  classDef site fill:#e0f2fe,stroke:#7dd3fc,color:#075985;
  classDef deploy fill:#dcfce7,stroke:#86efac,color:#166534;
```

Every generated page carries a do-not-hand-edit banner, and the site output is gitignored: you edit the source and regenerate, never the page.

## The conformance gate

`scripts/check.mjs` is the single required gate (a status check on `main`); CI runs it on every PR. It runs fifteen layers in order, and any failure is a red build:

1. **Structural** - the `agent-skills-toolkit` validators (`evaluate.mjs`), pinned to a known-good ref, asserting the plugin meets the `advanced` tier with 0 errors. It also carries a three-figure count of non-gating warnings: post-0.8 documentation rules held at `warn` by the declared-version ceiling, plus seven `U5` description-quality findings on the contested lenses. `docs/conformance.md` states the current number, its breakdown, and its provenance - deliberately in one place, because a count copied onto three pages goes stale on two of them.
2. **Eval cases** (`scripts/eval-cases.mjs`) - every `skills/*/eval/cases.md` is well-formed and name-safe (no case may reference a framework that does not exist).
3. **Registry** (`scripts/check-registry.mjs`) - schema validation, generated-view drift, referential integrity (shipped <-> skill dir, fold targets resolve to a shipped skill, dossier paths and source URLs resolve), completeness, the IP/attribution lint, eval-coupling, tier consistency, the registry <-> advisor recommendable cross-check, lifecycle-metadata truth (every skill directory on disk carries `identity.status: active`, and a skill whose two `quality.*_eval_status` stamps both read `measured-*` carries `maturity: measured`), the workflows mirror (every `_workflows/*.md` is declared in `library.json` `components.workflows` and every declared workflow exists on disk), and the manifest roster (`manifest.generated.json` names every on-disk skill and command with its current path, description and `maps-to`, and carries `library.json`'s name, version, tier and standard), and the confirm-note ratchet (unresolved "confirm ... before a public claim" notes in the dossiers may not grow past `docs/internal/confirm-note-count.txt`, and a resolved one lowers it). All four rule sets live in pure libs (`scripts/lib/lifecycle-lib.mjs`, `scripts/lib/workflow-mirror-lib.mjs`, `scripts/lib/manifest-roster-lib.mjs`, `scripts/lib/confirm-notes-lib.mjs`) so they are unit-tested directly rather than only exercised against the real tree. The manifest roster is the field-level half of the manifest guard; CI's `check` job adds the byte-exact half by regenerating all three manifests with the toolkit's `gen-manifest` and failing on any `git diff`.

   The workflows mirror deliberately duplicates a check the toolkit also makes (ADR 0047, `S3`). The toolkit's version is capped at `warn` until a consumer pins Standard 0.15, and this repo pins 0.17, so without the local copy nine undeclared recipes would have gone on shipping invisibly for however long the pin holds.
4. **Engine drift** (`scripts/gen-engine.mjs --check`) - the shared applicator engine copy is in sync.
5. **Recipe-command drift** (`scripts/gen-recipe-commands.mjs --check`) - each of the nine recipes ships a generated `commands/think-<recipe>.md` that carries the chain verbatim, and the two allowlisted recipes also ship a generated subagent (`agents/think-<recipe>.md`) that preloads exactly the chain's skills; this layer regenerates both and fails on any byte of drift, or on a generated subagent whose recipe left the allowlist, so neither surface a user invokes can quietly diverge from the recipe it is named for.
6. **AGENTS.md drift** (`scripts/gen-agents.mjs --check`) - the generated Skills + Recipes tables in the contributor/agent guide are in sync with the catalog, so the agent-facing roster cannot silently fall behind.
7. **Counts** (`scripts/check-counts.mjs`) - the four hand-authored count surfaces in `README.md` (the badges, the lifecycle map, the catalog table headers, and the project-status table) match the registry / `_workflows/` / tools, every shipped skill's `metadata.family` is a valid skill-family slug, and every sentence naming the conformance tier, its medal or the declared Standard agrees with `library.json` (`scripts/lib/tier-claim-lib.mjs`). The README is the last hand-authored denormalization of catalog counts; this layer makes a stale count a red build instead of a late review catch.
8. **Example coverage** (`scripts/check-example-coverage.mjs`) - every shipped skill has a worked example (a Showcase appearance or a sample) or is grandfathered in `scripts/example-coverage-baseline.txt`; a newly shipped skill with no example reds the build, so the example layer cannot fall behind the catalog. The grandfather set can only shrink.
9. **Catalog drift** (`scripts/gen-catalog.mjs --check`) - the machine-readable agent-discovery surface (`llms.txt`, `llms-full.txt`, `catalog.json`, `evaluated.json`) is byte-identical to a fresh generation. The generator also fails when a registry row has a Framework Library page that `scripts/route-manifest.txt` does not list, because such a row would be published with no link.
10. **Contested-lens contract** (`scripts/check-contested.mjs`) - every contested lens (a `caveatFirst` registry entry) leads with its evidence caveat across `SKILL.md` / `TEMPLATE` / `EXAMPLE` / sample / eval-cases per its posture (`run_caveat_first` or `warn_redirect`), a branded lens carries its trademark attribution on every surface, and the marker agrees across the registry, the SKILL.md frontmatter, and the `skill.meta.yml` sidecar. The deterministic core is `scripts/lib/contested-lib.mjs` (unit-tested, both postures negative-tested).
11. **Mermaid validity** (`scripts/check-mermaid.mjs`) - every mermaid block in repo docs and committed site content is syntactically valid, so a broken diagram cannot silently ship.
12. **Canonical links** (`scripts/check-canonical-links.mjs`) - every internal link in the repo docs resolves without redirect hops, so stale paths surface immediately.
13. **Repo-markdown links** (`scripts/check-repo-links.mjs`) - every relative link in repo-facing markdown resolves to a file or anchor that actually exists.
14. **Changelog consistency** (`scripts/check-changelog.mjs`) - `CHANGELOG.md` and `RELEASE-NOTES.md` agree on the most recent version, so a version bump cannot update one file and forget the other, and no version block repeats a Keep a Changelog change type, so a run of PRs each prepending its own `### Added` block cannot accumulate unnoticed.
15. **Eval-results pairing + shape check** (`scripts/check-eval-results.mjs`) - every behavioral-eval scorecard under `docs/internal/eval-results/` is a paired `.md` + `.json` with a valid totals contract. A scorecard dated 2026-10-14 or later must also record `provenance.model`, `modelTier` and `casesSha` (see the Reproducibility section of `scripts/eval/README.md`); older scorecards carry none and stay valid.

The docs site adds three build-time guards run after `astro build` (family Astro site standard, clause 14.11): `scripts/check-mermaid.mjs` (generated-content mermaid validation), `scripts/check-rendered-links.mjs` (no browser-broken internal links), and `scripts/check-route-parity.mjs` (no silently dropped published route, against the committed `scripts/route-manifest.txt`).

## The research-framework engine: how the catalog grows

New entries are not hand-invented. The `think-research-framework` engine (a `think-`-prefixed command -> backing meta-skill -> subagent in `agents/`) researches a candidate method, grades it conservatively on the seven-tier model with real sources, assesses overlap against the shipped catalog (distinct only above the ~20% overlap ceiling, else fold / recipe / reject), drafts a learning dossier to a staging path (`frameworks/_proposed/<slug>/`), and prints a schema-valid proposed registry entry validated by `scripts/check-proposed-entry.mjs`. It **never writes the registry** - it gives a human an honest, sourced basis to decide. A person admits the entry by pasting it in and promoting the dossier. This is the controlled on-ramp that keeps "honest evidence grading, not breadth" enforceable as the catalog expands.

Candidates come from external research waves, and two maintainer tools prepare a wave. They are not gate layers, CI does not run them, and they write only to the gitignored `_local/`. `scripts/research-appendix.mjs` (`npm run research:appendix`) renders every registry method with its aliases and disposition, so the external tools do not propose a method the library already holds under another name. `scripts/sweep-crossref.mjs` (`npm run research:doi-sweep`) asks CrossRef about every cited DOI. It reports retractions, corrections and broken DOI references, and it keeps a DOI-shaped publisher page key apart from a broken DOI. It needs the network, so it cannot be a gate layer. The rules for both live in pure libs (`scripts/lib/research-appendix-lib.mjs`, `scripts/lib/doi-sweep-lib.mjs`) with unit tests. The procedure is in [`internal/research/README.md`](./internal/research/README.md).

## The hand-authored learning layer

The only hand-written content is the connective tissue the sources cannot generate: the learning layer under `site/src/content/docs/{start,learn,showcase,samples,about,explore}` (getting-started, the evidence model, how-to-read-a-page, the learning tracks, philosophy, FAQ, the interactive chooser, the Showcase of decisions worked end to end - including the cross-library tfs -> pm-skills threads - and the per-framework Samples shelf) and the per-family intros in `site/intros/families/`, which `gen-site.mjs` weaves into each domain page. The split is deliberate: generated content is reference, hand-authored content is teaching.

## Where this `docs/` folder fits

This `docs/` folder is the repo-browser and contributor layer - what you read when you are working in the repository rather than visiting the site. It covers how the library is built and how to add to it: this architecture overview (plus its deeper companion, [architecture internals](./explanation/architecture-internals.md), under [`docs/explanation/`](./explanation/)), the [contributing gate](./contributing.md), the [concepts vocabulary](./concepts.md), the [conformance tiers](./conformance.md), a hands-on walkthrough under [`docs/tutorials/`](./tutorials/), a goal-oriented recipe under [`docs/how-to/`](./how-to/), and - under [`internal/`](./internal/) - the [authoring loop](./internal/AUTHORING.md) and the [release process](./internal/release-process.md). The polished, reader-facing version of the same material lives on the [live docs site](https://thinking-framework-skills.productonpurpose.com/), generated from the same sources.
