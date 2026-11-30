---
title: "Causal DAG Adjustment Check - quick sample"
description: The Causal DAG Adjustment Check on a platform team's claim that canary deploy tooling cut incidents, using a service list that was filtered on a collider.
sidebar:
  label: causal-dag-adjustment-check
---

> A compact worked example of [Causal DAG Adjustment Check](../../frameworks/think-causal-dag-adjustment-check/) on a realistic situation. For full end-to-end narratives see the [Showcase](../../showcase/); for the evidence behind the method see its [framework page](../../frameworks/think-causal-dag-adjustment-check/).

## Situation

Daniel is a staff engineer at a company of about 200 people. The platform group rolled out canary deploy tooling over two quarters, and teams opted in at their own pace. A slide in the quarterly review says that services on the tooling had far fewer Sev-1 incidents, and the group wants a mandate for every team. Daniel suspects the comparison cannot carry that claim. The sheet behind the slide only lists services on the reliability review list, and the analyst "controlled for" the change failure rate. He does not want to argue from instinct, so he writes down what he knows about how the variables relate.

## Prompt

```text
/think-causal-dag-adjustment-check
Situation: platform claims canary tooling reduced Sev-1 incidents. Services with the tooling
averaged far fewer Sev-1s last two quarters than services without.
Comparison as made: only services on the quarterly reliability review list (n=41). Analyst
controlled for change failure rate (measured over the same two quarters).
What I know: a service lands on the review list if it had a Sev-1 OR if its team adopted the
tooling (adopters present their rollout). Canary catches bad changes before full rollout, so
it lowers change failure rate, and a lower change failure rate leads to fewer Sev-1s. Senior
on-call leads pushed their teams to adopt, and senior on-call also prevents Sev-1s.
I don't have data on how mature each team's testing is, but I'd guess it affects
both adoption and incidents.
Constraints: the mandate decision is next week; an A/B rollout by team is possible but slow.
Need: what the comparison must and must not adjust for, and whether the claim holds.
```

## The artifact

## The claim and the comparison as made

- **Claim:** The canary tooling reduced Sev-1 incidents, so every team should adopt it. This is the question under test, not an edge in the graph.
- **Exposure:** The service's team adopted canary tooling (T).
- **Outcome:** Sev-1 incidents on the service over the last two quarters (S).
- **Target:** The total effect of adopting the tooling on Sev-1 incidents.
- **Controlled for in the comparison:** change failure rate over the same two quarters (CFR).
- **Filters on the sample:** only services on the quarterly reliability review list (R).
- **Scope check:** Observational, no feedback loop claimed, and the question spans many services. The tool applies, and a team-level rollout experiment is noted as a handoff.

## Summary

The comparison as made is likely biased, in three ways. Change failure rate is a mediator, because Daniel says the tooling lowers it and that lowering it reduces Sev-1s, so controlling for it removes part of the effect being claimed. The review list is a collider: adoption and incidents both put a service on it, so restricting to the list opens the path T -> R <- S, and because incidents drive inclusion, it also selects on the outcome. And the comparison omits on-call seniority, a measured common cause. The adjust-for set from the measured variables is on-call seniority, and it is partial. Testing maturity is assumed to be an unmeasured common cause that leaves T <- Maturity -> S open, so even the corrected comparison has no sufficient back-door adjustment set among the measured variables.

## The assumed graph (edge list)

The claimed effect of T on S is the question, so it has no row here.

| Arrow | Basis | Source or note |
|---|---|---|
| T -> CFR | user-stated | "Canary catches bad changes before full rollout, so it lowers change failure rate" |
| CFR -> S | user-stated | "a lower change failure rate leads to fewer Sev-1s" |
| Seniority -> T | user-stated | "Senior on-call leads pushed their teams to adopt" |
| Seniority -> S | user-stated | "senior on-call also prevents Sev-1s" |
| Maturity -> T | assumed | "I'd guess it affects both adoption and incidents." No data. |
| Maturity -> S | assumed | "I'd guess it affects both adoption and incidents." No data. |
| T -> R | user-stated | "if its team adopted the tooling (adopters present their rollout)" |
| S -> R | user-stated | "a service lands on the review list if it had a Sev-1" |

Variables: T, S, CFR, Seniority (seniority of the on-call rotation), Maturity (testing maturity; **unmeasured**), R (on the review list). The graph has no loop.

## Roles and paths

| Variable | Role | The path that gives it this role | In the comparison as made? |
|---|---|---|---|
| Seniority | confounder | T <- Seniority -> S | not controlled for |
| Maturity | confounder (unmeasured, assumed) | T <- Maturity -> S | not available |
| CFR | **mediator**, so a descendant of the exposure | T -> CFR -> S | controlled for (an error) |
| R | **collider**, and a descendant of both the exposure and the outcome | T -> R <- S | filter (an error) |

## Non-causal paths from exposure to outcome

| Path | Open or blocked in the comparison as made | What blocks it, or what would |
|---|---|---|
| T <- Seniority -> S | open | adjusting for Seniority |
| T <- Maturity -> S | open | nothing measured |
| T -> R <- S | **opened by the filter** | analysing every service, listed or not |

## Adjustment set

- **Adjust for:** Seniority. It is a measured confounder that the comparison omitted, and adjusting for it blocks T <- Seniority -> S. This is a **partial** set: T <- Maturity -> S stays open, because testing maturity is unmeasured. A full set would need a measure of Maturity taken before adoption.
- **Do NOT adjust for:**
  - **CFR.** It is a mediator on T -> CFR -> S, so it is a descendant of the exposure. Controlling for it removes the part of the effect that runs through bad changes being caught, so the comparison no longer targets the total effect.
  - **R, and the review-list filter.** It is a collider on T -> R <- S. Every adopter is on the list, but a non-adopter is on it only if it had a Sev-1. The filter therefore drops every incident-free non-adopter and keeps every incident-free adopter, which distorts the comparison in the tooling's favor. That does not fix the result, because adopters could still show more incidents, but it means the listed services cannot show what the tooling did.
- **Selection check on the filter:** inclusion is driven by adoption (user-stated) and by incidents, which is the outcome S itself (user-stated). The conditioned node is R, where T -> R <- S meet, so it is a collider, and keeping only listed services opens T -> R <- S. Because S drives inclusion, the filter also selects on the outcome. No choice of controls repairs that, so the list cannot be the analysis sample.
- **Structural overlap check:** nothing in Daniel's account rules adoption out for any level of on-call seniority, so no stratum is empty by design. That is a structural reading, not a count of the data.

## Open problems

- **Unmeasured common causes:** Maturity (assumed). Its back-door path T <- Maturity -> S runs through no measured variable, so no measured set blocks it.
- **Alternative plausible graphs that change the adjustment set:** suppose earlier Sev-1s pushed teams to adopt (PriorSev1 -> T), and the same services keep having Sev-1s (PriorSev1 -> S, for example because a fragile service has incidents in every period). Then PriorSev1 sits on the back-door path T <- PriorSev1 -> S and joins the adjust-for set, counted before adoption. With only PriorSev1 -> T, it would be a cause of adoption alone and would not need adjusting. Daniel has stated neither arrow, so both are questions, not findings.
- **Questions for the user:** Did the platform group pick the first adopters, and were earlier Sev-1s part of the reason? Do services with past Sev-1s keep having them?

## Verdict

**Likely biased as made.** It controls for a mediator (CFR), filters on a collider (the review list), and omits a measured confounder (Seniority). If all three are corrected and the data covers all services, the verdict on the corrected comparison would be **no sufficient back-door adjustment set among the measured variables**, because T <- Maturity -> S stays open. That verdict covers only adjustment; other identification strategies are outside this audit. What would resolve the open path: a measure of testing maturity from before adoption, or the team-by-team rollout experiment, which is a handoff to pm-skills (`measure-experiment-design`), not designed here.

*Note: this audit is a structured aid, not a certification. Its evidence tier is P: the graphical rules are valid given a correct graph, but the research review found no controlled study showing that the method improves causal judgment, and the evidence is transferred from human health research, not agent-validated. See the [framework page](../../frameworks/think-causal-dag-adjustment-check/) for the evidence and caveats.*

## Why this framework fits

The claim rests on a comparison nobody randomized, and the two choices the analyst made, controlling for change failure rate and using the review list, both look careful. They are the two choices the mediator and collider rules exist to catch. Unaided, the review would have debated whether the effect was "real" in general terms. Writing each arrow with its basis shows which step Daniel is sure of and which is a guess, and it names the exact paths that make the two choices errors.
