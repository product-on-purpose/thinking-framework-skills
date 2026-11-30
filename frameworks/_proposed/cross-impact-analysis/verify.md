# Verification report: Cross-Impact Analysis vetting (fold into morphological-analysis, tier P)

Verifier: adversarial, read-only, 2026-11-30. Read in full: `dossier.md`, `proposed-entry.json`, `skills/think-morphological-analysis/SKILL.md`, `skills/think-scenario-planning/SKILL.md`, `agents/think-research-framework.md`. Read the first part of: `think-causal-loop-diagrams`, `think-futures-wheel`, `think-linear-model-aggregation`. Ran `node scripts/check-proposed-entry.mjs` on the entry: it passes.

## Bottom line

The verdict (fold), the target (`morphological-analysis`, registry status shipped) and the tier (P) all hold. Every load-bearing citation exists with the right authors, venue and pages. No quotation is misquoted, and no retraction was found. The weaknesses are in how the fold is specified, not in whether it is right. The fold text that shipped in #208 uses probabilistic wording that the dossier says it rejects, and the dossier gives no edit to fix it. There are also two smaller overstatements about sources.

Confidence: high on sources, medium-high on the fold home, medium on tier P (the grade is a cap, so P is safe, but one stated reason for it is weaker than presented).

## Findings

### 1. Major: the shipped variant speaks the probabilistic dialect, but the dossier says the carried move is CIB (not probabilistic)

- Step 4 of `skills/think-morphological-analysis/SKILL.md` says to "rate how strongly each value raises or lowers the likelihood of each other value" and to "treat the revised likelihoods as a reading aid".
- Weimer-Jehle (2009), pages 1-4, read directly, describes CIB judgments as whether a state will "promote or restrict" another state, on an integer scale. It has no likelihoods and no revision of likelihoods.
- The dossier's "Why it is or is not a skill here" section says the fold carries CIB, and that the probabilistic form is not carried. Its closing sentence says "the target's variant already carries the right warning". The warning is right, but the variant's own vocabulary ("likelihood", "revised likelihoods") is the Gordon-Helmer/SMIC form the dossier rejects.
- The same wording sits in the registry `oneLine`, in `proposed-entry.json`, in `CHANGELOG.md` (the D7 bullet, line 136) and in `site/src/content/docs/about/why-not.md` (line 55).
- The dossier's last section lists what the fold "would add" (directed scoring on a small signed scale, and the balance test) but never says whether `SKILL.md` should be edited to add it. A human reading only the verdict cannot tell whether work remains.
- Correction: either (a) say the fold is unfinished and the step 4 text should be reworded to "promotes or restricts, on a small signed scale, scored in each direction", or (b) say explicitly that the shipped probabilistic wording is accepted. State the choice in `reasoning`.

### 2. Major: the balance rule is called a refinement of step 4, but it changes what step 5 keeps

- The dossier says the impact-balance rule "refines step 4 rather than adding a move".
- Shipped step 5 keeps a configuration if it "contains no incompatible pair". Weimer-Jehle's consistency principle (inequality 1, page 3) keeps a configuration if every descriptor sits in its maximum-impact-score state. These are different survival rules. A configuration with no strongly negative pair can still fail the balance test, and the reverse also holds.
- So adopting the balance test replaces the selection rule in step 5, and the dossier's overlap table (row "keep a configuration only if every descriptor sits in its best-supported state") understates that by calling the part "partial" and attaching it to step 4.
- Effect on the verdict: none. Even with this correction, about half of CIB's working parts are shared, which is still above the 20 percent ceiling, so fold stands. But the dossier should say that the fold target needs a step 5 change, or that the variant is limited to a reading aid and does not claim to be the CIB algorithm.

### 3. Minor: the overlap count is generous

- The dossier counts the all-pairs judgment as "shared in kind". CIB's judgment is directed and graded, which is its defining data structure. A stricter count is two of four parts shared outright, with the other two (graded directed judgments, balance rule) not shared. That is about 50 percent, not "far above".
- Still above the ceiling, so no change in verdict. The wording "far above" should be softened.

### 4. Minor: "earliest checkable record" and the Helmer attribution are not first-hand

- First-hand confirmed: CrossRef and OpenAlex both list T.J. (Theodore J.) Gordon and H. Hayward, "Initial experiments with the cross impact matrix method of forecasting", *Futures* 1(2): 100-116, December 1968, DOI 10.1016/S0016-3287(68)80003-5. OpenAlex shows 501 citations, no abstract, not retracted. Weimer-Jehle (2009), page 1, says cross-impact analysis was "originally introduced by Gordon and Hayward in 1968". That text is verbatim in the dossier.
- This does contradict line 99 of `skills/think-morphological-analysis/evidence/dossier.md` ("an OpenAlex search on 2026-10-20 found no checkable original source"). Confirmed: a checkable source exists.
- Not confirmed: that it is the earliest. The 1966 Gordon-Helmer date and the card game *Future* rest on Wikipedia alone, which I also read; it states 1966 and the game. No primary source for them was found. `proposed-entry.json` `attribution` still names Olaf Helmer, while Weimer-Jehle credits only Gordon and Hayward. The dossier hedges this ("per secondary sources"), which is honest. Call it "the earliest record this run could check", and do not state it as the origin.
- Follow-up outside this folder: the target dossier line 99, the target `SKILL.md` Evidence paragraph ("Gordon and Helmer"), the `CHANGELOG.md` D7 bullet and the registry `attribution` still carry the old claim.

### 5. Minor: Roponen and Salo are credited with consistency checks their abstract does not mention

- Salo, Tosoni, Roponen and Bunn, "Using cross-impact analysis for probabilistic risk assessment", *Futures & Foresight Science* 4(2): e2103. CrossRef: online 2021-09-20, print 2022-06. The OpenAlex abstract says the method helps in "preserving consistency of elicited statements" and illustrates it with a nuclear waste repository example. Dossier claim holds. The year 2022 is the print date; the DOI is 10.1002/ffo2.103.
- Roponen and Salo, "A probabilistic cross-impact methodology for explorative scenario analysis", 6(1): e165. CrossRef: online 2023-07-18, print 2024-03. OpenAlex abstract: derives a joint distribution over scenarios via optimization models, case study on 3D printing and the Finnish Defence Forces, and notes that most cross-impact methods assign no probabilities to scenarios (this supports the dossier's use of that point). It does not mention consistency checks.
- The dossier says both "add consistency checks and optimization bounds" and that the need for such checks "is consistent with the coherence concern". That holds for Salo et al. only. For Roponen and Salo it is an overreach. The inference is also weak: Salo et al. motivate their paper by risk assessment needing conservative bounds, not by a coherence failure. Drop the sentence or limit it to Salo et al.

### 6. Minor: Jackson and Lawton is described beyond its title

- CrossRef: J. Edward Jackson and William H. Lawton, "Some probability problems associated with cross-impact analysis", *Technological Forecasting and Social Change* 8(3): 263-273, 1976. Record correct.
- The dossier says it concerns "probability problems in the most common model" and "in the common cross-impact model, per its title". The title does not say "common model". The dossier already assigns it no weight, so the fix is to cite the title as it is.

### 7. Minor: an unread claim is used as supporting direction

- The dossier says search-result text states that Ritchey ranks CIB above morphological analysis in information content, and that this "points the same way". I could not confirm it and the dossier admits it was not read. A claim that is neither read nor weighted should not be in the argument. Remove it, or move it to the could-not-reach list.

## Source-by-source check

| # | Source | Result |
|---|---|---|
| 1 | Weimer-Jehle (2009), arXiv 0912.5352 | Exists. Read pages 1-4 as images from the saved PDF. Confirmed: CIB "developed in 2001"; judgments "usually carried out on an integer scale", "Frequently [-3...+3] is sufficient"; consistency principle; "only 2 scenarios out of 3^5=243"; criticism that expert judgements should not be the base for complex quantitative calculations; applications in energy, innovation systems, global carbon emissions, sustainability; a software tool exists. The tool and the "recognized authorities" wording matter for finding 8. |
| 2 | Schweizer and Kriegler (2012), *Env. Res. Lett.* 7(4): 044011 | Exists, correct authors and venue, published online 2012-10-18. Confirmed in section 3.1: 1,728 combinations, 11 with inconsistency score 0, "77% of the SRES scenarios have internal inconsistency scores >=3" in the baseline CIB matrix. Abstract: storylines differ in consistency; a carbon-intensive storyline is underrepresented. Also confirmed: "the accuracy of scenarios cannot be known until after the fact". |
| 3 | Koessler and Schuett (2023), arXiv 2307.08823 | Exists, correct authors. Section 5.3 limitations says "we could not find empirical studies" for accuracy, alongside theoretical arguments. Dossier paraphrase matches. |
| 4 | Salo et al. (2022) | See finding 5. Record and example correct. |
| 5 | Roponen and Salo (2024) | See finding 5. Record and case study correct. |
| 6 | Gordon and Hayward (1968) | Confirmed, see finding 4. |
| 7 | Weimer-Jehle (2006), *TFSC* 73(4): 334-361 | Record confirmed in CrossRef (issued 2006-05). The abstract was not read by me either. The dossier's "first journal statement of CIB" is an inference from page 2 of source 1; I could not see its reference list. |
| 8 | Weimer-Jehle (2023), Springer | Record confirmed (CrossRef, series Contributions to Management Science). Not read. |
| 9 | Jackson and Lawton (1976) | See finding 6. |
| 10 | Schweizer (2020), *Climatic Change* 162(4): 1705-1722 | Record confirmed, DOI 10.1007/s10584-019-02615-2. |
| 11 | Lloyd and Schweizer (2014), *Synthese* 191(10): 2049-2088 | Citation confirmed by search results (DOI 10.1007/s11229-013-0353-6); OpenAlex shows no retraction. Not read; the dossier gives it no weight. |
| 12 | Wikipedia | Read; matches the dossier's description (1966, *Future* game, SMIC 1974, intelligence form, Heuer and Pherson, Clark, "10-40 events"). Secondary only. |
| 13 | CIB-Lab page | Not checked; descriptive only, no weight. |

Retractions: OpenAlex `is_retracted` is false for all eight DOI-bearing journal items checked (Gordon and Hayward, Weimer-Jehle 2006, Schweizer and Kriegler, Lloyd and Schweizer, Schweizer 2020, both Salo papers, Jackson and Lawton). arXiv items and the book were not checked for retraction.

Quotations: the only verbatim quotation in the dossier ("Gordon and Hayward in 1968") matches. Other quoted phrases are paraphrases and the dossier labels them as such. Numbers: every figure (2 of 243, -3 to +3, 2001, 1,728, 11, 77 percent, 810) traces to a named source or to stated arithmetic. 810 is correct: 10 x 9 ordered pairs x 3 x 3.

## Test of the fold claim (step 2)

- Home: the move belongs in `think-morphological-analysis`, with the edits in findings 1 and 2. Mechanism overlap is real: parameters and values, the all-pairs judgment, and a consistent-configuration output. I agree that `think-scenario-planning` carries CIB's purpose but not its mechanism: it has no field, no pairwise judgment and no consistency test, and its "When NOT to Use" warns that two axes can discard interactions. Its step 8 and its likelihood prohibition (`Do not use it as forecasting`) also exclude the probabilistic form.
- Other neighbours: `think-causal-loop-diagrams` closes and signs loops and reads dynamics; `think-futures-wheel` is an acyclic consequence tree; `think-linear-model-aggregation` scores repeated predictive judgments. None computes a directed pairwise influence balance. Overlap is low, as the dossier says.
- Residual qualitative matrix (drivers and driven): my grep across the repo found no MICMAC, structural analysis or driving-power content in any skill, only in registry rows, research notes, the CHANGELOG and the target skill. Nothing shipped covers it. Too thin to build: agreed.
- Not "nowhere": the move is not already fully present in the target, because the balance rule and directed scoring are not stated there. It is not distinct enough for Build.

## Test of the tier (step 3)

- P matches the target skill's tier and the sibling fold precedent. Under the conservative rule in `agents/think-research-framework.md` (a split or transferred read takes the lower grade), P is acceptable because the library treats transfer as a cap at P, as `think-scenario-planning` does. I agree with P. A fold does not raise the target's grade.
- Weaker point (Minor, finding 8): the dossier argues that P beats C because the practised step "is the same step a single agent would run". Weimer-Jehle (2009) supports only the elicitation step. The same pages also say the experts are "recognized authorities" and describe a software tool and a succession algorithm for the search. A single agent enumerating up to 1,728 combinations is not the practised form, so the C-versus-P contrast with robust-decision-making is thinner than presented. The grade is unaffected. The rationale should say "P as a cap, with transfer to agents untested", not "no transfer gap".
- The practice claim ("continuous practice since the late 1960s") is supported first-hand only by the 1968 record, the 2006 record and Weimer-Jehle's own application list. Nothing I could check covers 1969-2000. State it as "documented in 1968 and from 2001 on".

### 8. Minor: P-over-C rationale overstated (see above)

Correct the sentence in "Why P and not C", and the matching sentence in `reasoning`.

## What I could not check

- The full text of Gordon and Hayward (1968), Weimer-Jehle (2006) and the 2023 book: no abstract in any record.
- Weimer-Jehle (2009) beyond page 4, including its reference list.
- The Koessler and Schuett section beyond the first 100,000 characters of the HTML page, so I read the cross-impact limitations passage only.
- Any primary source for the 1966 Gordon-Helmer origin.
- The CIB-Lab page and Gordon's Millennium Project chapter.
