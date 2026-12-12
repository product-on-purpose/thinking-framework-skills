# Wave-4 vetting: the ten fold rows (2026-11-30)

> **Status: vetted on 2026-11-29 and 2026-11-30, and decided by the maintainer on 2026-12-04. The nine admitted rows were admitted on 2026-12-04, in the admission PR, and `structured-self-critique` stays staged as a preliminary row. See [Maintainer decisions (2026-12-04)](#maintainer-decisions-2026-12-04).** The ten preliminary fold rows that wave 4 recorded on 2026-10-19 and 2026-10-20 were each vetted with the `think-research-framework` engine and then adversarially verified, by the same method as [the documentation-candidate vetting](2026-11-29-wave4-doc-vetting.md) and [the build-candidate vetting](2026-10-20-wave4-vetting.md). Every engine kept the verdict fold. Six rows were reproduced in full, four tiers moved, and one verifier disputes a fold target. The staged files sat in `frameworks/_proposed/<slug>/`, and `frameworks/registry.mjs` was unchanged until the admission PR of 2026-12-04, which moved nine of them. Only `frameworks/_proposed/structured-self-critique/` remains staged.

## Outcome at a glance

**All ten rows stay folds, and no verifier disputes a verdict.** Each verifier agreed with its engine's verdict. Each verifier also agreed with its engine's tier, though two agreed with a caveat. One verifier disputes the fold target. Every engine tier move is downward, toward the weaker grade.

| Candidate | Preliminary row (target, tier) | Engine verdict, target and tier | Verifier on the verdict | Verifier on the target | Verifier on the tier |
|---|---|---|---|---|---|
| `structured-self-critique` | fold, `red-team-light`, P | Fold, `red-team-light`, P (reproduced) | Agrees | **Disputes**: unresolved, or `ladder-of-inference-check` | Agrees (medium; a strict reading gives C) |
| `linear-sequential-unmasking` | fold, `belief-update-routine`, C | Fold, `belief-update-routine`, C (reproduced) | Agrees | Agrees (medium) | Agrees |
| `moral-foundations-deliberation` | fold, `ethical-matrix`, C | Fold, `ethical-matrix`, C (reproduced) | Agrees | Agrees | Agrees |
| `robust-decision-making` | fold, `scenario-planning`, C | Fold, `scenario-planning`, C (reproduced) | Agrees | Agrees (medium) | Agrees the number, disputes the stated reason |
| `necessary-condition-analysis` | fold, `qualitative-comparative-analysis`, C | Fold, `qualitative-comparative-analysis`, C (reproduced) | Agrees | Agrees, with a scope change to the target | Agrees |
| `cross-impact-analysis` | fold, `morphological-analysis`, P | Fold, `morphological-analysis`, P (reproduced) | Agrees | Agrees | Agrees (medium) |
| `targeted-experience-narratives` | fold, `reference-class-forecasting`, M | Fold, `reference-class-forecasting`, **C** | Agrees | Agrees | Agrees |
| `tetralemma` | fold, `contradiction-tension-mapping`, A | Fold, `contradiction-tension-mapping`, **C** | Agrees | Agrees (medium), with a reachability caveat | Agrees (medium-high) |
| `e-prime-translation` | fold, `evidence-vs-inference-sort`, A | Fold, `evidence-vs-inference-sort`, **C** | Agrees | Agrees | Agrees (medium) |
| `distanced-self-reflection` | fold, `parallel-perspectives-review`, M | Fold, `parallel-perspectives-review`, **P** | Agrees | Agrees | Agrees |

**Six rows reproduced in full, and four tiers moved.** The library ranks tiers S, M, P, V, A, C, X, so C is below A and P is below M.

- `targeted-experience-narratives` moved from M to C. The tested object is two separate randomized studies on one forecasting error, and the self-applied move was never tested.
- `tetralemma` and `e-prime-translation` each moved from A to C. In both, the anecdotal evidence belongs to a different form from the one the fold carries, so the split-read rule gives the lower grade.
- `distanced-self-reflection` moved from M to P. The best evidence is a human diary habit, and no tested manipulation is the one-shot restatement that the fold carries.

**One verifier disputes a fold target.** The `structured-self-critique` verifier argues that the stance-versus-checklist split behind the target is unresolved. It recommends marking the target provisional or moving it to `ladder-of-inference-check`. The engine and the verifier both name Heuer and Pherson, second edition, pp. 245-249, as the single source that decides it. Neither read it. **Resolved 2026-12-12:** the maintainer supplied the book, the method section was read, and it supports the stance reading, so the target stays `red-team-light`. The row's [dossier](../../../frameworks/structured-self-critique/dossier.md) has the read.

Each candidate was staged with three files, which would move on admission:

- `dossier.md`, the engine's dossier with the verifier's factual corrections applied, would go to `frameworks/<slug>/dossier.md`;
- `proposed-entry.json`, the replacement registry row, passed `check-proposed-entry.mjs` after the corrections and would become the registry row, with `dossierPath` added and the preliminary marker cleared;
- `verify.md`, the verifier's report, unedited, would go to `2026-11-30-wave4-verify/<slug>.md`. Its findings refer to the files as they were before the corrections.

## How the vetting ran

1. **One engine run per row, on Opus.** Each run followed `agents/think-research-framework.md` in Name mode, given to a general-purpose agent with WebSearch and WebFetch, as on 2026-11-29. Each run was told to reproduce or overturn the preliminary row with a sourced reason.
2. **One adversarial verifier per row, on Sonnet.** Each verifier re-checked the load-bearing sources, read the target skill and the nearest shipped skills to test distinctness and the tier, and wrote only its own `verify.md`.
3. **Corrections applied here are factual only.** A correction was applied to a `dossier.md` or `proposed-entry.json` when it was a citation detail, a figure, a quotation, a venue or a mischaracterized finding, and when the `verify.md` states first-hand evidence for it. No verdict, fold target or tier was changed. A judgment, such as a fold target, the scope of a fold or a tier, is listed below as an open decision.

The ten engine-verifier pairs ran as three Workflow runs, with 4,111,054 subagent tokens in all:

| Workflow run | Rows | Agents | Subagent tokens |
|---|---|---|---|
| `wf_5d7a211a-466` | 1 | 2 | 378,255 |
| `wf_c5c7d6ef-d0b` | 5 | 10 | 2,020,121 |
| `wf_86dbb5a3-2c7` | 4 | 8 | 1,712,678 |

**What "first-hand" means in these runs.** The engines and the verifiers read most pages through WebFetch, which returns a model summary and not the raw page text. A figure marked first-hand was therefore read in a summary, a CrossRef or OpenAlex record, an arXiv page or an extracted PDF, and none was seen as raw page text by a fetch tool. Where a verifier downloaded a PDF and extracted its text, the verify file says so. Treat a "first-hand" mark as a good check and not as a transcription check.

**Engines and shell commands.** Each engine was told to run only one shell command, `node scripts/check-proposed-entry.mjs`. Six of the ten engines say in their own run summaries that they ran read-only commands outside that grant early in the run: `structured-self-critique`, `linear-sequential-unmasking`, `targeted-experience-narratives`, `tetralemma`, `e-prime-translation` and `distanced-self-reflection`. The commands were `sed`, `grep`, `cut`, `ls`, `cat` and a validator call with `--help`. Every summary says that nothing was written outside the engine's staging folder (high confidence: checked against the three Workflow results). Two more engines ran the validator on a sibling file or on a non-JSON file, inside the permitted command form. The grant is still enforced by instruction only, as the backlog's small item on the engine's WebFetch rule already records.

## Per row

### `structured-self-critique`: Fold into `red-team-light`, P

The move is to have the team that produced an analysis attack its own finished judgment against a fixed list of questions about sources, assumptions and alternatives. The shipped `think-red-team-light` already carries the adversarial stance. The checklist part is spread across the evidence, assumption and alternative skills, so no new skill is warranted. A fold would add a short seed list of process questions to step 2 of `think-red-team-light`.

- **Why P.** The method is practitioner tradecraft in Heuer and Pherson (second edition, section 9.2). No controlled study of it exists. The agent evidence points the other way: Huang et al. (2024) found that models cannot reliably correct their own reasoning without outside feedback. The verifier notes that a strict reading of the split-read rule gives C, and it keeps P with medium confidence because `think-ladder-of-inference-check` is graded P on the same terms.
- **What changed from the preliminary row.** Nothing in the verdict, target or tier. The vetting adds the agent-side bound and the human checklist evidence of Sibbald et al. (2013).
- **The verifier's three Major findings.**
  1. The stance-versus-scaffold split is unresolved, and the one source read about the method calls it a process review. This is a judgment about the target, so it is left as an open decision.
  2. The proposed seed list conflicts with step 2 of `think-red-team-light`, which hides the reasoning from the blind subagent. Several process questions cannot be answered without that reasoning. This is left as an open decision.
  3. Under the scaffold reading, `think-ladder-of-inference-check` is at least as good a home. This is left as an open decision.
- **Factual corrections applied.** The Manifold figure is now described as modified from Pherson and Pherson, not copied from the second edition. Chang et al. (2018) now carries its journal and characterization. Coulthart (2015) is marked as read at abstract level. The Huang GSM8K figures, the Mandel et al. wording on the 61 percent, the Sibbald cognitive-load statement and the Artner wording were corrected.

### `linear-sequential-unmasking`: Fold into `belief-update-routine`, C

The move is to record a judgment from the task-relevant evidence before any biasing context is revealed, then reveal context in a fixed order and allow a change only for a named reason. Step 2 of `think-belief-update-routine` already holds the seal and the named-reason rule, and step 5 holds the guard against clinging to the first view. The commit-first guard shipped as #201 (commit-first guard in belief-update-routine). What a fold would still add is one clarifying clause, on what counts as new evidence in step 2, and it is the study authors' untested suggestion.

- **Why C.** Dror and Kukucka (2021) is a protocol article with no outcome test. The one direct test of a component, Oberlader and Verschuere (2025), found no benefit from delayed reveal in 308 laypeople. That is a moderate null result that is sensitive to the prior, and it did not test the full protocol.
- **What changed from the preliminary row.** The tier and target are unchanged. The vetting adds the direct test, which the preliminary row did not have, and the human-AI evidence of Fogliato et al. (2022), which cuts both ways.
- **The verifier's Major findings.** None. The nine Minor findings were mostly caveats the dossier left out.
- **Factual corrections applied.** The reason the decision journal is the wrong home was restated, because its template forbids editing only after the outcome is known. The Fogliato pages were added. The dossier now states that the null result is moderate and prior-sensitive, and that the 48 percent against 76 percent contrast measures extra departure and not a clean bias rate. The author order for Fogliato et al., the commentary exchange on the direct test, and the two smaller framing points on Freeman and Stromer and on Bucinca et al. were left as noted in the verify file.

### `moral-foundations-deliberation`: Fold into `ethical-matrix`, C

The move is to use a fixed vocabulary of moral concerns as columns in a values analysis, so that each party's concerns are named and not assumed. The fold is already carried out: on 2026-10-20, step 3 of `think-ethical-matrix` gained an optional MFQ-2 column set.

- **Why C.** The only evidence that looks strong is persuasion research, which measures a sibling operation. The meta-analysis by Xu et al. measures moral appeals in general, not foundation matching, and not the quality of deliberation. The instrument validation of Atari et al. (2023) grades the measure, not the move.
- **What changed from the preliminary row.** The tier and target are unchanged. The verifier confirmed the Xu et al. figures from the abstract records. The 2026 journal paper (67 papers, 399 effect sizes, d = 0.22) supersedes the 2025 proceedings abstract (62 papers, 368 effect sizes).
- **The verifier's Major findings.** None.
- **Factual corrections applied.** Kalla et al. now carries its print year, volume and pages. The Xu et al. figures are marked confirmed. The 1,322 figure for Feinberg and Willer is described as a pre-exclusion sum. The Schein and Gray description no longer says the columns collapse into one wellbeing column. The Atari et al. purity sentence is now quoted from the manuscript the verifier read. The verifier's wording concern about the proposed one-sentence addition to step 3 was left as an open decision.

### `robust-decision-making`: Fold into `scenario-planning`, C

The move is to start from a candidate strategy, search the space of futures for the conditions under which it fails, and adapt the strategy to those conditions. Step 8 of `think-scenario-planning`, an optional strategy-first vulnerability scan, landed in #207 (scenario-planning step 8), and Gong et al. (2017) is in that skill's dossier. A fold would still add a template slot and a checklist line for the scan, which the verifier confirmed are missing.

- **Why C.** No study compares decisions made with and without the vulnerability search on an independent measure of quality. The two controlled studies read share an author with the method and test components. No agent study exists.
- **What changed from the preliminary row.** The tier and target are unchanged, and the row's "candidate" wording was stale because the fold had already landed.
- **The verifier's Major finding.** The dossier says no model-less RDM application exists, but Popper (2019, *Futures & Foresight Science* 1(3-4): e22) is one, by a method co-developer. The verifier confirmed the record through CrossRef and read only the abstract. This was applied as a factual correction: every "none found" statement now says the engine found none, and Popper is added as a source. The tier reasoning was not rewritten. Whether the paper clears P is left as an open decision.
- **Other factual corrections applied.** The chapter does expand XLRM. It also cites a third laboratory study (Budescu et al.) and a field item. The RAND report number is MR-1626-RPC.

### `necessary-condition-analysis`: Fold into `qualitative-comparative-analysis`, C

The move is to test whether a condition is necessary for an outcome, and at what level, by looking for an empty zone where cases with the outcome and without the condition should appear. The fold would add one check to the QCA lens: name a case that has the outcome without the condition.

- **Why C.** No study tests whether the method improves anyone's judgment. Its validity is contested in the same journal issue (Thiem 2021 against Dul, Vis and Goertz 2021), and its significance test has an independent critique.
- **What changed from the preliminary row.** The tier and target are unchanged, and the contested standing is now sourced to named papers.
- **The verifier's two Major findings.**
  1. The decisive reason, an overlap of a third to a half against a 20 percent ceiling, is an unmeasured judgment aimed at a skill that has almost no working mechanism. The fold survives on the ground that no session-sized move clears the distinctness and evidence bar. This is a judgment about the entry's reasoning, so it is left as an open decision.
  2. The target's description and redirects do not fit a request for NCA by name, so a fold implies real edits to the QCA skill. This is left as an open decision.
- **Factual corrections applied.** The outlier quotation now includes "if removed" and cites the best-case sentence. "Require" became "should be selected". The data-mining caution now carries the exploratory allowance. The 2017 skewness abstract is marked read. A publisher correction to Dul et al. (2023) is recorded as unread.

### `cross-impact-analysis`: Fold into `morphological-analysis`, P

The move is to rate how each possible development raises or lowers the likelihood of each other one, then read which combinations hang together. The fold landed in #208 (cross-impact variant in morphological-analysis). It already carries the all-pairs judgment and the consistent-configuration output. What it would still add is directed scoring on a small signed scale and the balance test of Cross-Impact Balance analysis.

- **Why P.** The method has been practised since at least 1968 and is documented in energy and sustainability foresight, with no accuracy evidence. P is a cap here, and transfer to an agent is untested.
- **What changed from the preliminary row.** The tier and target are unchanged. The vetting finds the earliest checkable record, Gordon and Hayward (1968), and it identifies Cross-Impact Balance analysis as the form that the fold carries.
- **The verifier's two Major findings.**
  1. The shipped step 4 speaks the probabilistic dialect (likelihood, revised likelihoods), but the dossier says the carried move is the non-probabilistic form. This is left as an open decision.
  2. Adopting the balance test would replace the survival rule in step 5, so it is not a refinement of step 4. This is left as an open decision.
- **Factual corrections applied.** The Roponen and Salo abstract no longer gets credit for consistency checks, which only Salo et al. (2022) mention. The Jackson and Lawton description now follows its title.

### `targeted-experience-narratives`: Fold into `reference-class-forecasting`, C (was M)

The move is to read accounts from people who experienced an outcome, chosen to target the direction of a known forecasting error, before forecasting how the outcome will feel. A fold would add a short note to step 2 of `think-reference-class-forecasting`. The note would say that, for a forecast of how an outcome feels, the reference class can be people who have had it, and that the accounts must be real reports.

- **Why C, and not M.** The tested object is two separate randomized studies by one group, with a contrast that runs across the studies. The randomized groups are smaller than the totals in the abstract, because the totals include people who had experienced the events. No replication was found, and no study tests a forecaster choosing accounts for their own forecast. The verifier calls the M reading for the tested object generous.
- **What changed from the preliminary row.** The tier moved from M to C. The row's claim that the study had a sample of 196 as one condition was corrected.
- **The verifier's two Major findings.**
  1. "Unrepresentative" is the dossier's own inference, and the posture conflict with the target's warning against a flattering class is not established. A 2026 review describes targeted accounts as the most likely experience. This was applied as a factual correction to the description of the abstract. The proposed wall and its rationale are left as an open decision.
  2. The proposed fold note would put an M-or-C extension inside an S-tier skill without a visible grade. This is left as an open decision.
- **Factual corrections applied.** The N = 366 and N = 196 totals are described as including experienced-event raters. The Dillard et al. sample is now 1,744 participants with 1,533 analyzed. The Yan et al. participants are parents or prospective parents reading a vignette. The abstract's silence on the direction of the error is noted. The unlocatable conference-abstract figures and the Ellis exclusion question were left as noted in the verify file.

### `tetralemma`: Fold into `contradiction-tension-mapping`, C (was A)

The move is to place a choice among four positions (this, that, both, neither) before treating it as either-or, and to ask whether none of the framings fits. The "neither?" pre-step already sits in step 1 of `think-contradiction-tension-mapping`, added under decision D7 (the 2026-10-20 enrichment decision). A fold would add nothing further to that step.

- **Why C, and not A.** The anecdotal evidence is for the embodied constellation form, and the fold carries the verbal check, which has only conceptual support. Either condition alone sends the grade to the lower tier. The new qualitative thesis does not lift it.
- **What changed from the preliminary row.** The tier moved from A to C. The preliminary row's claim that only German-language sources exist was wrong, because three papers by Roth and co-authors exist, and the vetting found three more.
- **The verifier's two Major findings.**
  1. The dossier says no test of any form exists, but Voigt (2025), a bachelor's thesis, content-analyzed six coached sessions in the embodied form. This was applied as a factual correction, with the grade unaffected. The dossier now also counts at least six peer-reviewed conceptual papers.
  2. The fold target cannot be reached from the tetralemma's own trigger, a stalled A-or-B choice. The target's description excludes that case, and the runner-up, `think-contradiction-resolution`, triggers on a hardened either/or. This is left as an open decision.
- **Factual corrections applied.** The false-consensus phrase is placed in the right section of the target. The Roth and Valentinov year is clarified. The originators' preface is paraphrased correctly, and the fifth-position quotation is capitalized as in the source.

### `e-prime-translation`: Fold into `evidence-vs-inference-sort`, C (was A)

The move is to restate each "X is Y" conclusion without any form of the verb "to be", so that it says who observed what. The optional restating sentence already sits in step 3 of `think-evidence-vs-inference-sort`, so the fold has landed.

- **Why C, and not A.** The whole-text ban has an anecdotal record plus one correlational study, one null survey and two agent preprints. The conclusion rewrite, which is what the fold carries, has no controlled test. The replication by Jehu-Appiah (2026) found E-Prime the weakest of four constraints, and it disconfirmed the proposed mechanism.
- **What changed from the preliminary row.** The tier moved from A to C. The vetting adds the per-model split in the replication, which the preliminary row lacked.
- **The verifier's Major findings.** None. The ten Minor findings include a wrong page range for Kellogg and Bourland (1990), in both files.
- **Factual corrections applied.** "No test of any kind" became "no controlled test was found". The Kellogg and Bourland pages are 376-392. Thompsen and Ahn (1992) resolves, and it is a null result. The Kenyon (1992) venue is *ETC* 49(2): 185-188. The replication's model split and unequal trial sets were added. The dialectical-engagement figure was added with its caveat. The unsourced "recruited online" and the unattributed instructor were removed. The entry's "generic regularizer effect" now reads as the author's account.
- **Left as an open follow-up.** Several files still say A: the skill's Evidence paragraph, the registry row, `docs/internal/backlog.md` line 450 and the changelog bullet. See decision 15.

### `distanced-self-reflection`: Fold into `parallel-perspectives-review`, P (was M)

The move is to reason about a problem that involves you as an outside observer would, describing your own situation in the third person. Step 1 of `think-parallel-perspectives-review` already tells the reviewer to restate in the third person. A fold would reword that step so that the restatement is offered to, or written by, the person whose problem it is.

- **Why P, and not M.** The best-evidenced form is a human diary habit from one lab, graded M and narrow. The verifier read all three papers and found that none tested a one-shot third-person restatement of the situation. The 2014 test relied on self-ratings for three of its four dimensions.
- **What changed from the preliminary row.** The tier moved from M to P. The 2012 paper was read by the verifier, and the dossier no longer calls it unread.
- **The verifier's two Major findings.**
  1. Kross and Grossmann (2012) is readable. Its outcomes were blind-coded, but its cue was a distant-observer image and a spatial-distance paradigm, not a restatement. This was applied as a factual correction, and the first reopen condition was restated to match.
  2. No tested manipulation is the folded step, so the better reason for P is the operationalization gap. This was applied as a one-sentence addition to the tier reasoning that lists the three manipulations.
- **Factual corrections applied.** The 2021 predictions were preregistered after data collection began, and the design has no no-diary control. The 2012 study sizes and cues were added to the table and to the entry.

## Decisions for the maintainer

Each decision below asks whether to admit the vetted entry in place of the preliminary row. Admission, as on 2026-11-29, would move each dossier to `frameworks/<slug>/dossier.md`, add `dossierPath`, clear the preliminary marker, and move each `verify.md` to `2026-11-30-wave4-verify/<slug>.md`. None of these moves has been made. The first four decisions are the tier changes, and the fifth is the disputed fold target.

1. **Admit `tetralemma` (A to C): yes or no.** Recommendation: yes. The grade falls because the anecdotal evidence is for the embodied form and the fold carries a verbal check. The parent skill is already C, so the pre-step now matches it. Confidence: medium-high.
2. **Admit `e-prime-translation` (A to C): yes or no.** Recommendation: yes. The conclusion rewrite has no controlled test, and the originators defend the whole-text form, so evidence for the ban does not transfer. Confidence: medium.
3. **Admit `targeted-experience-narratives` (M to C): yes or no.** Recommendation: yes. The two studies are separate, the randomized groups are small, and no replication exists. Confidence: medium-high.
4. **Admit `distanced-self-reflection` (M to P): yes or no.** Recommendation: yes. No tested manipulation is the one-shot restatement that the fold carries. Confidence: high.
5. **Admit `structured-self-critique` with `red-team-light` as the fold target: yes, no, or change the target.** The verifier disputes this target. Recommendation: no, hold the row as preliminary until someone reads Heuer and Pherson, second edition, pp. 245-249. That one reading decides whether the move is a stance, which belongs in `red-team-light`, or a process audit, which fits `ladder-of-inference-check` or nothing new. If the maintainer wants to admit now, admit with the target unchanged and treat it as provisional. Confidence: medium that the target is wrong, low to medium on where the move belongs.
6. **Admit `linear-sequential-unmasking`: yes or no.** Recommendation: yes. The verifier found no Major issue, and the fold's working core already shipped as #201 (commit-first guard in belief-update-routine). Confidence: high.
7. **Admit `moral-foundations-deliberation`: yes or no.** Recommendation: yes. The verifier found no Major issue, and the fold is already carried by step 3 of `think-ethical-matrix`. Confidence: high.
8. **Admit `robust-decision-making`: yes or no.** Recommendation: yes, after the tier reasoning is reworded around Popper (2019). The tier number is right, but the dossier's stated reason for C said no model-less application exists. Confidence: medium.
9. **Admit `necessary-condition-analysis`: yes or no.** Recommendation: yes, with the decisive reason in the entry restated as "no session-sized move clears the distinctness and evidence bar". Confidence: medium-high.
10. **Admit `cross-impact-analysis`: yes or no.** Recommendation: yes, together with decision 14, because the fold is not finished until the shipped wording is settled. Confidence: medium-high.

Further decisions that verifier judgment findings raise:

11. **Does Popper (2019) clear P for `robust-decision-making`?** Recommendation: keep C. The paper is one demonstration by a method co-developer with no outcome measure, and it was read at abstract level only. Read the full text before reconsidering. Confidence: medium.
12. **Should the "neither?" question also go to `think-contradiction-resolution` step 1 and the advisor's routing, for the `tetralemma` fold?** Recommendation: yes if the fold is admitted. The tetralemma's own trigger is a stalled A-or-B choice, and the target's description excludes it. Confidence: medium.
13. **If `necessary-condition-analysis` is admitted as a fold, should the QCA skill's scope change, or should the entry stay documentation only?** Recommendation: documentation only, with the NCA lens named in the QCA skill's redirect. A fold needs edits to the description, "When to Use", "What to do instead", the template and the eval cases. Confidence: medium.
14. **Should step 4 and step 5 of `think-morphological-analysis` be reworded to the non-probabilistic wording of Cross-Impact Balance analysis?** Recommendation: yes for step 4 ("promotes or restricts, on a small signed scale"). For the balance rule, either state that the variant is a reading aid and not the algorithm, or change the step 5 survival rule. Confidence: medium.
15. **Schedule the stale statements outside the staged folders as dated backlog items.** Recommendation: yes. The list: the four places that still say A for E-Prime; the shipped `stakeholder-lens-review` row and a line in the `think-ethical-matrix` dossier, which say a stakeholder mode exists in `parallel-perspectives-review` when it does not; section 7 of the `think-parallel-perspectives-review` dossier, which repeats the uncorrected N = 693; the earlier "no checkable source" line in the `think-morphological-analysis` dossier; the "only German-language" line in the `think-contradiction-tension-mapping` dossier and the changelog; the self-contradiction in `think-scenario-planning` between its "not failure-anchored" line and step 8; and the quotation in the `think-ethical-matrix` dossier that differs from the manuscript the verifier read. Confidence: high that these exist, medium on the priority.
16. **Should the fold note for `targeted-experience-narratives` carry its own grade and leave the S-tier target untouched?** Recommendation: yes, and drop the unlocatable conference-abstract figures from the entry. Confidence: high.

## Maintainer decisions (2026-12-04)

The maintainer answered all sixteen decisions on 2026-12-04, taking the recommendation on each. The items above keep their original text, as the record of what was on the table.

| Decision | Choice | Follow-up |
|---|---|---|
| 1. `tetralemma`, A to C | Admit | The admission PR |
| 2. `e-prime-translation`, A to C | Admit | The admission PR |
| 3. `targeted-experience-narratives`, M to C | Admit | The admission PR, with decision 16 |
| 4. `distanced-self-reflection`, M to P | Admit | The admission PR |
| 5. `structured-self-critique` target | **Hold** as preliminary on 2026-12-04; **Admit** on 2026-12-12 with the target unchanged | Pages 245-249 read 2026-12-12. Step 2 of `think-red-team-light` gains an optional seed list of the seven question areas a fresh subagent can answer from the thesis and its evidence, graded P on its own. The four that need the reasoning trail are left out; only the analytic-process question has a home, in `think-ladder-of-inference-check` |
| 6. `linear-sequential-unmasking` | Admit | The admission PR |
| 7. `moral-foundations-deliberation` | Admit | The admission PR |
| 8. `robust-decision-making` | Admit, after rewording the tier reason around Popper (2019) | The admission PR |
| 9. `necessary-condition-analysis` | Admit, with the decisive reason restated | The admission PR |
| 10. `cross-impact-analysis` | Admit, together with decision 14 | The admission PR |
| 11. Popper (2019) and the RDM grade | Keep C | None needed until the full text is read |
| 12. The "neither?" question | Add it to step 1 of `think-contradiction-resolution` and to the advisor's routing | The admission PR, or a follow-up skill PR |
| 13. QCA skill scope | Documentation only; name the NCA lens in the QCA skill's redirect | The admission PR |
| 14. Steps 4 and 5 of `think-morphological-analysis` | Reword step 4 to "promotes or restricts, on a small signed scale", and call the balance reading a reading aid, not the algorithm | The admission PR |
| 15. Stale statements outside the staged folders | Schedule each as a dated backlog item | Done 2026-12-04, in [the backlog](../backlog.md) small items |
| 16. The `targeted-experience-narratives` fold note | Its own grade; the S-tier target is untouched; drop the unlocatable conference-abstract figures | The admission PR |

Decisions 12 and 14 change procedure steps in shipped skills. The routing catalog reads only a skill's description, its "When NOT to Use" section and its eval cases (`scripts/gen-recommendable.mjs`), so procedure edits leave the routing corpora unchanged, while the affected skills' output evals may move. Decision 13's redirect line moves the routing corpus only if it lands in "When NOT to Use".

## What this vetting does not establish

- No skill was built or measured, and no verdict proposes one. Several of the skill-text edits that the folds name had already shipped before this vetting, and the remaining ones are open decisions above.
- The primary text that decides the `structured-self-critique` target, Heuer and Pherson, second edition, pp. 245-249, stayed out of reach for both the engine and the verifier. So did the third-edition table of contents. The second edition's pages were read on 2026-12-12; the third edition is still unchecked.
- Other sources stayed out of reach for the engines or the verifiers: the full texts of Shaffer et al. (2016), Gordon and Hayward (1968), Weimer-Jehle (2006), Thiem (2021), Dul (2016), Popper (2019), Kukucka and Quigley-McBride (2025), Kleve et al. (2020), Voigt (2025), Parts III and IV of the tetralemma book, Bourland (1965), Korzybski (1933), Oltean and David (2020), and Murdoch et al. (2023) beyond its abstract.
- The Kellogg and Bourland (1990) pages 6 to 16 were not read, so the "godlike mode of speech" attribution is unconfirmed.
- Trademark status was not checked for the NCA name or for the Systemische Strukturaufstellungen terms.
- Absence claims were not exhaustively searched. These are that no controlled test of the E-Prime conclusion rewrite exists, that no study shows that Necessary Condition Analysis improves judgment, and that no agent study of vulnerability search exists. Each rests on a search that the verifier did not repeat in full.
- The verifiers' first-hand marks for pages read through a fetch tool rest on model summaries. The verifiers say so for the Manifold and Mind Collection pages and for the RAND and RePEc abstracts.
- Whether any of these methods helps current reasoning models was not measured, and no study was found. That question carries no weight in any grade.
