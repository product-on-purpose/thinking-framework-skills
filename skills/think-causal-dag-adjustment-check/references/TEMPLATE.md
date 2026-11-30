# Causal Adjustment Audit - Template

Fill this in. The deliverable is the structured audit plus the summary at its top, not prose.

> Every arrow comes from the user's stated knowledge, or is flagged as an assumption. You never invent an arrow, never certify the causal claim, and never compute an effect, a probability or a counterfactual. The audit stops at the adjustment set and the assumptions it rests on.

---

## The claim and the comparison as made

- **Claim:** [the causal conclusion, in the speaker's words]
- **Exposure:** [what is said to cause the change, and when it is measured]
- **Outcome:** [what is said to change, and when it is measured]
- **Target:** [the total effect of the exposure on the outcome, unless the user states otherwise]
- **Controlled for in the comparison:** [every variable adjusted for, matched on or stratified by]
- **Filters on the sample:** [every restriction on who or what is in the data, and how and when it was applied]
- **Scope check:** [confirm the data is observational, the structure has no feedback loop, and the question spans many units. If not, stop and route.]

## Summary (top of the artifact)

[3-5 sentences a reader can stop at. State the verdict, the one or two errors in the comparison as made (a mediator controlled for, a collider filter), the adjust-for set, and the largest open problem.]

## The assumed graph (edge list)

Each arrow says "this directly influences that". The graph must be acyclic. Mark each arrow's basis. An arrow you suspected but the user did not state is NOT here; it belongs in the open questions.

| Arrow | Basis | Source or note |
|---|---|---|
| A -> B | user-stated / cited / assumed | [the user's words, the source cited, or why the user accepts the assumption] |

## Roles and paths

Each role is derived from the edge list alone. Name the exact path that gives each confounder, mediator and collider its role.

| Variable | Role | The path that gives it this role | In the comparison as made? |
|---|---|---|---|
| [variable] | confounder / mediator / collider / descendant / other | [e.g. Exposure <- V -> Outcome] | [controlled for, filtered on, or not used] |

## Non-causal paths from exposure to outcome

| Path | Open or blocked in the comparison as made | What blocks it, or what would |
|---|---|---|
| [Exposure <- V -> Outcome] | open / blocked | [a measured variable, or "nothing measured"] |

## Adjustment set

- **Adjust for (measured variables that block every back-door path without opening another):** [variables, each with the path it blocks]
- **Do NOT adjust for:** [every mediator, collider and descendant, each with its reason and path]
- **Selection check on each filter:** [filter, what drives inclusion, collider / selection on the outcome / harmless, and the path it opens]

## Open problems

- **Unmeasured common causes:** [each variable that influences both exposure and outcome and was not measured, or "none stated"]
- **Alternative plausible graphs that change the adjustment set:**

| Alternative | Changes which arrow | Effect on the adjustment set |
|---|---|---|
| [alternative graph] | [arrow added, removed or reversed] | [what moves into or out of the adjust-for set or must-not-adjust list] |

- **Questions for the user:** [arrows you suspected but could not state as findings]

## Verdict

One of three about the comparison as made, with the reasons. If the corrected comparison would earn a different verdict, add one line saying which.

- **Likely biased as made:** [each error and the path it comes from]
- **Adequate under the stated graph:** [conditional on every arrow, never a certification]
- **Not identifiable from the measured variables:** [what is missing, and what would resolve it: a proxy, a variable captured before the exposure, or an experiment (a handoff to pm-skills, not designed here)]

**Column notes:**
- **Basis:** user-stated means the user said it; cited means the user named a source; assumed means a guess the user accepts as an assumption. The skill never supplies an arrow on its own authority.
- **Role:** a variable can hold different roles on different paths (for example a collider on one path and a mediator on another). Write both, with each path.

---

## Evidence caveat (ships with the artifact - do not delete)

> This audit is a structured aid, not a certification. The method's governing evidence tier is **P (practitioner)**: the graphical rules are mathematically valid given a correct graph and are widely used in applied health research, but no controlled study shows that drawing a causal graph improves anyone's causal judgment, and in one teaching study students often misclassified mediators. The evidence is **transferred from human health research and is not agent-validated**. The graph is an assumption, and a correct adjustment set on a wrong graph is still wrong. This audit does not establish that the causal claim is true and computes no effect. See `evidence/dossier.md`.
