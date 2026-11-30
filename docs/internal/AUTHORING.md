# Authoring a skill - the repeatable loop

This is the lean, self-executing process for adding a skill to `thinking-framework-skills`. It is reverse-engineered from the first shipped skill (`think-premortem`), which is the reference example. Follow it per skill; do not re-design it.

The discipline: **ship one complete skill at a time, validated, before starting the next.** WIP = 1. The [BACKLOG](release-plans/plan_v0.1.0/BACKLOG.md) always names the single "Now" skill.

---

## Conventions (the contract every skill meets)

**Naming**
- Installable skill `name` = directory name = `think-<method>` (the `think-` prefix avoids cross-plugin collisions and is declared as `prefix` in `library.json`).
- Canonical `metadata.id` = `thinking-framework-skills.<method>` (no `think-` in the id; the namespace already conveys the library).
- `<method>` is the bare, descriptive, kebab-case method name (mechanism over trademark, e.g. `premortem`, `problem-restatement`, `parallel-perspectives-review`).

**The four commitments (what makes a skill best-in-class here)**
1. **Mechanism over ritual** - implement the durable cognitive move, named descriptively, not a brand.
2. **Honest evidence grading** - every skill carries an `evidence-tier` and an `evidence/dossier.md` that states what the research does and does NOT support, and flags evidence transferred from human studies (not AI-validated). No laundered statistics.
3. **Artifact, not prose** - every skill emits a named, structured, reusable artifact (risk register, option matrix, assumption ledger, perspective review).
4. **Explicit "When NOT to Use"** - every skill states where it misleads, to guard against cargo-cult execution.

**Deferred checks in a dossier.** Do not write a note that defers a check until "before any public claim". Check the figure now, against a fetched source, and say so with a date ("checked against the abstract on 2026-10-17"). The gate counts the notes that remain (`check-registry.mjs` section 12; the rule is in `scripts/lib/confirm-notes-lib.mjs`) and fails if the count rises above `docs/internal/confirm-note-count.txt`. When you resolve one, rewrite it as a dated check, add or update a `| **Reviewed** | YYYY-MM-DD |` row in the dossier's metadata table, and lower the baseline by one in the same edit.

**Evidence tiers:** S strong, M moderate, P practitioner, V vendor, A anecdotal, C conceptually plausible, X poor/contradictory. Grade honestly; "P, useful anyway, here is when not to use it" is more trustworthy than a dressed-up "S".

**Skill anatomy** (mirror `skills/think-premortem/`):
```
skills/think-<method>/
  SKILL.md                 # procedure + frontmatter; what the agent reads
  references/TEMPLATE.md   # the artifact structure
  references/EXAMPLE.md    # a worked example (use the shared Northwind scenario)
  evidence/dossier.md      # graded evidence; the single source of truth
  skill.meta.yml           # rich sidecar (scaffolds at status: draft; promote on ship, see step 7)
```

**Shared example scenario (for cross-skill coherence):** use **Northwind**, a B2B SaaS weighing a self-serve free-tier launch, as the recurring scenario across `EXAMPLE.md` files where it fits, so the library reads as one product (a lightweight version of pm-skills' "threads").

---

## The per-skill loop

1. **Pick the "Now" skill** from the [BACKLOG](release-plans/plan_v0.1.0/BACKLOG.md). One at a time.
2. **Gather evidence** for that method from the discovery corpus (private, at `_local/initial-discovery/`; [the research README](research/README.md) says where its backup is and why it stays uncommitted): lineage, evidence tier, what the evidence does/does-not show, failure modes, citations. Be honest; flag transferred evidence.
3. **Scaffold** from the template: copy `templates/skill/` to `skills/think-<method>/`.
4. **Write `evidence/dossier.md` FIRST** (the source of truth). Everything else derives from it.
5. **Write `SKILL.md`** from the dossier: `think-<method>` name (must match the directory), a description that leads with an action verb + a "Use when ..." trigger clause (under 1024 chars, no first person - it is the activation trigger), the four commitments, a bounded procedure, and a quality checklist drawn from the dossier's failure modes.
   - **Keep a "Not for X" clause where X is a neighbouring skill's territory,** including when you shorten a description. In the 2026-11-04 tiered-description runs, dropping "Not a criteria-weighted option matrix" from `think-pairwise-comparison` produced the same new false fire on `c499` in both pairs (medium confidence: the flip repeated, and the cause is inferred). The clause costs always-loaded characters, so write it for a real boundary between two skills. Do not write one to match a particular eval prompt, for the same reason [`AGENTS.md`](../../AGENTS.md) gives about "Should NOT trigger" bullets.
6. **Write `references/TEMPLATE.md` and `references/EXAMPLE.md`** (the artifact structure, and a worked example on the Northwind scenario).
7. **Fill `skill.meta.yml`** (id, family, relationships, failure modes) from the dossier.

   **Lifecycle fields, and the one rule the gate enforces.** `identity.status` is the *skill's* lifecycle and `identity.maturity` is its *measurement* state; do not conflate them, and do not use either to describe how settled the sidecar schema is (that belongs in the header comment). Scaffold at `status: draft` / `maturity: alpha`, promote to `status: active` when the skill ships, and to `maturity: measured` once both `quality.*_eval_status` fields read `measured-*`. A skill stays `alpha` until BOTH halves are measured. The meta-skills are the worked example: since 2026-09-10 three read `maturity: measured` (trigger by the skill-selection eval, output by the meta-skills output eval), while `think-research-framework` stays `alpha` on a measured trigger and an unmeasured output half - a shipped skill is not entitled to `measured` because most of its evidence is in. Gate layer 3 enforces both rules (`scripts/lib/lifecycle-lib.mjs`), so a shipped skill cannot ship calling itself a draft.

   **Component `version` is intentionally frozen at `0.1.0`** in both `library.json` and the sidecar, and reserved for future per-component compatibility signalling. The library-level version in `library.json` carries all semver meaning today. Do not bump component versions per release; there is no consumer for it, and a per-skill bump ritual would be manual upkeep with no reader.
8. **Register** the skill in both sources of truth. Add the component to `library.json` (`name: think-<method>`, `path: skills/think-<method>/SKILL.md`), and add or update its entry in `frameworks/registry.mjs` (`status: 'shipped'`, the governing `tier`, `family`, `verdict`, `reasoning`, and - for a branded method - `attribution` + `trademark`). Then regenerate **every** generated view, not just the first two. Omitting one is the most common way a new skill fails the gate on a layer whose name means nothing to you yet:

   ```
   npm run gen:registry          # catalog + why-not views
   npm run gen:recommendable     # the advisor corpus
   npm run gen:catalog           # catalog.json, evaluated.json, llms.txt, llms-full.txt
   npm run gen:recipe-commands   # one command per recipe, plus the recipe subagents (only if you touched _workflows/)
   node scripts/gen-agents.mjs   # the AGENTS.md roster tables
   ```

   CI enforces shipped-entry <-> skill-dir parity both ways and tier consistency, so a skill without a matching entry (or a tier that disagrees with the SKILL.md `evidence-tier`) fails the gate. Each generator also takes `--check`, which is exactly what CI runs; if you are unsure whether you missed one, run the gate rather than guessing.
9. **Validate to zero errors at the conformance gate:**
   ```
   node scripts/check.mjs        # advanced tier at Standard 0.8, 0 errors (a three-figure count of non-gating warnings is expected; docs/conformance.md has the number)
   npm test                      # the node --test suites
   ```
   The gate resolves the `agent-skills-toolkit` at the CI-pinned ref (clone it next to this repo, or as a `.agent-skills-toolkit` worktree). Require `advanced` and `0 error(s)` across every layer. Do **not** require zero warnings: post-0.8 documentation rules are held at `warn` by the declared-version ceiling and the seven caveat-first lenses each carry a `U5`, so a green run is a three-figure warning count. Errors gate; warnings do not. For a site-affecting change also run `npm --prefix site run build` and the link/route guards (`scripts/check-rendered-links.mjs`, `scripts/check-route-parity.mjs`). Fix anything flagged.
10. **Commit** on a branch, open a PR, merge. Then record the method as `shipped` in the registry status (the catalog/roadmap is the generated view of it).

> **Vetting a candidate first.** Rather than research a method by hand, run the `think-research-framework` engine (the `/think-research-framework` command, or its subagent): it grades the evidence conservatively, proves distinctness against the catalog, drafts the dossier to `frameworks/_proposed/<slug>/`, and prints a schema-valid proposed registry entry. It never writes the registry - you admit the entry, then build the skill with the loop above. Note the **frameworks vs tools** split: a graded thinking method gets a registry entry and ships under `/frameworks/`; a meta-skill (router/applicator like the advisor, top3, random-frameworks, or the engine itself) gets NO registry entry, is added to the `META_SKILLS` set in `check-registry.mjs` + `gen-recommendable.mjs`, and renders under `/tools/`.

---

## The files: source of truth and generated artifacts

`library.json` (repo root) is the **hand-authored source of truth** for the library: the
plugin identity (name, version, description, license, keywords), the build/distribution
settings (the `standard` version, `tier`, the `think-` install `prefix`, the `agent-targets`),
and the roster - `components.skills`, each entry wiring a `name` to its `SKILL.md` `path`.
Edit it directly when you add, rename, retire, or re-grade a skill (the per-skill loop above,
step 8). A stale or wrong entry here silently drops a skill from the docs site and the
generated manifests even though its files still exist on disk, so keep it in lockstep with
`skills/`.

There is a **second hand-authored source of truth**: `frameworks/registry.mjs`, the catalog of
every evaluated method (shipped or not) with its evidence tier, status, verdict, and reasoning
(see [architecture](../architecture.md)). Edit it when you add, re-grade, fold, or retire a
method; CI cross-checks it against the skills (shipped entry <-> skill dir, tier consistency).

Everything below is **generated from `library.json` + `frameworks/registry.mjs`** (plus the
skills' own files). Do not hand-edit any of it: edit the source and regenerate, or the next
generation overwrites the change and drifts from the source of truth.

| Generated artifact | Produced by | What it is |
|---|---|---|
| `manifest.generated.json` | agent-skills-toolkit `gen-manifest` | The resolved, denormalized roster (each skill's and command's name, path, full description) a tool can read in one shot; the skill-selection eval reads its roster from it. It omits a `license` field; the root `LICENSE` (Apache-2.0) is authoritative. Drift-checked twice: `check-registry` section 11 compares fields locally, and CI regenerates and diffs the bytes. Regenerate after any skill or command description edit, and at every version bump: `node .agent-skills-toolkit/scripts/generators/gen-manifest.mjs . --write --target=all`. |
| `.claude-plugin/plugin.json` | agent-skills-toolkit `gen-manifest` | The Claude Code plugin manifest (identity only; skills are auto-discovered). The marketplace install entry point. |
| `.codex-plugin/plugin.json` | agent-skills-toolkit `gen-manifest` | The Codex CLI manifest; adds `skills: "./skills/"` and an `interface` block. |
| `skills/think-framework-advisor/references/recommendable.{json,md}` | `scripts/gen-recommendable.mjs` | The advisor's name-safety set + enrichment (anti-triggers, when-not, overlaps). CI runs `--check`, so a forgotten regenerate fails the build instead of shipping an advisor that names a nonexistent skill. Meta-skills (tools) are excluded. |
| `docs/internal/research/framework-catalog.md`, `site/.../about/why-not.md` | `scripts/gen-registry.mjs` | Generated *views* of `frameworks/registry.mjs`: the catalog family tables (between markers; narrative preserved) and the public why-not index. `--check` byte-compares. |
| `INDEX.md` | agent-skills-toolkit `gen-index` | The repo-root index of components (regenerated at release time with the manifests). |
| `skills/think-random-frameworks/references/engine.md` | `scripts/gen-engine.mjs` | The byte-identical copy of the shared applicator engine authored in `think-top3`. `--check` is a layer of the gate. |
| `commands/think-<recipe>.md` (all nine) and `agents/think-<recipe>.md` (the allowlisted two) | `scripts/gen-recipe-commands.mjs` | Every runnable surface of a recipe, generated from its `_workflows/` source so the chain exists once. `--check` is a layer of the gate and also flags a generated agent whose recipe left the allowlist. |
| `site/src/content/docs/{frameworks,tools,families,recipes,evidence,library,explore}/` | `scripts/gen-site.mjs` | The Starlight docs pages - a generated *view* of the skills + registry (frameworks, the `/tools/` meta-skills, the Framework Library, lenses, map, chooser). Gitignored and rebuilt each build. |

The generator scripts (`scripts/gen-site.mjs`, `scripts/gen-recommendable.mjs`,
`scripts/gen-registry.mjs`, `scripts/gen-engine.mjs`) document their own what / why / usage in
their file headers; read those rather than a per-file sidecar.

---

## Reasoning subagents: when a recipe becomes one

A subagent earns its place when the caller wants **the deliverable without the derivation**: running the thing inline would fill the conversation with working the caller will never read again. That is a property of the caller's need, not of how much a skill reads, and in this library it points at **recipes, not skills** - a single skill is situation-in, artifact-out and cheap to run inline, while a recipe drops every intermediate artifact into the caller's context when the caller wants the last one. Evidence: [`experiments/2026-09-15-subagent-suitability-inventory.md`](experiments/2026-09-15-subagent-suitability-inventory.md).

A recipe qualifies only if all of these hold:

1. **The chain finishes in one sitting.** Every numbered step names a skill. A step that happens in the world (`think-pdca-a3`'s "Do - run the change in the world") cannot be spanned by a delegate that returns once. Enforced: `renderAgent` throws on it.
2. **The composite artifact stands alone.** The recipe's "Composite artifact:" line names something the caller acts on without the intermediates. Enforced: no parsable line, no agent.
3. **There is a reason beyond size.** Length is a tie-break at most. `think-stress-test-decision` qualifies as the only 4-step chain; `think-audit-reasoning` qualifies because an auditor that shares the caller's context shares the assumptions it is meant to check.

To add one: put the name and its rationale in `SUBAGENT_RECIPES` (`scripts/lib/recipe-agent-lib.mjs`), run `npm run gen:recipe-commands`, declare it in `library.json` `components.subagents`, and regenerate `INDEX.md` (the toolkit's `gen-index`). Never hand-edit a generated agent. The spec caps the set at 2 to 3; the test suite asserts it.

Sidecars once carried a per-skill `execution.subagent_suitable` field. It predated this criterion and selected nothing, so it was removed on 2026-10-15. Do not reintroduce a per-skill flag for this: the rule's unit is a recipe, and recipes have no sidecar.

---

## Set-aside material: hand it to a fresh context (2026-10-20)

A skill's procedure sometimes tells the agent to set material aside for a later judgment: an anchor, a prior estimate, an opinion, its own draft, a first framing, a favoured option. That later judgment must be free of the set-aside material. Where the host allows it, hand that judgment to a fresh context, a subagent or a separate pass, that never saw the material. An instruction to the same context to ignore it is weaker than genuine separation. Where no fresh context is available, keep the instruction to ignore, and say so in the skill's own voice.

Three results support this, checked first-hand on 2026-10-19. See [`research/2026-10-19-wave4-external-research.md`](research/2026-10-19-wave4-external-research.md), "First-hand checks."

- **System 2 Attention** (Weston and Sukhbaatar, 2023, arXiv 2311.11829). On LLaMA-2-70B-chat, the original distractor prompt reached 62.8 percent accuracy and an instruction to ignore the distracting text reached 71.7 percent. A separate rewrite pass that never saw the distracting text reached 80.3 percent.
- **SimToM** (Wilf et al., 2024, ACL, arXiv 2311.10227). On ToMI's false-belief questions with GPT-3.5-turbo, a single combined prompt reached 58.75 and a separate perspective-taking pass reached 81.0. Those are false-belief-subset scores; on all ToMI questions the two reached 67.5 and 72.8 (Table 2, re-read 2026-11-30).
- **People**, not agents, show the same gap. Instructions to disregard evidence do not remove its influence (Steblay, Hosch, Culhane and McWethy, 2006, *Law and Human Behavior* 30(4):469-492, a meta-analysis of 48 studies).

Applied 2026-10-20 to four skills: `think-brainwriting`, `think-veil-of-ignorance-reasoning`, `think-after-action-review`, and `think-reference-class-forecasting`. Applied 2026-11-03 to the two skills left as a follow-up, because another agent was editing both on 2026-10-20: `think-red-team-light` (step 2, where the critic would otherwise attack a thesis it argued for) and `think-parallel-perspectives-review` (step 3, one subagent per lens).

---

## Guardrails (do not reproduce the stall)

- A working session is not "done" unless it changed a file under `skills/` or committed product. Design-only sessions end by naming the single next build action, not a new decision.
- Reject any proposal to add a meta-skill pipeline, schema enforcement, catalog generators, CI, or more governance until a concrete pain from a shipped skill demands it. The template + this loop + the evaluator are the whole system for now. (Realized exception, 2026-06-01: `think-framework-advisor` is a router whose one unforgivable failure is naming a skill that does not exist, so it ships with `scripts/gen-recommendable.mjs` - a tiny, single-purpose generator that derives the valid-name set from `library.json` + frontmatter. That is the "concrete pain demanded it" bar being met, not a general license to add generators.)
- Open questions (license confirmation, MVP weighting, the Silver climb, going public) are parallel/later, never gates on the next skill.

---

## Windows note

If you write any helper script, pass explicit UTF-8 encoding. The default cp1252 will silently corrupt content. Prefer no scripts; the loop above needs none beyond the evaluator.
