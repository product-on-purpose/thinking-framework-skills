# Causal Adjustment Audit - Worked Example

A completed run of the `think-causal-dag-adjustment-check` skill on a real, consequential claim. This is the quality bar a generated audit should meet.

> Uses the shared recurring scenario (Northwind, a B2B SaaS weighing a self-serve free-tier launch) so examples across skills read as one coherent product. Northwind's growth team wants to argue that its "Saved Reports" feature keeps accounts, and so should be featured in the free-tier onboarding. Where `think-process-tracing` adjudicates why one cohort's retention fell, and `think-causal-loop-diagrams` reads the growth loops, this skill asks a different question: can the comparison the analysts ran carry the causal claim at all?

> Every arrow below is the product lead's own statement, quoted or marked as paraphrased, or is flagged as assumed. The audit never invents an arrow, never certifies the claim, and computes no effect.

---

## The claim and the comparison as made

- **Claim:** "Accounts that used Saved Reports in their first month churned much less, so Reports keeps customers. Feature it in the free-tier onboarding."
- **Exposure:** Used Saved Reports at least once in the first 30 days after signup (E).
- **Outcome:** Cancelled in months 4 to 12 after signup (Y).
- **Target:** The total effect of using Reports on cancelling, which is what the onboarding decision needs. The structural overlap check below restricts it to accounts that signed up on a plan that includes Reports.
- **Controlled for in the comparison:** plan tier (the export column is called "plan"), and executive-sponsor engagement (a score measured at day 60).
- **Filters on the sample:** only accounts still active at day 90 (any login in the last 30 days of the first quarter).
- **Scope check:** observational (accounts chose their own usage), no feedback loop is claimed, and the question spans thousands of accounts, so the tool applies. An experiment is possible in onboarding, and it is noted as a handoff below.

## Summary (top of the artifact)

The comparison as made is likely biased, in three separate ways. It controls for executive-sponsor engagement, which the product lead says Reports itself creates, so it removes part of the effect being claimed. It keeps only accounts still active at day 90, a filter that opens the path E -> A90 <- Fit -> Y through an unmeasured "needs reporting" trait that also drives cancellation. And it omits company size, a measured common cause. The adjust-for set from the measured variables is company size and signup plan tier, and it is partial: the path through the unmeasured trait stays open, so even the corrected comparison has no sufficient back-door adjustment set among the measured variables. Because Reports is only on the Team and Business plans, the comparison can speak only for accounts that signed up on those plans. Two alternative graphs change the adjustment set. If the "plan" column holds the plan at the time of the pull, that control joins the must-not-adjust list and the signup plan must come from billing history. If success managers steer accounts toward Reports, steering is a further common cause to adjust for, or a second unmeasured one.

## The assumed graph (edge list)

The claim under test, that Reports use lowers cancellation, is the question this audit examines. It is not a row in this list and carries no basis tag. The product lead stated no separate direct mechanism from E to Y, and none of the back-door paths below depends on one.

| Arrow | Basis | Source or note |
|---|---|---|
| Size -> E | user-stated | "Bigger accounts use Reports more, because more of their people need a report." |
| Size -> Y | user-stated | "Being bigger makes an account less likely to churn, whatever it uses." |
| Size -> Tier_signup | user-stated | Paraphrased: larger accounts buy higher plans at signup. |
| Tier_signup -> E | user-stated | "Reports is only on the Team and Business plans." |
| Tier_signup -> Y | user-stated | "Paying more means more commitment." |
| Fit -> E | user-stated | "Accounts that really need recurring reports use it because they need it." |
| Fit -> Y | user-stated | "That same need is what keeps them subscribed." |
| Fit -> A90 | assumed | The user accepts that accounts with a real need keep logging in. No data. |
| E -> A90 | user-stated | "Building a report is what keeps an account logging in through the first quarter." |
| E -> Sponsor | user-stated | "Executive sponsors only get engaged once a report lands in their inbox." |
| Sponsor -> Y | user-stated | Paraphrased: an engaged sponsor makes renewal more likely. |
| Fit -> Answer | assumed | The user thinks "Reporting" on the signup form partly reflects need, but "people click whatever". |

Variables: E (Reports used in first 30 days), Y (cancelled in months 4 to 12), Size (seats at signup), Tier_signup (plan tier at signup; the user is "pretty sure" the export's "plan" column holds it), Fit (how much the account's work needs recurring reports; **unmeasured**), Sponsor (executive-sponsor engagement score at day 60), A90 (still active at day 90), Answer (use-case answer on the signup form). The graph has no loop.

## Roles and paths

| Variable | Role | The path that gives it this role | In the comparison as made? |
|---|---|---|---|
| Size | confounder | E <- Size -> Y; also a non-collider on E <- Size -> Tier_signup -> Y and E <- Tier_signup <- Size -> Y | not controlled for (an error: it is measured) |
| Tier_signup | confounder | E <- Tier_signup -> Y; also a non-collider on E <- Size -> Tier_signup -> Y and E <- Tier_signup <- Size -> Y | controlled for, as the "plan" column |
| Fit | confounder (unmeasured) | E <- Fit -> Y | not available |
| Sponsor | **mediator**, so a descendant of the exposure | E -> Sponsor -> Y | controlled for (an error: overadjustment on a mediator) |
| A90 | **collider**, and a descendant of the exposure | E -> A90 <- Fit, on the path E -> A90 <- Fit -> Y | filter (an error: conditioning on a collider) |
| Answer | proxy (a measured surrogate of the unmeasured Fit, not on any back-door path); it holds no other role | Fit -> Answer | not used |

## Non-causal paths from exposure to outcome

| Path | Open or blocked in the comparison as made | What blocks it, or what would |
|---|---|---|
| E <- Size -> Y | open | adjusting for Size |
| E <- Size -> Tier_signup -> Y | blocked | Tier_signup is controlled for |
| E <- Tier_signup -> Y | blocked | Tier_signup is controlled for |
| E <- Tier_signup <- Size -> Y | blocked | Tier_signup is controlled for (Size would also block it) |
| E <- Fit -> Y | open | nothing measured; Fit is unobserved. Answer, a proxy, can narrow it but cannot close it |
| E -> A90 <- Fit -> Y | **opened by the filter** | keeping every account, not only those active at day 90, leaves it closed |

The causal path E -> Sponsor -> Y is not a bias path. The comparison closed it by controlling for Sponsor, so whatever part of the effect runs through sponsors drops out of the comparison.

## Adjustment set

- **Adjust for:** Size (blocks E <- Size -> Y) and Tier_signup (blocks E <- Tier_signup -> Y). With both conditioned on, the two other paths through Size and Tier_signup are blocked too, and neither variable is a descendant of E. This is a **partial** set: E <- Fit -> Y stays open, because Fit is unmeasured. A full set would need Fit itself, measured before the exposure. Adding Answer, a proxy for Fit, is allowed, but it closes no path and does not change the verdict.
- **Structural overlap check:** Reports is only on the Team and Business plans, so accounts that signed up on a lower plan cannot be exposed. The Tier_signup stratum for lower plans holds no exposed accounts, so the target is restricted to accounts that signed up on Team or Business. The comparison says nothing about the free tier itself, which is a gap to flag for the onboarding decision.
- **Do NOT adjust for:**
  - **Sponsor.** It is a mediator on E -> Sponsor -> Y, so it is a descendant of the exposure. The target is the total effect, so controlling for it removes the part of the effect that runs through sponsors, and the comparison then no longer targets the total effect. The usual intuition that "engaged sponsors retain better, so control for it" is exactly the trap.
  - **A90, and the filter that keeps only active accounts.** It is a descendant of the exposure, and a collider on E -> A90 <- Fit. Keeping only the accounts active at day 90 opens the path E -> A90 <- Fit -> Y, and no measured variable on that path blocks it, so a Reports-and-cancellation association appears through Fit even if Reports does nothing.
- **Selection check on each filter:**
  - *Active at day 90:* inclusion is driven by Reports use (user-stated) and by Fit (assumed). The conditioned node is A90, where E -> A90 <- Fit meet, so it is a collider, and conditioning on it opens E -> A90 <- Fit -> Y. The outcome window starts in month 4, after the filter, so this is not selection on the outcome itself. A separate hypothetical shows the worse case. Suppose the filter had instead kept only accounts that had not cancelled by the time of the pull (RetainedAtPull), with both arrows stated: E -> RetainedAtPull (Reports use keeps accounts) and Y -> RetainedAtPull (cancelling removes them). The conditioned node RetainedAtPull would then be a collider on E -> RetainedAtPull <- Y, and the filter would select on the outcome directly. The collider reading through Fit rests on one assumed arrow (Fit -> A90).

## Open problems

- **Unmeasured common causes:** Fit. Its back-door path E <- Fit -> Y runs through no measured variable, so no eligible measured set blocks it. The signup answer is a proxy captured before the exposure: adjusting for it may narrow the bias, but it cannot close the path.
- **Alternative plausible graphs that change the adjustment set:**

| Alternative | Changes which arrow | Effect on the adjustment set |
|---|---|---|
| The "plan" column holds the plan at the time of the pull, not at signup (the user is "pretty sure" it is the signup plan) | splits the plan into Tier_signup and Tier_pull, and adds Tier_signup -> Tier_pull, E -> Tier_pull (accounts upgrade after using Reports) and Tier_pull -> Y. Each new arrow is a question for the user. | Tier_pull is a descendant of the exposure, so it joins the must-not-adjust list, and the comparison's "plan" control becomes a fourth error. The adjust-for set stays Size plus Tier_signup, which then has to come from billing history. |
| Customer-success managers steer accounts they judge likely to stay toward Reports (the user has not said so) | adds CSM -> E and CSM -> Y, a common cause the graph does not hold yet. Both arrows are questions for the user. | A new back-door path E <- CSM -> Y opens. If CSM steering is logged before the first 30 days end, it joins the adjust-for set; if not, it is a second unmeasured common cause. |

- **Questions for the user:** Does the "plan" column hold the signup plan or the plan at the pull? Do customer-success managers steer accounts toward Reports, and is that logged? Does company size influence executive-sponsor engagement directly? (That arrow would add E <- Size -> Sponsor -> Y, which Size already blocks, so it would not change the set.) How closely does the signup answer track real need? A closer proxy narrows the open Fit path further, but it changes no arrow and does not close the path.

## Verdict

**Likely biased as made.** The comparison controls for a mediator (Sponsor), conditions on a collider (the day-90 active filter), and omits a measured confounder (Size). If those three are corrected, the verdict on the corrected comparison would be **no sufficient back-door adjustment set among the measured variables**, because E <- Fit -> Y stays open. Even then, the comparison could speak only for accounts that signed up on Team or Business plans, because no lower-plan account can use Reports. What would resolve the open path: a measure of the need itself (Fit), captured before the exposure, or an experiment. Other identification strategies, such as the front-door criterion, are outside this audit. The signup answer is only a proxy for Fit: adjusting for it can narrow the bias, but it does not resolve it. One feasible experiment randomizes whether new accounts are prompted to build a report in onboarding. By design it answers a narrower question, the effect of the prompt, because each account still chooses whether to use Reports. This audit recommends an experiment and does not design one.

---

## Evidence caveat

> This audit is a structured aid, not a certification. The method's governing evidence tier is **P (practitioner)**: the graphical rules are mathematically valid given a correct graph and are widely used in applied health research, but the research review found no controlled study showing that drawing a causal graph improves anyone's causal judgment, and in one teaching study students often misclassified mediators. The evidence is **transferred from human health research and is not agent-validated**. The graph is an assumption, and a correct adjustment set on a wrong graph is still wrong. This audit does not establish that Reports keeps customers and computes no effect. See `evidence/dossier.md`.

---

*Note: a plain prompt on this claim would likely say "control for plan tier and company size and the result holds up", or "the effect is confounded, so be careful". This audit does the part such an answer skips. It names Sponsor as a mediator, with its path, so it is left out of the model, and it names the "active at day 90" filter as a collider, with the unmeasured trait that makes it one. It labels the corrected set partial instead of reassuring, and it reports that the answer changes if one column means something other than what the analyst assumed.*
