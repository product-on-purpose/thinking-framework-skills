# Causal Adjustment Audit - Worked Example

A completed run of the `think-causal-dag-adjustment-check` skill on a real, consequential claim. This is the quality bar a generated audit should meet.

> Uses the shared recurring scenario (Northwind, a B2B SaaS weighing a self-serve free-tier launch) so examples across skills read as one coherent product. Northwind's growth team wants to argue that its "Saved Reports" feature keeps accounts, and so should be featured in the free-tier onboarding. Where `think-process-tracing` adjudicates why one cohort's retention fell, and `think-causal-loop-diagrams` reads the growth loops, this skill asks a different question: can the comparison the analysts ran carry the causal claim at all?

> Every arrow below is the product lead's own statement, or is flagged as assumed. The audit never invents an arrow, never certifies the claim, and computes no effect.

---

## The claim and the comparison as made

- **Claim:** "Accounts that used Saved Reports in their first month churned much less, so Reports keeps customers. Feature it in the free-tier onboarding."
- **Exposure:** Used Saved Reports at least once in the first 30 days after signup (E).
- **Outcome:** Cancelled in months 4 to 12 after signup (Y).
- **Target:** The total effect of using Reports on cancelling, which is what the onboarding decision needs.
- **Controlled for in the comparison:** plan tier (the export column is called "plan"), and executive-sponsor engagement (a score measured at day 60).
- **Filters on the sample:** only accounts still active at day 90 (any login in the last 30 days of the first quarter).
- **Scope check:** observational (accounts chose their own usage), no feedback loop is claimed, and the question spans thousands of accounts, so the tool applies. An experiment is possible in onboarding, and it is noted as a handoff below.

## Summary (top of the artifact)

The comparison as made is likely biased, in three separate ways. It controls for executive-sponsor engagement, which the product lead says Reports itself creates, so it removes part of the effect being claimed. It keeps only accounts still active at day 90, a filter that opens a path between Reports use and an unmeasured "needs reporting" trait that also drives cancellation. And it omits company size, a measured common cause. The adjust-for set is company size and signup plan tier. Even with those corrections the claim is not identifiable from the measured variables, because the unmeasured "needs reporting" trait influences both Reports use and cancellation. Two alternative readings of the data (what the "plan" column holds, and whether the signup use-case answer is a good proxy) each change what to adjust for.

## The assumed graph (edge list)

| Arrow | Basis | Source or note |
|---|---|---|
| E -> Y | the claim under test | Reports use lowers cancellation (the arrow being audited, not assumed true) |
| Size -> E | user-stated | "Bigger accounts have more people who need a report." |
| Size -> Y | user-stated | "Bigger accounts churn less across the board." |
| Size -> Tier | user-stated | Larger accounts buy higher plans. |
| Tier -> E | user-stated | "Reports is only on the Team and Business plans." |
| Tier -> Y | user-stated | "Paying more means more commitment." |
| Fit -> E | user-stated | "The accounts that really need recurring reports are the ones that use it." |
| Fit -> Y | user-stated | "The same accounts are also the ones that stay." |
| Fit -> A90 | assumed | The user accepts that accounts with a real need keep logging in. No data. |
| E -> A90 | user-stated | "Accounts that build a report rarely lapse in the first quarter." |
| E -> Sponsor | user-stated | "Executive sponsors only get engaged once a report lands in their inbox." |
| Sponsor -> Y | user-stated | Engaged sponsors renew. |
| Fit -> Answer | assumed | The user thinks "Reporting" on the signup form partly reflects need, but "people click whatever". |

Variables: E (Reports used in first 30 days), Y (cancelled in months 4 to 12), Size (seats at signup), Tier (plan tier), Fit (how much the account's work needs recurring reports; **unmeasured**), Sponsor (executive-sponsor engagement score at day 60), A90 (still active at day 90), Answer (use-case answer on the signup form). The graph has no loop.

## Roles and paths

| Variable | Role | The path that gives it this role | In the comparison as made? |
|---|---|---|---|
| Size | confounder | E <- Size -> Y | not controlled for (an error: it is measured) |
| Tier | confounder | E <- Tier -> Y, and E <- Size -> Tier -> Y | controlled for |
| Fit | confounder (unmeasured) | E <- Fit -> Y | not available |
| Sponsor | **mediator** | E -> Sponsor -> Y | controlled for (an error: overadjustment on a mediator) |
| A90 | **collider** | E -> A90 <- Fit | filter (an error: conditioning on a collider) |
| Answer | descendant of a confounder (a possible proxy for Fit) | Fit -> Answer | not used |

## Non-causal paths from exposure to outcome

| Path | Open or blocked in the comparison as made | What blocks it, or what would |
|---|---|---|
| E <- Size -> Y | open | adjusting for Size |
| E <- Tier -> Y | blocked | Tier is controlled for |
| E <- Size -> Tier -> Y | blocked | Tier is controlled for |
| E <- Fit -> Y | open | nothing measured; Fit is unobserved |
| E -> A90 <- Fit -> Y | **opened by the filter** | not conditioning on A90 closes it |

The causal path E -> Sponsor -> Y is not a bias path. The comparison blocked part of it by controlling for Sponsor.

## Adjustment set

- **Adjust for:** Size (blocks E <- Size -> Y) and Tier, read as the plan at signup (blocks E <- Tier -> Y). Together they also block the two paths through Size and Tier. Answer may be added as a rough proxy for Fit, which narrows the open Fit path at most partway, by an amount this audit does not compute.
- **Do NOT adjust for:**
  - **Sponsor.** It is a mediator on E -> Sponsor -> Y. The target is the total effect, so controlling for it removes the part of the effect that runs through sponsors, and the comparison then no longer targets the total effect. The usual intuition that "engaged sponsors retain better, so control for it" is exactly the trap.
  - **A90, and the filter that keeps only active accounts.** It is a collider on E -> A90 <- Fit. Keeping only the accounts active at day 90 opens the path E -> A90 <- Fit -> Y, so a Reports-and-cancellation association appears through Fit even if Reports does nothing.
- **Selection check on each filter:**
  - *Active at day 90:* inclusion is driven by Reports use (user-stated) and by Fit (assumed). Both point into it, so it is a collider. The outcome window starts in month 4, after the filter, so this is not selection on the outcome itself. Had "active" meant "has not cancelled by the time of the pull", the filter would select on the outcome directly, which is a different and worse error. The collider reading rests on one assumed arrow (Fit -> A90).

## Open problems

- **Unmeasured common causes:** Fit. It influences both Reports use and cancellation, and nothing measured blocks the path. A proxy captured before the exposure, such as the signup answer, helps only to the extent that it tracks Fit.
- **Alternative plausible graphs that change the adjustment set:**

| Alternative | Changes which arrow | Effect on the adjustment set |
|---|---|---|
| The "plan" column holds the plan at the time of the pull, not at signup (the user is "pretty sure" it is the signup plan) | adds E -> Tier (accounts upgrade after using Reports) | Tier becomes a mediator and a descendant of the exposure, so it leaves the adjust-for set and joins the must-not-adjust list. The set becomes Size plus a signup-time plan taken from billing history. |
| The signup answer is a strong proxy for Fit | strengthens Fit -> Answer | Answer joins the adjust-for set and narrows the open Fit path. The audit cannot say how far. |

- **Questions for the user:** Do customer-success managers steer accounts toward Reports, for example because they judge the account likely to stay? If so, there is a further common cause of exposure and outcome that the graph does not hold yet. Does company size influence executive-sponsor engagement directly?

## Verdict

**Likely biased as made.** The comparison controls for a mediator (Sponsor), conditions on a collider (the day-90 active filter), and omits a measured confounder (Size). If those three are corrected, the verdict on the corrected comparison would be **not identifiable from the measured variables**, because Fit stays unmeasured. What would resolve it: a variable capturing the need before the exposure, such as the signup answer accepted as a proxy, or an experiment. An experiment that randomizes whether new accounts are prompted to build a report in onboarding is a handoff to pm-skills (`measure-experiment-design`), not something this audit designs.

---

## Evidence caveat

> This audit is a structured aid, not a certification. The method's governing evidence tier is **P (practitioner)**: the graphical rules are mathematically valid given a correct graph and are widely used in applied health research, but no controlled study shows that drawing a causal graph improves anyone's causal judgment, and in one teaching study students often misclassified mediators. The evidence is **transferred from human health research and is not agent-validated**. The graph is an assumption, and a correct adjustment set on a wrong graph is still wrong. This audit does not establish that Reports keeps customers and computes no effect. See `evidence/dossier.md`.

---

*Note: a plain prompt on this claim would likely say "control for plan tier and company size and the result holds up", or "the effect is confounded, so be careful". This audit does the part such an answer skips. It names Sponsor as a mediator, with its path, so it is left out of the model, and it names the "active at day 90" filter as a collider, with the unmeasured trait that makes it one. It also reports that the answer changes if one column means something other than what the analyst assumed.*
