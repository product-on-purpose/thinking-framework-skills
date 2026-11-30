---
name: think-causal-dag-adjustment-check
description: Audits an observational causal claim by drawing the user's stated causal graph as an edge list, giving each variable a role (confounder, mediator, collider), and deriving what the comparison must adjust for and what it must not, including a sample filtered on a collider. Use when a causal conclusion rests on data nobody randomized - users who adopted a feature retained better, teams on a tool had fewer incidents - or an analysis controls for a list of variables or keeps only survivors, renewers or respondents. Stops at the adjustment set and its assumptions; never certifies the claim or computes an effect. Not for feedback loops, a single case, or running an experiment.
license: Apache-2.0
metadata:
  id: thinking-framework-skills.causal-dag-adjustment-check
  family: systems-and-consequences
  evidence-tier: "P"
  version: 0.1.0
  standard: "0.8"
---
<!-- thinking-framework-skills | https://github.com/product-on-purpose/thinking-framework-skills | Apache-2.0 -->
# Causal DAG Adjustment Check (causal adjustment audit)

Someone compares two groups nobody assigned and concludes that one thing caused the other: "accounts that used the feature churned less". The instinct is to control for everything available and to look only at the cases that are easy to see. Both habits can manufacture the result. This skill performs one distinct move: **draw the assumed causal graph behind the comparison, give every variable its structural role, and derive both what the comparison must adjust for and what it must not.** A confounder (a common cause of the exposure and the outcome) must be blocked. A mediator (a variable on the path from the exposure to the outcome) must not be adjusted for when the target is the total effect, because that removes part of the effect itself. A collider (a common effect of two variables), and any sample selected on a collider, must not be conditioned on, because that opens a path that was closed. The skill reads the shape of the graph and stops at the adjustment set and the assumptions it rests on. It never computes an effect, a probability or a counterfactual, and it never certifies a causal claim. The output is a **causal adjustment audit**, a structured artifact, not prose.

## When to Use

- Someone draws a causal conclusion from data nobody randomized: "users who adopt X retain better", "regions with the program had fewer incidents", "teams on the tool had fewer outages".
- An analysis "controls for" a list of variables and nobody has asked whether each one belongs in the model. Controlling for everything available is the default this skill corrects.
- The sample was filtered. Only survivors, hires, renewers, respondents or "active" accounts were kept, and the filter may itself be a common effect of the exposure and the outcome.
- Two people disagree about a causal claim, and drawing the graph would show which arrow they disagree about and whether that arrow changes what to adjust for.

## When NOT to Use

- **The exposure was randomized, or an experiment is cheap.** Random assignment answers the back-door question by design. Designing and reading the experiment belongs to the sibling pm-skills library (`measure-experiment-design`, `measure-experiment-results`), so hand the question there instead of designing the test here. After randomization the only residual check is not to condition on anything the treatment could have affected.
- **The situation feeds back on itself.** A DAG cannot contain a loop, and growth that funds more growth or a fix that recreates its own problem is a dynamics question. Use `think-causal-loop-diagrams` for feedback, signs and dominance. If the user insists on a DAG, unroll the loop over time and say that this adds assumptions.
- **The question is about one case.** "Why did this particular outage, deal or churn spike happen?" with rival stories and mechanism-level evidence is `think-process-tracing`. This skill judges a comparison across many units, not one outcome.
- **The task is estimation.** A hazard ratio, a regression coefficient, a probability or a counterfactual is statistical work this skill refuses. It says what a comparison needs, and a statistician or analysis tooling does the computing. It also does not discover a graph from data.
- **Nobody can state any structure.** If the user knows nothing about how the variables relate and will not accept stated assumptions, there is no graph to audit. Say so and stop. Do not fill the gap with a graph of your own.
- **The wish is to label a claim as fact or inference.** Sorting statements by epistemic status is `think-evidence-vs-inference-sort`. This skill applies after a causal claim is already on the table and the question is which comparison would license it.

## Instructions

When asked whether an observational comparison supports a causal claim, follow these steps:

1. **Name the claim and the comparison as actually made.** State the exposure, the outcome, the target (the total effect of the exposure on the outcome, unless the user says otherwise), and everything the comparison did: each variable controlled for, each filter applied to the sample, and how and when each variable was measured. If the comparison is not observational, or is a loop, a single case or an estimation request, stop and route per When NOT to Use.
2. **Collect the arrows from the user.** Ask the user how the variables influence each other, in plain words ("does renewal depend on satisfaction?"). Write each arrow as `A -> B` and tag its basis: **user-stated**, **cited** (the user names a source), or **assumed** (a guess the user accepts as an assumption). **Never invent an arrow.** If you think an arrow may exist that the user did not state, ask about it. Until the user answers, it is not in the base graph and appears only in the open questions and the alternative-graph test. Do not present a graph you generated as a finding, because a model's own recall of causal structure is unreliable.
3. **Check that the graph is acyclic.** If the stated arrows close a loop, stop and route to `think-causal-loop-diagrams`, or unroll the loop over time and record the extra assumptions.
4. **Assign each variable its role, with the path.** Derive roles from the edge list alone. Where a fresh subagent is available, hand it only the edge list, the exposure and the outcome, so that the conclusion someone hopes for never shapes the roles; a pass that never saw the claim beats this context merely told to ignore it. Label each variable as a **confounder**, a **mediator**, a **collider**, a **descendant** of the exposure or of a collider, or **other**. For every confounder, mediator and collider, write the exact path that gives it that role. Test the mediator role first, because people get it wrong far more often than the confounder role: for each variable the comparison already controls for, ask whether the exposure could affect it. A variable measured after the exposure is a warning sign, not a proof, so check the arrows.
5. **List the non-causal paths and the filters.** Write each back-door path between the exposure and the outcome and mark it open or blocked in the comparison as made. For each filter on the sample, ask what drives inclusion. If the exposure and the outcome, or their causes, both point into the filter, it is a collider, and keeping only those cases opens a path. If inclusion simply depends on the outcome itself, say that plainly: it is selection on the outcome, not a collider through a third variable.
6. **Derive the adjustment set and the must-not-adjust list.** The adjust-for set must block every back-door path using variables that were measured, leave the causal path open, and open no collider path. The must-not-adjust list names every mediator, collider and descendant, and every filter that selects on a collider, each with its reason. State both halves every time, even when one is empty.
7. **Test alternative graphs.** For every arrow tagged assumed, and for every plausible arrow the user was unsure about or that is missing, ask whether a different plausible graph changes the adjustment set. Report each alternative that does. Where a fresh subagent is available, hand the challenge to one that sees the base graph and the question "which plausible arrow, added or removed, would change the set?", and still treat every arrow it returns as a question for the user, never as a finding. Digitale, Martin and Glymour (2022) advise exactly this check.
8. **Record the open problems.** Name every unmeasured common cause of the exposure and the outcome. No drawing removes one. If a common cause is unmeasured, the honest verdict is "not identifiable from the measured variables", together with what would be needed: a measured proxy, a variable captured before the exposure, or an experiment (a handoff to pm-skills).
9. **Give one verdict, and emit the audit.** Use only these three verdicts about the comparison as made: it is **likely biased** (and how, naming each error), **adequate under the stated graph** (conditional on every arrow, and never a certification), or **not identifiable from the measured variables**. Where the corrected comparison would earn a different verdict, say which. Emit the causal adjustment audit per `references/TEMPLATE.md`, with the evidence caveat. Compute no effect size, no probability and no counterfactual.

## Output Format

Use the template in `references/TEMPLATE.md`. The deliverable is the filled causal adjustment audit: the claim and the comparison as made, the edge list with each arrow's basis, the role table with a path for each role, the adjust-for and must-not-adjust lists, the selection check on each filter, the open problems and alternative graphs, and one of the three verdicts. It is not a prose essay and it contains no computed effect.

## Quality Checklist

Before finalizing, verify:

- [ ] Every arrow in the base graph is tagged user-stated, cited or assumed, and none was generated by you. Arrows you suspected are in the open questions, not the base graph.
- [ ] The target is named (total effect unless stated), and the graph is acyclic.
- [ ] **The mediator half was tested.** Every variable the comparison controlled for was asked "could the exposure affect this?" before it was kept, and every mediator or descendant of the exposure appears on the must-not-adjust list with its path.
- [ ] **The collider half was tested.** Every filter on the sample was checked for what drives inclusion, and a filter that selects on a collider, or on the outcome itself, is named as such.
- [ ] Each confounder, mediator and collider carries the exact path that gives it that role.
- [ ] Both halves are stated: what to adjust for and what NOT to adjust for. The adjust-for set uses only measured variables and blocks every back-door path.
- [ ] At least one plausible alternative graph was tested, and any that changes the adjustment set is reported, not hidden.
- [ ] Unmeasured common causes are listed as open problems, and the verdict is "not identifiable" when one cannot be blocked.
- [ ] The verdict is one of the three allowed, and nothing in the audit certifies the causal claim.
- [ ] No effect, probability or counterfactual was computed, and no randomized experiment was designed (that is a handoff to pm-skills).
- [ ] The output is the audit artifact, not prose, and the evidence caveat is carried through.
- [ ] No overclaiming: the evidence is practitioner-grade and transferred from human health research (see `evidence/dossier.md`).

## Evidence

Tier **P** (practitioner). The graphical rules are mathematically proven and widely used in applied health research: Pearl (1995) proved the back-door criterion sufficient given a correct graph, and the methods literature documents the harms the "do not adjust" half prevents (overadjustment on mediators, endogenous selection bias on colliders). That work establishes validity, not better judgment, and no controlled study shows that drawing a DAG improves anyone's causal reasoning. A grade of S on that pedigree was rejected, and a grade of C was rejected because the move is tested in use. The one cautionary study is a teaching experiment: students rarely misclassified confounders but often misclassified mediators and competing exposures (Ellison 2021), which is why the checklist tests the mediator half. The agent evidence is mixed, and models are unreliable at naming causal structure on their own, which is why every arrow comes from the user or is flagged. All of it is transferred from human health research and is not validated for AI-augmented use. The skill ships as a structured audit aid, never as a certifier of causal claims. Full grading, sources, and caveats: `evidence/dossier.md`.

## Examples

See `references/EXAMPLE.md` for a completed causal adjustment audit on a real decision.
