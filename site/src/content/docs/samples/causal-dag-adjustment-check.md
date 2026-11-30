---
title: "Causal DAG Adjustment Check - quick sample"
description: The Causal DAG Adjustment Check on a platform team's claim that canary deploy tooling cut incidents, using a service list that was filtered on a collider.
sidebar:
  label: causal-dag-adjustment-check
---

> A compact worked example of [Causal DAG Adjustment Check](../../frameworks/think-causal-dag-adjustment-check/) on a realistic situation. For full end-to-end narratives see the [Showcase](../../showcase/); for the evidence behind the method see its [framework page](../../frameworks/think-causal-dag-adjustment-check/).

## Situation

Daniel is a staff engineer on a 200-person product team. The platform group rolled out canary deploy tooling over two quarters, and one team adopted it before the rest. A slide in the quarterly review says that services on the tooling had far fewer Sev-1 incidents, and the group wants a mandate for every team. Daniel suspects the comparison cannot carry that claim. The sheet behind the slide only lists services on the reliability review list, and the analyst "controlled for" the change failure rate. He does not want to argue from instinct, so he writes down what he knows about how the variables relate.

## Prompt

```text
/think-causal-dag-adjustment-check
Situation: platform claims canary tooling reduced Sev-1 incidents. Services with the tooling
averaged far fewer Sev-1s last two quarters than services without.
Comparison as made: only services on the quarterly reliability review list (n=41). Analyst
controlled for change failure rate (measured over the same two quarters).
What I know: a service lands on the review list if it had a Sev-1 OR if its team adopted the
tooling (adopters present their rollout). Canary catches bad changes before full rollout, so
it lowers change failure rate, and a lower change failure rate means fewer Sev-1s. Teams
with more senior on-call adopted earlier, and senior on-call also means fewer Sev-1s. I
don't have data on how mature each team's testing is, but I'd guess it affects both
adoption and incidents.
Constraints: the mandate decision is next week; an A/B rollout by team is possible but slow.
Need: what the comparison must and must not adjust for, and whether the claim holds.
```

## The artifact

## The claim and the comparison as made

- **Claim:** The canary tooling reduced Sev-1 incidents, so every team should adopt it.
- **Exposure:** The service's team adopted canary tooling (T).
- **Outcome:** Sev-1 incidents on the service over the last two quarters (S).
- **Target:** The total effect of adopting the tooling on Sev-1 incidents.
- **Controlled for in the comparison:** change failure rate over the same two quarters (CFR).
- **Filters on the sample:** only services on the quarterly reliability review list (R).
- **Scope check:** Observational, no feedback loop claimed, and the question spans many services. The tool applies, and a team-level rollout experiment is noted as a handoff.

## Summary

The comparison as made is likely biased, in two ways. Change failure rate is a mediator, because Daniel says the tooling lowers it and that lowering it reduces Sev-1s, so controlling for it removes the effect being claimed. The review list is a collider, because both adoption and incidents put a service on it, so restricting to the list manufactures a protective-looking association even if the tooling does nothing. The adjust-for set is on-call seniority. Testing maturity is assumed to be an unmeasured common cause, so even the corrected comparison is not identifiable from the measured variables.

## The assumed graph (edge list)

| Arrow | Basis | Source or note |
|---|---|---|
| T -> S | the claim under test | The arrow being audited |
| T -> CFR | user-stated | "Canary catches bad changes before full rollout." |
| CFR -> S | user-stated | A lower change failure rate means fewer Sev-1s. |
| Seniority -> T | user-stated | Teams with more senior on-call adopted earlier. |
| Seniority -> S | user-stated | More senior on-call means fewer Sev-1s. |
| Maturity -> T | assumed | Daniel's guess about testing maturity. No data. |
| Maturity -> S | assumed | Daniel's guess about testing maturity. No data. |
| T -> R | user-stated | Adopters present their rollout, which puts them on the list. |
| S -> R | user-stated | A Sev-1 puts a service on the list. |

Variables: T, S, CFR, Seniority (seniority of the on-call rotation), Maturity (testing maturity; **unmeasured**), R (on the review list). The graph has no loop.

## Roles and paths

| Variable | Role | The path that gives it this role | In the comparison as made? |
|---|---|---|---|
| Seniority | confounder | T <- Seniority -> S | not controlled for |
| Maturity | confounder (unmeasured, assumed) | T <- Maturity -> S | not available |
| CFR | **mediator** | T -> CFR -> S | controlled for (an error) |
| R | **collider** | T -> R <- S | filter (an error) |

## Adjustment set

- **Adjust for:** Seniority (blocks T <- Seniority -> S).
- **Do NOT adjust for:**
  - **CFR.** It is a mediator on T -> CFR -> S. Controlling for it removes the part of the effect that runs through bad changes being caught, so the comparison no longer targets the total effect.
  - **R, and the review-list filter.** It is a collider on T -> R <- S. Keeping only listed services opens the path between adoption and incidents. Among listed services, an adopter that had no incident is common, and a non-adopter must have had an incident to be listed at all, so adoption looks protective whatever the tooling does.
- **Selection check on the filter:** inclusion is driven by adoption (user-stated) and by incidents (user-stated), the outcome itself. Both point into the filter, so it is a collider, and it also selects on the outcome. No choice of controls repairs that, so the list cannot be the analysis sample.

## Open problems

- **Unmeasured common causes:** Maturity (assumed). Nothing measured blocks T <- Maturity -> S.
- **Alternative plausible graphs that change the adjustment set:** if teams that were burned by earlier Sev-1s adopted the tooling first (an arrow from pre-adoption incidents to adoption, which Daniel has not stated), then the pre-adoption Sev-1 count becomes a confounder and joins the adjust-for set. The base graph does not contain that arrow, so it is a question, not a finding.
- **Questions for the user:** Did the platform group pick the first adopters, and were earlier Sev-1s part of the reason?

## Verdict

**Likely biased as made.** It controls for a mediator and filters on a collider. If both are corrected and the data covers all services, the verdict on the corrected comparison would be **not identifiable from the measured variables**, because Maturity is unmeasured. What would resolve it: a measure of testing maturity from before adoption, or the team-by-team rollout experiment, which is a handoff to pm-skills (`measure-experiment-design`), not designed here.

*Note: this audit is a structured aid, not a certification. Its evidence tier is P: the graphical rules are valid given a correct graph, but no controlled study shows the method improves causal judgment, and the evidence is transferred from human health research, not agent-validated. See the [framework page](../../frameworks/think-causal-dag-adjustment-check/) for the evidence and caveats.*

## Why this framework fits

The claim rests on a comparison nobody randomized, and the two choices the analyst made, controlling for change failure rate and using the review list, both look careful. They are the two choices the mediator and collider rules exist to catch. Unaided, the review would have debated whether the effect was "real" in general terms. Writing each arrow with its basis shows which step Daniel is sure of and which is a guess, and it names the exact paths that make the two choices errors.
