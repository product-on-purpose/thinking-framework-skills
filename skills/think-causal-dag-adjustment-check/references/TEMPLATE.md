# Causal Adjustment Audit - Template

Fill this in. The deliverable is the structured audit plus the summary at its top, not prose.

> Every arrow comes from the user's stated knowledge, or is flagged as an assumption. You never invent an arrow, never certify the causal claim, and never compute an effect, a probability or a counterfactual. The audit stops at the adjustment set and the assumptions it rests on.

---

## The claim and the comparison as made

- **Claim:** [the causal conclusion, in the speaker's words. This is the question under test, not an edge and not evidence.]
- **Exposure:** [what is said to cause the change, and when it is measured]
- **Outcome:** [what is said to change, and when it is measured]
- **Target:** [the total effect of the exposure on the outcome, unless the user states otherwise]
- **Controlled for in the comparison:** [every variable adjusted for, matched on or stratified by]
- **Filters on the sample:** [every restriction on who or what is in the data, and how and when it was applied]
- **Scope check:** [confirm the data is observational, the structure has no feedback loop, and the question spans many units. If not, stop and route.]

## Summary (top of the artifact)

[3-5 sentences a reader can stop at. State the verdict, the one or two errors in the comparison as made (a mediator controlled for, a collider filter), the adjust-for set (and whether it is partial), and the largest open problem.]

## The assumed graph (edge list)

Each arrow says "this directly influences that". The graph must be acyclic. Mark each arrow's basis with one of the three tags. An arrow you suspected but the user did not state is NOT here; it belongs in the open questions.

The claimed effect (exposure to outcome) is the claim above, not a row here, and it never carries a basis tag. A direct exposure-to-outcome edge appears here only when the user states, cites or assumes a mechanism for it, tagged like any other arrow.

| Arrow | Basis | Source or note |
|---|---|---|
| A -> B | user-stated / cited / assumed | [the user's words in quotation marks, or "paraphrased:" and the gist; the source cited; or why the user accepts the assumption] |

## Roles and paths

Each role is derived from the edge list alone. Name the exact path that gives each role. A role belongs to a path, so a variable can hold more than one.

| Variable | Role | The path that gives it this role | In the comparison as made? |
|---|---|---|---|
| [variable] | confounder / mediator / collider / descendant of the exposure / descendant of a collider / proxy (a surrogate of an unmeasured variable, not on the path) / other | [e.g. Exposure <- V -> Outcome] | [controlled for, filtered on, or not used] |

## Non-causal paths from exposure to outcome

List every back-door path (one that starts with an arrow into the exposure), and every other non-causal path that a control or a filter opens. A filter counts as conditioning on the variable it selects on. Judge each path under the actual controls and filters together: a path is open only if every collider on it (or a descendant of that collider) is conditioned on and no non-collider on it is conditioned on. Otherwise it is blocked.

| Path | Open or blocked in the comparison as made | What blocks it, or what would |
|---|---|---|
| [Exposure <- V -> Outcome] | open / blocked / opened by a control or filter | [a measured variable, or "nothing measured"] |

## Adjustment set

- **Adjust for:** [measured variables, none of them a descendant of the exposure, such that with the whole set and every retained filter conditioned on, every non-causal path is blocked. Name the path each one blocks. If any back-door path stays open, label the set **partial** and name each open path. A retained filter that opens a path defeats any set; drop the filter.]
- **Do NOT adjust for:** [every descendant of the exposure (mediators included), and every variable or filter whose conditioning opens a path that the rest of the set leaves open, each with its reason and path. For a variable that is a confounder on one path and a collider on another, test the other measured sets first: adjust for it together with a measured variable that blocks the path it opens, or leave it out and block its confounding path with another measured non-collider. Say that no measured set works only when every option fails.]
- **Selection check on each filter:** [filter; what drives inclusion; which node is conditioned on; its role (collider, descendant of the outcome, or harmless); and each path the conditioning opens, or "no path opens"]
- **Structural overlap check:** [could every stratum of the adjust-for set contain both exposed and unexposed units? If a stratum cannot (for example, the exposure is unavailable on some plans), restrict the target to the eligible strata or flag the gap. A structural question, not a computation.]

## Open problems

- **Unmeasured common causes:** [each variable that influences both exposure and outcome and was not measured, and whether measured variables block every back-door path through it, or "none stated"]
- **Alternative plausible graphs that change the adjustment set:**

| Alternative | Changes which arrow | Effect on the adjustment set |
|---|---|---|
| [alternative graph] | [arrow added, removed or reversed; each one a question for the user] | [what moves into or out of the adjust-for set or must-not-adjust list] |

- **Questions for the user:** [arrows you suspected but could not state as findings]

## Verdict

One of three about the comparison as made, with the reasons. If the corrected comparison would earn a different verdict, add one line saying which.

- **Likely biased as made:** [each error and the path it comes from]
- **Adequate under the stated graph:** [conditional on every arrow, never a certification. A partial set never earns this verdict, and neither does a set that fails the overlap check unless the target is restricted to the eligible strata.]
- **No sufficient back-door adjustment set among the measured variables:** [the back-door path that no eligible measured set blocks, and what would resolve it: measuring the confounder, or a full blocking set, before the exposure, or an experiment (a handoff to pm-skills, not designed here). A proxy can narrow the bias but does not resolve it. This verdict says only that the back-door search failed; other identification strategies, such as the front-door criterion, are outside this skill.]

**Column notes:**
- **Basis:** user-stated means the user said it, quoted or marked as paraphrased; cited means the user named a source; assumed means a guess the user accepts as an assumption. There is no fourth tag. The skill never supplies an arrow on its own authority.
- **Role:** collider status belongs to a path, not to a variable. A variable can be a confounder on one path and a collider on another, and a variable measured before the exposure can still be a collider. Write each role, with its path.

---

## Evidence caveat (ships with the artifact - do not delete)

> This audit is a structured aid, not a certification. The method's governing evidence tier is **P (practitioner)**: the graphical rules are mathematically valid given a correct graph and are widely used in applied health research, but the research review found no controlled study showing that drawing a causal graph improves anyone's causal judgment, and in one teaching study students often misclassified mediators. The evidence is **transferred from human health research and is not agent-validated**. The graph is an assumption, and a correct adjustment set on a wrong graph is still wrong. This audit does not establish that the causal claim is true and computes no effect. See `evidence/dossier.md`.
