---
name: think-red-team-light
description: Produces an adversarial critique by constructing the strongest case against a proposal or thesis (the best objections an intelligent adversary would raise), then judging which objections actually land and what would rebut them. Use when a plan has too-easy consensus and needs pressure-testing, or to steelman the opposition before committing.
license: Apache-2.0
metadata:
  id: thinking-framework-skills.red-team-light
  family: assumption-and-belief-challenge
  evidence-tier: "M"
  version: 0.1.0
  standard: "0.8"
---
<!-- thinking-framework-skills | https://github.com/product-on-purpose/thinking-framework-skills | Apache-2.0 -->
# Red Team Light

Plans that reach easy consensus go untested. This skill suspends the cooperative stance and constructs the strongest case against a single proposal or thesis: the best objections a motivated, intelligent adversary would raise (steelman, not strawman), then judges which land and what would rebut them. The output is an **adversarial critique**. Honest limit: an AI red team is constructed, role-played dissent, and role-played dissent does not match genuine dissent (Nemeth) - so for high stakes it flags whether a real dissenting view should be sought, not just the model's.

## When to Use

- A plan has too-easy consensus and nobody is really arguing the other side.
- Before committing to a strong thesis or recommendation.
- To pressure-test the agent's own confident output.

## When NOT to Use

- When the team needs alignment and buy-in more than another critique.
- When you need failure causes over time (use premortem) or a rounded multi-lens view (use parallel perspectives).
- If it would only produce performative contrarianism rather than the strongest objections.

## Instructions

When asked to red team, follow these steps:

1. **State the thesis fairly** in one or two sentences - the proposal being attacked, in its strongest honest form.
2. **Build the strongest objections.** Where a fresh subagent is available, give it only the thesis as stated in step 1 and the evidence the thesis rests on, never the reasoning or drafts that produced it, and let it build the objections there, since a subagent that never argued for the thesis beats this context merely told to suspend its cooperative stance; without one, build them here. Adopt a genuinely adversarial stance and construct the best case against it: where it is weakest, what an informed critic or competitor would attack, what evidence cuts against it. Steelman, do not strawman.

   Optional, to aim the objections at how the thesis was reached as well as at what it claims: seed the critique with these questions, folded in from Structured Self-Critique. Each one can be answered from the thesis and its evidence alone, so each fits the fresh subagent.
   - **Uncertainty:** does the question have one findable answer, or does it depend on how unknown factors play out, and does the thesis claim more confidence than that allows?
   - **Load-bearing assumptions:** which one or two assumptions would sink the thesis if wrong, how well supported is each, and what could make it wrong?
   - **Diagnostic evidence:** which evidence actually rules out the alternatives, and could each item be read to fit another explanation?
   - **Gaps:** what information is missing or out of date, and how much should that lower confidence?
   - **Missing evidence:** what would you expect to see if the thesis were true that is not there?
   - **Outside forces:** what change, independent of the thesis, could decide whether it holds?
   - **Deception:** does any source the thesis relies on have a motive and the means to mislead?

   Each answer must name a specific assumption, gap or item of evidence, because a list answered "yes" line by line adds confidence without adding scrutiny. The method's process questions (whether alternatives were weighed, what evidence was set aside, which models of the decision were considered, whether the right expertise was consulted) need the reasoning trail, which the subagent never sees, so they are left out. To audit how the conclusion was reached, use `think-ladder-of-inference-check`.
3. **Rank by force.** Order the objections by how much damage they do if true, not by how easy they are to raise.
4. **Test each.** For the top objections, state how the thesis would have to answer them, and whether it plausibly can.
5. **Verdict.** Say which objections are decisive (would sink or substantially change the plan) and which are survivable. For high stakes, note whether a real, independent dissenting view should be sought, given this is constructed dissent.
6. **Emit the critique** per `references/TEMPLATE.md`.

## Output Format

Use the template in `references/TEMPLATE.md`. The deliverable is the ranked objections with verdicts, not prose.

## Quality Checklist

Before finalizing, verify:

- [ ] Objections are steelmanned (strongest form), not strawmen.
- [ ] They are ranked by force, not by ease.
- [ ] Each top objection has how the thesis must answer it.
- [ ] The verdict names which objections are decisive.
- [ ] It notes whether genuine (not constructed) dissent should be sought for high stakes.
- [ ] The output is the adversarial critique artifact, not prose.

## Evidence

Tier **M** (transferred, flagged). Adversarial review (red teaming, from military/intelligence/security practice) surfaces objections cooperative review misses, and the skill's core operation - suspend the first agreeable framing and construct the strongest contrary case - is the "consider the opposite" move shown in controlled human debiasing studies to reduce biased assimilation, anchoring and overconfidence (Lord, Lepper & Preston 1984; Mussweiler, Strack & Pfeiffer 2000; Hirt & Markman 1995). The steelman / rank-by-force / rebuttal-test / verdict structure is artifact craft layered on that same evidenced move, not a different untested one, so the M-tier evidence is this skill's own rather than a cousin's. Re-graded P -> M (transferred) 2026-06-19. **Still flagged:** Nemeth et al. (2001) found role-played dissent does not replicate the reasoning gains of authentic dissent, and an AI red team is constructed dissent, so it is a blind-spot finder, not a substitute for a real dissenter. All the evidence is human-subject and transferred, not AI-validated, which is why the grade is M and not S. The optional seed questions in step 2, folded in from Structured Self-Critique on 2026-12-12, are graded P: codified intelligence tradecraft with no controlled test. Full grading: `evidence/dossier.md`.

## Examples

See `references/EXAMPLE.md` for a completed critique.
