# Objectives-to-Alternatives Sheet - Template

Fill this in. The deliverable is the structured sheet plus the summary at its top, not prose.

> The objectives belong to the decision maker. You never write an objective on their behalf, never generate an alternative from an objective they have not confirmed, and never score, rank, recommend or choose. The sheet stops at the expanded list of alternatives and the objectives that become the criteria for a separate comparison.

---

## The decision

- **Decision:** [one sentence: what is being decided]
- **Decision maker:** [who is deciding, and whose objectives these are]
- **Scope:** [what is inside the choice and what is not]
- **Hard constraints:** [limits that cannot be traded away. They limit the alternatives in the generation step and generate nothing.]
- **Options in view (set aside):** [the options already on the table. They stay here and are not consulted while the objectives are listed. They return to the pool tagged original.]
- **Scope check:** [confirm the options are not fixed, the task is not a comparison, and the question is not about altitude or framing. If any is true, stop and route.]
- **Set-aside method:** [fresh subagent used for the objective steps, for the strip pass and for each objective's generation, or "this context also saw the options and drafted the candidates"]

## Summary (top of the artifact)

[3-5 sentences a reader can stop at. State how many objectives the sheet holds and how many of them the decision maker stated unaided, how many are fundamental, how many alternatives were generated, and what is provisional or unconfirmed. Say plainly that nothing was scored, ranked or chosen.]

## The decision maker's unaided objectives

Each objective is quoted from the decision maker, or marked as paraphrased. Nothing here was written by you.

| # | Objective | Source |
|---|---|---|
| O1 | [objective] | stated - "[quote]" or paraphrased: [gist] |

## Completeness log

Every objective added after the unaided list, and every agent-drafted candidate that was removed or rejected. Counts here must match the tables below.

| # | Objective or candidate | How it arose | Provenance | Outcome |
|---|---|---|---|---|
| O[n] | [objective] | warning pass / category: [name] / master list: [name] / sort | recovered (warning) / recovered (category) / recovered (master list) / recovered (sort) / agent-suggested, unconfirmed | added, rejected by the decision maker, or removed by the strip pass: [means for O[n], or duplicate of O[n]] |

- **Warning given:** [yes, the wording used]
- **Prompts used:** [category names and their source, and the master list if a real one exists. State that the studies disagree on which prompt helps more.]
- **Strip pass:** [candidates tested, candidates removed, and what the removal reason was for each]

## Means-ends sort

One test per objective: "why does this matter?" Each row holds the answer as given, and whose answer it is. No answer is questioned again.

| # | Objective | Answer to the single test | Whose answer | Class | Serves |
|---|---|---|---|---|---|
| O1 | [objective] | [answer] | decision maker / proposed, unconfirmed | means / fundamental / provisional fundamental | [O[n] already on the list, or "-"] |

A link joins two objectives that are already on the list. No rung is added, and an altitude question routes to `think-abstraction-laddering`.

## Fundamental objective set

The objectives valued for their own sake in this decision, with provenance. Only these generate alternatives.

| # | Fundamental objective | Provenance | Means objectives that seed it |
|---|---|---|---|
| O[n] | [objective] | stated / recovered (...) | [O[n], O[n]; removed candidates that serve it] |

## Alternatives, by objective

Each alternative has exactly one source objective. Seeds are the means objectives that prompted it. Provisional items are flagged.

| # | Alternative | Source objective | Seed | Flag |
|---|---|---|---|---|
| A1 | [alternative] | O[n] | [means objective or "-"] | provisional / "-" |

- **Dropped for a hard constraint:** [each alternative and the constraint it broke, or "none"]
- **Duplicates merged:** [each alternative kept under its first source, and the second source noted, or "none"]
- **Original options (arrived with, not generated):** [each option from the set-aside box, tagged original. Unscored.]

## Hand-off

- **Proposed criteria for `think-decision-option-review`:** [the fundamental objectives. The means objectives are not criteria, because carrying them would double count.]
- **Wish to combine alternatives:** [any alternatives the decision maker wants to combine into packages. That is `think-morphological-analysis`, and nothing was combined here.]
- **Not done here:** nothing was scored, ranked, recommended or chosen.

## Open questions

- **Unconfirmed candidates:** [each agent-suggested objective awaiting the decision maker, with the question to ask]
- **Provisional objectives and unconfirmed links:** [each one, with the question to ask]
- **Next generation run:** [objectives that would generate once confirmed]

**Column notes:**
- **Provenance:** stated means the decision maker said it. Recovered means the decision maker added or accepted it after the warning, a category prompt, a master list, or the sort. Agent-suggested, unconfirmed means only an agent proposed it, and it generates nothing.
- **Class:** fundamental means valued for its own sake in this decision. Means serves another objective already on the list. Provisional fundamental means the single test has not been answered yet.

---

## Evidence caveat (ships with the artifact - do not delete)

> This sheet is a structured aid, not a decision. The method's governing evidence tier is **P (practitioner)**, with the honest read split by step: objective completeness is moderate, objective-cued generation is moderate at most and leans lower, the means-ends sort is conceptual, and better final decisions are not shown by any study. The evidence is **transferred from human studies, mostly of personal decisions, and is not agent-validated**. People left out nearly half of the objectives they later recognized as relevant, and objectives raised the number and quality of the alternatives people created, but one independent study found fewer ideas. Model-generated objective sets include means objectives even when told not to, so the decision maker's own list comes first and a separate pass strips the means. The sheet scores and chooses nothing. See `evidence/dossier.md`.
