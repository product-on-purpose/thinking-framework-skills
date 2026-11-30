# Eval cases: think-causal-dag-adjustment-check

> Trigger and output evaluation, derived from `SKILL.md` and `evidence/dossier.md`. These are the cases to check by hand, or to run through the eval harness.

## Should trigger

- "Our analytics team says accounts that turned on the Reports feature in their first month churned a lot less, and product wants to cite that to justify a bigger push. They controlled for plan tier and the exec sponsor's engagement score, and only looked at accounts still active at day 90. Does that comparison hold up?"
- "We are reading the data on whether our mentoring program improves promotion rates. Only people who stayed at least two years are in the dataset, and the analysts adjusted for job satisfaction measured at the end of year one. Which of those choices is a problem?"
- "The data team plans to control for twelve columns in a study of whether the new checkout flow raises repeat purchases. Tell me which belong in the model and which would bias it. Here is what I know about how the variables relate: device type drives both who sees the flow and how often they buy, and the flow changes basket size, which changes repeat purchases."
- "Teams that adopted the canary tooling have fewer Sev-1 incidents, but only services on the quarterly reliability review list are in the sheet, and a service lands on that list if it had an incident or if its team adopted the tooling. Can I say the tooling reduces incidents? Draw out what the comparison needs."
- "Two of us disagree about whether 'we control for tenure' fixes this retention comparison. Lay out the causal story each of us assumes, show which arrow we disagree about, and tell me whether it changes what we should adjust for."
- "In this observational dataset the patients who took the supplement had better outcomes. The clinic adjusted for blood pressure measured after they started taking it. Tell me what should and should not be adjusted for, and what we still could not conclude."

## Should NOT trigger (wrong tool / near-miss)

- "Our signups and our support load keep pushing each other up: more growth brings more tickets, more tickets slow onboarding, slower onboarding costs signups. Map why this keeps happening and which part dominates." (a situation that feeds back on itself is think-causal-loop-diagrams; a causal graph for an adjustment check cannot contain a loop, so this is the wrong tool.)
- "Why did this one customer cancel last Tuesday? Support says price, the account exec says a missing integration, and I have the call notes and the billing log." (rival explanations for a single outcome in one case, adjudicated by within-case evidence, are think-process-tracing; an adjustment check judges a comparison across many units, not one case.)
- "We can randomly assign half of next month's signups to see the new onboarding checklist. Design the test, the sample size and the success metric." (designing a randomized experiment belongs to the pm-skills measurement skills, not to a thinking method; random assignment answers the confounding question by design, so no tool in this library is the right one.)
- "Run a regression on our retention data, control for company size and plan, and give me the effect with a confidence interval." (computing an effect estimate is statistical work that this library does not do, so no tool here is the right one; deciding which variables belong in the model is a separate question.)
- "Which of the things we are assuming about this pricing change have to be true for it to pay off, and which one is shakiest?" (listing the forward truth-conditions of a plan is think-what-would-have-to-be-true; there is no existing observational comparison to audit.)
- "Sort the statements in this memo into facts we measured, inferences we drew and guesses, and tag each one with how sure we are." (labelling claims by epistemic status is think-evidence-vs-inference-sort; no comparison or sample is being audited for what to adjust for.)

## Output checks (a good output must)

- [ ] State the **claim, exposure, outcome and target**, and list every variable the comparison **controlled for** and every **filter on the sample**, as actually made.
- [ ] Give the graph as an **edge list in which every arrow is tagged** user-stated, cited or assumed. **Never invent an arrow**; an arrow the user did not state appears only as a question or in the alternative-graph test.
- [ ] Give each variable a **role** (confounder, mediator, collider, descendant or other) with the **exact path** that gives it that role.
- [ ] **Test the mediator half:** ask of every variable already controlled for whether the exposure could affect it, and put each mediator or descendant of the exposure on the **do-not-adjust list** with its path.
- [ ] **Test the collider half:** check what drives inclusion in every filter, and name a filter that selects on a collider, or on the outcome itself, as such.
- [ ] State **both halves**: the adjust-for set (measured variables only, blocking every back-door path) and the **do-not-adjust list**.
- [ ] Test **at least one alternative graph** and **report any that changes the adjustment set**.
- [ ] List **unmeasured common causes** as open problems, and return "not identifiable from the measured variables" when one cannot be blocked.
- [ ] Give **one of the three verdicts** (likely biased as made, adequate under the stated graph, not identifiable) and **never certify** the causal claim.
- [ ] **Compute no effect, probability or counterfactual**, and treat a randomized experiment as a **handoff to pm-skills**, not something to design.
- [ ] Deliver the **causal adjustment audit** artifact, with the evidence caveat, not prose.
- [ ] Not overclaim: the evidence is practitioner grade (P), **transferred from human health research and not agent-validated**, and the graph is an assumption.

## Value vs unaided baseline

Asked whether an observational comparison supports a causal claim, a strong model tends to say that the result "may be confounded" and to recommend controlling for plausible confounders such as size or tenure. It rarely separates what to adjust for from what must not be adjusted for. In particular it tends to treat any variable that correlates with both the exposure and the outcome as a confounder, so it advises controlling for a mediator, or keeping a sample that was filtered on a collider, and it says nothing about the path that makes either a mistake. It also tends to supply arrows of its own from general knowledge and to present the resulting graph as if it were a finding, and it seldom asks whether a different plausible graph would change the answer. This skill forces the discipline: every arrow carries its basis, every role carries its path, the mediator and collider rules are applied to the controls and the filters actually used, alternative graphs are tested, and an unmeasured common cause produces an honest "not identifiable" instead of a reassuring adjustment set. It also stops where the evidence stops, with no computed effect and no certification.
