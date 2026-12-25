# thinking-framework-skills - agent guide

An evidence-graded library of agent-executable thinking-method skills, for AI agents and the humans who work with them. The plugin installs as `thinking-framework-skills`. Skill IDs are namespaced `thinking-framework-skills.<method>`, and installable skill names carry a `think-` prefix (for example `think-premortem`) to avoid cross-plugin collisions. The library is independent and self-contained: never assume that a user has another skill library installed, and never send a user or a method to one.

## What makes a skill here different

Each skill is built around four commitments, not just a prompt:

1. **Mechanism over ritual.** The skill implements the durable cognitive move, named descriptively, not a trademarked brand.
2. **Honest evidence grading.** Every skill carries an evidence tier and an `evidence/dossier.md` that says what the research does and does not support, and flags where evidence is transferred from human studies rather than validated for AI use.
3. **Artifact, not prose.** Every skill emits a concrete, reusable artifact (a risk register, an option matrix, a perspective review).
4. **Explicit "When NOT to Use."** Each skill states where it misleads, to guard against cargo-cult execution.

The canonical statement of all four commitments is in [Philosophy](https://thinking-framework-skills.productonpurpose.com/about/philosophy/) on the docs site.

## Skills

<!-- BEGIN GENERATED SKILLS (scripts/gen-agents.mjs from frameworks/registry.mjs + skills/) - do not hand-edit below this line -->
| Skill | Family | Evidence | Artifact |
|---|---|---|---|
| [`think-analysis-of-competing-hypotheses`](skills/think-analysis-of-competing-hypotheses/SKILL.md) | assumption-and-belief-challenge | X | honest redirect brief |
| [`think-authentic-dissent`](skills/think-authentic-dissent/SKILL.md) | assumption-and-belief-challenge | **S** | dissent audit |
| [`think-consider-the-unknowns`](skills/think-consider-the-unknowns/SKILL.md) | assumption-and-belief-challenge | M | known unknowns ledger |
| [`think-draft-blind-verification`](skills/think-draft-blind-verification/SKILL.md) | assumption-and-belief-challenge | C | claim verification ledger |
| [`think-ladder-of-inference-check`](skills/think-ladder-of-inference-check/SKILL.md) | assumption-and-belief-challenge | P | reasoning trace |
| [`think-red-team-light`](skills/think-red-team-light/SKILL.md) | assumption-and-belief-challenge | M | adversarial critique |
| [`think-complexity-domain-sort`](skills/think-complexity-domain-sort/SKILL.md) | decision-and-option-evaluation | C | complexity domain sort with actions |
| [`think-decision-option-review`](skills/think-decision-option-review/SKILL.md) | decision-and-option-evaluation | P | option matrix |
| [`think-dialectical-bootstrapping`](skills/think-dialectical-bootstrapping/SKILL.md) | decision-and-option-evaluation | M | dialectical estimate |
| [`think-eisenhower-moscow-pareto`](skills/think-eisenhower-moscow-pareto/SKILL.md) | decision-and-option-evaluation | P | prioritization preset artifact |
| [`think-expected-value-decision-tree`](skills/think-expected-value-decision-tree/SKILL.md) | decision-and-option-evaluation | P | decision tree ev |
| [`think-fermi-estimation`](skills/think-fermi-estimation/SKILL.md) | decision-and-option-evaluation | M/P | fermi decomposition worksheet |
| [`think-interest-based-negotiation`](skills/think-interest-based-negotiation/SKILL.md) | decision-and-option-evaluation | P | negotiation preparation map |
| [`think-linear-model-aggregation`](skills/think-linear-model-aggregation/SKILL.md) | decision-and-option-evaluation | **S** | scoring model |
| [`think-minimax-regret`](skills/think-minimax-regret/SKILL.md) | decision-and-option-evaluation | P | regret matrix |
| [`think-objectives-first-alternative-generation`](skills/think-objectives-first-alternative-generation/SKILL.md) | decision-and-option-evaluation | P | objectives to alternatives sheet |
| [`think-one-way-vs-two-way-door`](skills/think-one-way-vs-two-way-door/SKILL.md) | decision-and-option-evaluation | P | reversibility classification |
| [`think-pairwise-comparison`](skills/think-pairwise-comparison/SKILL.md) | decision-and-option-evaluation | P | pairwise comparison matrix |
| [`think-what-would-have-to-be-true`](skills/think-what-would-have-to-be-true/SKILL.md) | decision-and-option-evaluation | P | assumption ledger |
| [`think-assumption-reversal`](skills/think-assumption-reversal/SKILL.md) | divergent-ideation | P | assumptions and reversals sheet |
| [`think-brainwriting`](skills/think-brainwriting/SKILL.md) | divergent-ideation | **S** | idea pool |
| [`think-far-analogy-ideation`](skills/think-far-analogy-ideation/SKILL.md) | divergent-ideation | **S** | far analogy transfer sheet |
| [`think-morphological-analysis`](skills/think-morphological-analysis/SKILL.md) | divergent-ideation | P | morphological field |
| [`think-question-burst`](skills/think-question-burst/SKILL.md) | divergent-ideation | P | ranked question set |
| [`think-scamper`](skills/think-scamper/SKILL.md) | divergent-ideation | P | scamper expansion sheet |
| [`think-ethical-matrix`](skills/think-ethical-matrix/SKILL.md) | ethics-values-deliberation | P | ethical matrix |
| [`think-reflective-equilibrium`](skills/think-reflective-equilibrium/SKILL.md) | ethics-values-deliberation | C | coherence set with revision ledger |
| [`think-speculative-harms-anti-goals`](skills/think-speculative-harms-anti-goals/SKILL.md) | ethics-values-deliberation | A | anti goals register |
| [`think-veil-of-ignorance-reasoning`](skills/think-veil-of-ignorance-reasoning/SKILL.md) | ethics-values-deliberation | M | veiled decision comparison |
| [`think-after-action-review`](skills/think-after-action-review/SKILL.md) | meta-thinking-and-reflection | **S** | after action review |
| [`think-belief-update-routine`](skills/think-belief-update-routine/SKILL.md) | meta-thinking-and-reflection | P | belief update ledger |
| [`think-decision-journal`](skills/think-decision-journal/SKILL.md) | meta-thinking-and-reflection | P | decision journal entry |
| [`think-interval-calibration-check`](skills/think-interval-calibration-check/SKILL.md) | meta-thinking-and-reflection | P | calibration scorecard |
| [`think-parallel-perspectives-review`](skills/think-parallel-perspectives-review/SKILL.md) | perspective-and-multi-lens | P | multi lens review |
| [`think-role-storming`](skills/think-role-storming/SKILL.md) | perspective-and-multi-lens | P | persona tagged idea list |
| [`think-abstraction-laddering`](skills/think-abstraction-laddering/SKILL.md) | problem-framing | P | abstraction ladder |
| [`think-boundary-critique`](skills/think-boundary-critique/SKILL.md) | problem-framing | C/P | boundary judgment audit |
| [`think-contradiction-resolution`](skills/think-contradiction-resolution/SKILL.md) | problem-framing | M/P | contradiction resolution worksheet |
| [`think-five-whys`](skills/think-five-whys/SKILL.md) | problem-framing | X | branch flagged five whys chain |
| [`think-frame-creation`](skills/think-frame-creation/SKILL.md) | problem-framing | C/P | frame proposal |
| [`think-problem-restatement`](skills/think-problem-restatement/SKILL.md) | problem-framing | M/P | problem frame set |
| [`think-argument-mapping`](skills/think-argument-mapping/SKILL.md) | reasoning-clarity | **S** | argument map |
| [`think-evidence-vs-inference-sort`](skills/think-evidence-vs-inference-sort/SKILL.md) | reasoning-clarity | P | evidence inference ledger |
| [`think-issue-tree`](skills/think-issue-tree/SKILL.md) | reasoning-clarity | P | issue tree |
| [`think-natural-frequency-bayesian`](skills/think-natural-frequency-bayesian/SKILL.md) | reasoning-clarity | **S** | natural frequency breakdown |
| [`think-walton-argumentation-schemes`](skills/think-walton-argumentation-schemes/SKILL.md) | reasoning-clarity | P | scheme critique sheet |
| [`think-backcasting`](skills/think-backcasting/SKILL.md) | risk-and-resilience | P | backcast path |
| [`think-premortem`](skills/think-premortem/SKILL.md) | risk-and-resilience | S/M | risk register |
| [`think-reference-class-forecasting`](skills/think-reference-class-forecasting/SKILL.md) | risk-and-resilience | **S** | reference class estimate |
| [`think-woop`](skills/think-woop/SKILL.md) | risk-and-resilience | **S** | woop card |
| [`think-scenario-planning`](skills/think-scenario-planning/SKILL.md) | strategy-and-opportunity | P | scenario set |
| [`think-swot`](skills/think-swot/SKILL.md) | strategy-and-opportunity | X | swot tows option set |
| [`think-affinity-mapping`](skills/think-affinity-mapping/SKILL.md) | synthesis | P | clustered theme map |
| [`think-concept-mapping`](skills/think-concept-mapping/SKILL.md) | synthesis | M/P | concept map |
| [`think-contradiction-tension-mapping`](skills/think-contradiction-tension-mapping/SKILL.md) | synthesis | C | polarity map |
| [`think-pyramid-principle`](skills/think-pyramid-principle/SKILL.md) | synthesis | P | pyramid |
| [`think-causal-dag-adjustment-check`](skills/think-causal-dag-adjustment-check/SKILL.md) | systems-and-consequences | P | causal adjustment audit |
| [`think-causal-layered-analysis`](skills/think-causal-layered-analysis/SKILL.md) | systems-and-consequences | C | four layer matrix |
| [`think-causal-loop-diagrams`](skills/think-causal-loop-diagrams/SKILL.md) | systems-and-consequences | M/P | signed causal loop diagram |
| [`think-futures-wheel`](skills/think-futures-wheel/SKILL.md) | systems-and-consequences | P | consequence map |
| [`think-iceberg-model`](skills/think-iceberg-model/SKILL.md) | systems-and-consequences | P | iceberg |
| [`think-process-tracing`](skills/think-process-tracing/SKILL.md) | systems-and-consequences | P | rival explanation evidence ledger |
| [`think-qualitative-comparative-analysis`](skills/think-qualitative-comparative-analysis/SKILL.md) | systems-and-consequences | P | honest redirect brief |
| [`think-stocks-and-flows-reasoning`](skills/think-stocks-and-flows-reasoning/SKILL.md) | systems-and-consequences | **S** | stock flow map |
| [`think-theory-of-constraints`](skills/think-theory-of-constraints/SKILL.md) | systems-and-consequences | P | constraint intervention plan |
| [`think-three-horizons`](skills/think-three-horizons/SKILL.md) | systems-and-consequences | C | three horizons transition map |
| [`think-framework-advisor`](skills/think-framework-advisor/SKILL.md) | meta (router) | M/C | Thinking Plan |

66 skills, 11 at **S**/S-M tier - the named empirical core is fully shipped. **`think-framework-advisor` is the front door / meta-router:** describe a situation and it returns a prioritized, evidence-graded *Thinking Plan* of which of the other skills to use and why (graded M/C - honest that the routing itself is unvalidated; see its dossier). See `docs/internal/research/framework-catalog.md` for the full framework universe and roadmap.
<!-- END GENERATED SKILLS -->

## Recipes

Composable chains that solve a recurring job end to end. Each ships as a **workflow component** in [`_workflows/`](_workflows/) (a `steps:` list of skills) with human-readable prose in [`recipes/`](recipes/README.md). The plugin targets Claude Code and Codex, and it is checked in CI by agent-skills-toolkit, 0 errors; native manifests are generated from `library.json` (do not hand-edit `.claude-plugin/` or `.codex-plugin/`). For machine consumption, the generated agent-discovery surfaces live at the site root: `llms.txt` (index), `llms-full.txt` (full inline catalog), `catalog.json` (invokable components, each annotated with the Claude Code subagent that runs it, if one does), and `evaluated.json` (all 166 evaluated methods).

<!-- BEGIN GENERATED RECIPES (scripts/gen-agents.mjs from _workflows/) - do not hand-edit below this line -->
| Recipe | Chain |
|---|---|
| [audit-reasoning](recipes/audit-reasoning.md) | evidence-vs-inference-sort -> ladder-of-inference-check -> parallel-perspectives-review |
| [expand-options](recipes/expand-options.md) | problem-restatement -> scamper -> assumption-reversal |
| [first-principles](recipes/first-principles.md) | abstraction-laddering -> assumption-reversal |
| [idea-quality-audit](recipes/idea-quality-audit.md) | decision-option-review -> red-team-light |
| [issue-position-argument-mapping](recipes/issue-position-argument-mapping.md) | issue-tree -> decision-option-review -> argument-mapping |
| [kepner-tregoe](recipes/kepner-tregoe.md) | issue-tree -> decision-option-review -> premortem |
| [pdca-a3](recipes/pdca-a3.md) | issue-tree -> decision-option-review -> after-action-review |
| [reframe-problem](recipes/reframe-problem.md) | problem-restatement -> evidence-vs-inference-sort -> parallel-perspectives-review |
| [stress-test-decision](recipes/stress-test-decision.md) | decision-option-review -> what-would-have-to-be-true -> premortem -> reference-class-forecasting |
<!-- END GENERATED RECIPES -->

## Skill anatomy

```
skills/<name>/
  SKILL.md              # the procedure + frontmatter; what the agent reads
  references/
    TEMPLATE.md         # the structure the output artifact follows
    EXAMPLE.md          # a worked example that anchors quality
  evidence/
    dossier.md          # the graded evidence; the single source of truth
  skill.meta.yml        # rich sidecar (governance, taxonomy, relationships) - draft
```

[The authoring contract](docs/reference/authoring-contract.md) maps each of these files, and the other things you author, to the place its rules live and the gate layer that enforces them. The gate checks that all three files exist for every skill: `check-registry.mjs` section 3 (referential integrity) requires `references/TEMPLATE.md`, `references/EXAMPLE.md` and `evidence/dossier.md` in every `skills/think-*/` directory. The one exemption is `think-research-framework`, a dispatcher with no artifact or evidence of its own. Create all three files for every framework skill.

## Conventions

- Skill IDs are namespace-dot: `thinking-framework-skills.<method>`. Installable skill names carry the `think-` prefix (`think-<method>`), declared as `prefix` in `library.json`.
- Skills target the open Agent Skills (`agentskills.io`) `SKILL.md` format, so they are portable across agents.
- Plugin and skill standards align to `agent-skills-toolkit`. CI runs its core rules, plus the house rules that [`askit.config.json`](askit.config.json) names. [Conformance](docs/conformance.md) explains each one.
- `commands/think-<recipe>.md` and `agents/think-<recipe>.md` are generated from `_workflows/` by `npm run gen:recipe-commands`. Do not hand-edit them; the gate fails on a hand edit.
- A skill's `eval/cases.md` is an answer key, and part of it ships to the router. `gen-recommendable` copies its "Should NOT trigger" bullets verbatim into the advisor catalog as `anti_triggers`. Never fix an eval miss by adding one of those bullets, because the new case would print its own answer into the catalog it is scored against. Follow the close-the-loop step in [`scripts/eval/README.md`](scripts/eval/README.md) instead.
- Every eval run names its model: `args.model` for the Workflow script, then `--model <resolved model id>` for `finalize.mjs` or `score-selection.mjs`. The gate rejects a scorecard dated 2026-10-14 or later that does not record it.
- An eval agent's context is part of the instrument. A default Workflow subagent receives this file and the maintainer's global instructions, and an `Explore` subagent receives neither. Compare eval figures only on the same answer key and the same agent type. [The audit record](docs/internal/experiments/2026-11-05-eval-router-context-audit.md) lists what each run received.
- What a router read is part of the instrument too. The catalog exceeds `Read`'s default 25,000-token result, so routers given the same prompt can see very different amounts of it, and a smoke test of one agent will not show that. Check coverage from the transcripts before trusting or comparing a run, with `npm run eval:coverage -- --blind <blind.json> <workflow folder>`. [The clean run record](docs/internal/experiments/2026-11-06-clean-router-run.md) has the method.
- Before an external research wave, run `npm run research:doi-sweep` to check the cited sources against CrossRef, then `npm run research:appendix` to generate the dedup appendix the brief carries. Both are maintainer tools, not gate layers, and both write only to `_local/`. Record a sweep finding as a dated decision item in `docs/internal/backlog.md` after checking it first-hand; never edit a dossier from the report. The sweep sends a generic User-Agent and no contact address. The procedure is in [`docs/internal/research/README.md`](docs/internal/research/README.md).
- No em-dashes or en-dashes anywhere in this repo's prose.
