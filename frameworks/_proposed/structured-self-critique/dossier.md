---
title: Structured Self-Critique
slug: structured-self-critique
generated_status: true
---

<!-- STATUS:GENERATED (gen-site.mjs from frameworks/registry.mjs) - do not edit between these markers -->
<!-- /STATUS:GENERATED -->

## What it is

Structured Self-Critique is a challenge technique from intelligence tradecraft. The team that produced an analysis reviews it before the analysis is finalized. The team assumes that its key judgment is wrong, and then it works through a fixed set of questions about how the judgment was reached. Richards J. Heuer Jr. and Randolph H. Pherson codified it in *Structured Analytic Techniques for Intelligence Analysis*. In the second edition (CQ Press) it is section 9.2 of Chapter 9, "Challenge Analysis", and it sits directly after section 9.1, "Premortem Analysis". This run read that table of contents first-hand on the publisher's page. The third edition's table of contents lists only "8.2 Challenge Analysis Techniques" and does not name the technique, so its place in the current edition is unconfirmed.

This run did not read the book's method section. The only question list it read is a secondary adaptation. A security-analysis textbook chapter on the Open Education Network's Manifold site cites the second edition (pp. 245-249) as the fuller definition, and gives a figure of key questions that the page says is modified from Pherson and Pherson (pp. 198-199), not copied from the second edition. The figure opens by asking what follows if the main conclusion turns out to be wrong. It then asks, in paraphrase, about these topics:

- how reliable the key evidence was, and whether there were significant information gaps;
- what the absence of information should indicate;
- whether contradictory evidence or relevant context was ignored, and whether deception went undetected;
- whether the assumptions were critically evaluated;
- whether diverse perspectives were sought and alternative explanations considered;
- whether common analytic pitfalls were avoided.

The method has two working parts.

1. **The stance.** The authors switch from defending the judgment to attacking it, on their own finished work, before it ships.
2. **The scaffold.** A fixed checklist points that attack at the analytic process: sources, gaps, assumptions, contrary evidence and alternative explanations.

This run reads the stance as the mechanism and the checklist as a scaffold that aims the stance at the process. That split is this run's own reading, made without the book's method section, and the one source read leans partly the other way. The Manifold chapter describes the technique as a deep review of the analytic process behind the findings, which is the scaffold half. The split matters for the overlap test below. If the book's method section turned out to have no adversarial stance, the technique would be a process audit, and the better outcome would be the `audit-reasoning` recipe or a reject.

## When it helps / when it misleads

It helps in three situations.

- **A finished analysis is about to go out and no independent reviewer is available.** The technique is a last gate that the authors can run on their own work.
- **A substance critique could miss a process gap.** An objection to what a conclusion claims may not reveal that a key source was never checked, or that a gap was never named. The checklist asks about how the conclusion was made.
- **The analysis recurs.** A fixed question list gives the same pre-release check across many products of one kind.

It misleads or wastes effort in five cases.

- **The authors share their own blind spots.** The technique is self-administered by design. A team that missed a gap while writing the analysis may miss it again while critiquing it. The library rejected a self-administered cognitive-bias checklist on this ground (registry row `cognitive-bias-checklist`, which cites the bias blind spot literature). Structured Self-Critique asks about process rather than biases, so that rejection does not transfer directly, but the same caution applies.
- **The agent form critiques itself in the same context.** Experiments on language models show that a model that re-reads and critiques its own answer, with no new information, often fails to improve the answer and can make it worse (Huang et al. 2024; Kamoi et al. 2024). Those studies tested generic self-correction prompts on question-answering and reasoning tasks. They did not test a checklist about sources and assumptions, so they bound the agent form rather than refute the technique.
- **The checklist becomes a ritual.** A list that is answered "yes" line by line adds confidence without adding scrutiny. The checklist only works when each answer must name a specific source, gap or alternative.
- **Role-played dissent is weaker than real dissent.** The authors play their own critics. The shipped `think-red-team-light` dossier records that role-played devil's advocacy does not reproduce the gains of authentic minority dissent (Nemeth, Brown and Rogers 2001, as cited there). For a high-stakes judgment, a real dissenting reviewer is the stronger check.
- **The problem is a plan's failure over time, not a judgment's soundness.** That job belongs to `think-premortem`.

## What the evidence says

**Governing tier: P (practitioner).** The technique is codified tradecraft in a widely used handbook. This run found no controlled study of Structured Self-Critique itself. The evidence lines below test the family it belongs to, an adjacent verification aid, or generic self-correction in language models. None of them tests this move, so none of them can raise or lower the grade by transfer.

**The structured analytic technique family is largely unvalidated.**

- Artner, Girven and Bruce (2016), a RAND report, found that the US Intelligence Community emphasizes structured analytic techniques but has made little effort to assess whether they measurably improve analysis. Their pilot found that a minority of the analyses that used the techniques addressed a broader range of potential outcomes than other analyses. The landing page gives no sample sizes, and the authors say their preliminary work offers no definitive conclusions. This run read the report's landing page and key findings first-hand, not the full report.
- Mandel, Karvetski and Dhami (2018, *Judgment and Decision Making* 13(6): 607-621) tested Analysis of Competing Hypotheses, a sibling technique, with intelligence analysts. It failed to improve accuracy. The control group was slightly more accurate and more coherent than the group that used the technique. Coherentizing and then aggregating the analysts' judgments substantially improved accuracy instead, cutting mean absolute error by 61 percent. This run read the abstract first-hand. The study shows that one sibling technique failed a controlled test. It does not test Structured Self-Critique.
- Coulthart's 2015 doctoral dissertation (University of Pittsburgh) was read by the verifier at abstract level (University of Pittsburgh D-Scholarship record). The abstract describes a systematic review of a random sample of more than 2,000 studies, covering 12 core techniques, and reports moderate to strong evidence for three techniques: Analysis of Competing Hypotheses, brainstorming and devil's advocacy. The abstract does not say whether Structured Self-Critique was one of the 12 techniques reviewed, and the published 2017 article was not reached. Structured Self-Critique is not among the three.
- Chang, Berdini, Mandel and Tetlock (2018, *Intelligence and National Security* 33(3): 337-356, "Restructuring structured analytic techniques in intelligence", doi 10.1080/02684527.2017.1400230; record confirmed by the verifier through CrossRef) is cited by Mandel and Tetlock (2018, *Frontiers in Psychology*) for two points: the intelligence community gives little attention to noisy, unsystematic error, and the techniques may amplify noise by leaving many implementation decisions to analysts. This run did not read the paper. It carries no weight here.

**An adjacent human line: checklists at the verification stage.** Sibbald, de Bruin and van Merrienboer (2013, *Medical Education* 47(3): 301-308) had 15 experts interpret 18 electrocardiograms under four conditions. A checklist used while verifying a diagnosis corrected more errors than verification without one, about 0.29 against 0.03 errors corrected per ECG. Across all conditions, checklist use cut net errors from about 1.04 to about 0.39 per ECG. The abstract, read by the verifier through CrossRef, also states that the checklist did not raise cognitive load. This run read the abstract on the university repository page through the fetch tool, which summarized it. The checklist was a content checklist for one diagnostic task, used by individual experts, not a generic critique list used by a team. This line supports the idea that a verification-stage checklist can catch errors. It cannot raise this method's tier, because it tests a different aid in a different domain.

**The agent line bounds the self-administered form.**

- Huang et al. (2024, ICLR), "Large Language Models Cannot Self-Correct Reasoning Yet", tested intrinsic self-correction, in which a model reviews its own answer without external feedback. This run read Table 3 first-hand in the arXiv HTML version. With gpt-3.5-turbo-0613 on CommonSenseQA, accuracy fell from 75.8 with standard prompting to 38.1 after one round of self-correction and 41.8 after two. On GSM8K it moved from 75.9 to 75.1 after one round and 74.7 after two, and on HotpotQA from 26.0 to 25.0.
- Kamoi et al. (2024, *Transactions of the ACL* 12: 1417-1440) surveyed the field. They found no prior work showing that prompted models correct themselves successfully with their own feedback, except on tasks exceptionally suited to self-correction. Self-correction worked better with reliable external feedback. This run read the abstract first-hand on the ACL Anthology page.
- Madaan et al. (2023), "Self-Refine", is the counter-line. Iterative self-feedback and refinement improved task performance by about 20 percent absolute on average across 7 tasks, from dialog response generation to mathematical reasoning. This run read the arXiv abstract first-hand. The page names no venue, so the venue is unconfirmed here. Kamoi et al. (2024) argue that several such results rest on tasks well suited to self-correction or on unfair evaluation.

These studies tested generic self-review prompts, not a team checklist about sources, gaps and assumptions. The honest reading is narrow. A same-context critique that adds no new information is not a reliable correction for an agent. A critique works better when it brings in something the author did not have, such as a fresh context, an external check or a real dissenter. This reading softens the preliminary row, which said the agent line "points the other way". The agent line bounds the self-administered form, and it does not show that the technique fails.

**Split and transfer.** The honest read is P for the human practice, with no transfer that raises it. The agent line is mixed and bounding. The governing tier is P.

## Why it is or is not a skill here

**Verdict: Fold into `think-red-team-light`. The preliminary row is reproduced.**

The test maps each working part to the shipped skill text that already carries it.

| Working part | Where the library already carries it | Overlap |
|---|---|---|
| Stance: attack the judgment on your own finished work before it ships | `think-red-team-light`: its "When to Use" lists pressure-testing the agent's own confident output, and step 2 adopts a genuinely adversarial stance against the thesis | High |
| Who runs it: the authoring team | `think-red-team-light` step 2 deliberately departs from this. Where a fresh subagent is available, it builds the objections from the thesis and its evidence only, without the reasoning or drafts that produced it | Opposed, on purpose |
| Question: how reliable is the key evidence? | `think-evidence-vs-inference-sort` sorts claims into evidence, inference and assumption, and flags anything uncited | High on this item |
| Question: what are the gaps, and what does absent information indicate? | `think-consider-the-unknowns` enumerates the evidence not in hand and re-rates confidence against the gap | High on this item |
| Questions: were assumptions evaluated, was contrary evidence ignored, were alternatives considered? | `think-ladder-of-inference-check` flags the riskiest leap and tests an alternative interpretation; `think-what-would-have-to-be-true` ranks the load-bearing assumptions | High on these items |
| Question: were diverse perspectives sought? | `think-parallel-perspectives-review`; `think-authentic-dissent` for real rather than constructed dissent | Medium |
| Questions: did deception go undetected, were agency and structural factors considered? | No shipped skill | None, but these are domain prompts for intelligence work, not a general move |

The stance is shared with `think-red-team-light` well above the 20 percent ceiling. The checklist content is spread across six shipped skills, and three of them already run as the `audit-reasoning` recipe (`think-evidence-vs-inference-sort`, then `think-ladder-of-inference-check`, then `think-parallel-perspectives-review`). Once both parts are mapped, no distinct durable move remains. The method is not a Build.

**Why red-team-light is the home.** The stance is the mechanism, and the stance lives in `think-red-team-light`. That skill also carries the correction that the agent evidence calls for. It moves the critique out of the author's context when it can, which the self-administered technique does not do. The target holds mainly because the prior tag stands and this run found no sourced reason to overturn it, not because the evidence singles out red-team-light.

**The precedent cuts both ways.** The `cognitive-bias-checklist` row ended in reject, not fold. Its overlap was diffuse, and no single shipped skill subsumed the scan. That row also said a fixed taxonomy "is a prompt, not a move" and belongs as an optional reference inside `think-red-team-light` or `think-ladder-of-inference-check`. The checklist half of Structured Self-Critique is diffuse in the same way, as the table shows. This method folds rather than being rejected because it also has a stance, and the stance concentrates in one shipped skill. The bias scan had no such stance.

**The runner-up homes, and why each loses.**

- **The `audit-reasoning` recipe** carries most of the checklist content. It lacks the stance and the pre-release posture, so it covers the scaffold and not the mechanism. A recipe verdict would also duplicate a recipe that already exists.
- **`think-premortem`** is Heuer and Pherson's adjacent technique, section 9.1 in the second edition. It shares the "assume it went wrong" reframe. It aims that reframe at a plan's failure over time and converts causes into tripwires and kill criteria. Structured Self-Critique aims at the soundness of a judgment. `think-red-team-light`'s own "When NOT to Use" routes failure over time to the premortem, which keeps that boundary.

**The boundary with the draft-blind verification candidate.** A draft-visible critique that builds objections is this fold. The separate `draft-blind-verification` candidate writes claim-level verification questions and answers each one independently. Its vetted dossier corrected the earlier boundary: its distinctness rests on that claim-verification move, and blindness to the draft is the constraint that makes the move work best. Structured Self-Critique asks process questions about the whole analysis and answers none of them independently, so the boundary holds.

**What a fold would add to `think-red-team-light`.** A fold would add an optional seed list of process questions to step 2: how reliable the key evidence is, what is missing or anomalous, which assumption matters most if it is wrong, and which alternative explanation was set aside. The objections would then cover how the analysis was made as well as what it claims.

## Lineage and who to read

- **Heuer and Pherson, *Structured Analytic Techniques for Intelligence Analysis*, 2nd edition (CQ Press), section 9.2.** This is the primary codification. Read the method section itself, which this run did not reach.
- **The security-analysis textbook chapter on OEN Manifold (chapter 11, "Written Reports and Verbal Briefings").** It shows how a teaching text adapts the question list and places it first in a three-step review, ahead of a self-review and a devil's advocacy challenge. The page names no author.
- **Artner, Girven and Bruce (2016), RAND RR-1408.** Read this for the state of validation of the technique family.
- **Mandel, Karvetski and Dhami (2018).** This is a controlled test of a sibling technique, and it failed.
- **Huang et al. (2024) and Kamoi et al. (2024).** These are the agent-side limits on self-review without new information.
- **The shipped `think-red-team-light` dossier.** It records the consider-the-opposite evidence that grades the home skill at M, and the Nemeth caveat on constructed dissent. That M grade belongs to the home skill's own move and does not transfer to this fold row.

## Sources and how each was read

Every page this run marks as read first-hand was read through the fetch tool, which returns a model summary of the page rather than its raw text. That includes Table 3 of Huang et al. (2024). The figures were checked in those summaries, and the 75.8 to 41.8 CommonSenseQA result also matches the repository's 2026-10-20 verifier record for `draft-blind-verification`.

| # | Source | What it measured or states | How this run read it | Grade of the line |
|---|---|---|---|---|
| 1 | Heuer and Pherson, *Structured Analytic Techniques for Intelligence Analysis*, 2nd ed., CQ Press, section 9.2 | Codifies the technique; places it after Premortem Analysis in "Challenge Analysis" | Table of contents first-hand on the SAGE/CQ Press page; method section not read | P (practitioner) |
| 2 | Security Analysis Text, chapter 11, OEN Manifold (no author named), citing Heuer and Pherson 2nd ed. pp. 245-249 | Adapted list of key questions | Page read first-hand through the fetch tool | P (secondary adaptation) |
| 3 | Artner, Girven and Bruce (2016), *Assessing the Value of Structured Analytic Techniques in the U.S. Intelligence Community*, RAND RR-1408 | Little effort to assess the techniques; pilot of interviews and product review | Landing page and key findings first-hand; full report not read | Bound on the family (descriptive) |
| 4 | Mandel, Karvetski and Dhami (2018), *Judgment and Decision Making* 13(6): 607-621 | Analysis of Competing Hypotheses failed to improve accuracy; coherentizing then aggregating cut mean absolute error by 61 percent | Abstract first-hand on the Cambridge page | Controlled test of a sibling, not of this move |
| 5 | Sibbald, de Bruin and van Merrienboer (2013), *Medical Education* 47(3): 301-308, doi 10.1111/medu.12080 | 15 experts, 18 ECGs; a verification-stage checklist corrected more errors and cut net errors | Abstract on the Maastricht repository page, through the fetch tool's summary | Adjacent aid, transferred; cannot raise the tier |
| 6 | Huang et al. (2024), ICLR, arXiv 2310.01798 | Intrinsic self-correction lowered or did not raise accuracy (Table 3 figures above) | Abstract and Table 3 first-hand | Agent bound on the self-administered form |
| 7 | Kamoi et al. (2024), *Transactions of the ACL* 12: 1417-1440 | Prompted self-correction is shown only on tasks exceptionally suited to it; external feedback helps | Abstract first-hand on the ACL Anthology | Agent bound (review) |
| 8 | Madaan et al. (2023), "Self-Refine", arXiv 2303.17651 | About 20 percent absolute average gain across 7 tasks with self-feedback | Abstract first-hand; venue not shown on the page | Agent counter-line |
| 9 | Coulthart (2015), doctoral dissertation, University of Pittsburgh | Moderate to strong evidence for three techniques, not this one | Abstract read by the verifier | Not used for the grade |
| 10 | Chang, Berdini, Mandel and Tetlock (2018), *Intelligence and National Security* 33(3): 337-356 | Cited by Mandel and Tetlock (2018) for noise in how the techniques are implemented | Record confirmed through CrossRef by the verifier; paper not read | Not used for the grade |

## Numeric claims self-check

- 75.8, 38.1 and 41.8 (CommonSenseQA); 75.9, 75.1 and 74.7 (GSM8K); 26.0 and 25.0 (HotpotQA): Huang et al. (2024), Table 3, read first-hand.
- 61 percent reduction in mean absolute error: Mandel, Karvetski and Dhami (2018), abstract, read first-hand.
- 15 experts, 18 ECGs, 0.29 against 0.03 errors corrected, 1.04 against 0.39 net errors: Sibbald et al. (2013), abstract, read through the fetch tool's summary.
- About 20 percent across 7 tasks: Madaan et al. (2023), abstract, read first-hand.
- More than 2,000 studies: Coulthart (2015), abstract read by the verifier, no weight in the grade.
- Pages 245-249: the Manifold chapter's citation of the second edition, read first-hand; not checked against the book.
- 20 percent overlap ceiling: the library's own selection bar in `docs/contributing.md`, not a research figure.

No other numeric claim appears in this dossier.

## What this run could not reach

- The method section of Heuer and Pherson, so the book's own question list and steps are unconfirmed.
- Whether the third edition keeps the technique, and under what name.
- The full RAND report, which the DTIC copy refused with HTTP 403.
- The full texts of Coulthart (2015 or 2017) and Chang et al. (2018).
- A second copy of the Mandel et al. paper on the SJDM site, which refused the connection. The Cambridge copy was read instead.
- Any controlled test of Structured Self-Critique in people or in agents. None was found, and the grade does not depend on finding one.
