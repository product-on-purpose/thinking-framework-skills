# Verification report: linear-sequential-unmasking (fold into belief-update-routine, tier C)

Verifier run 2026-11-30. Read-only except this file. Both files under review were read whole: `dossier.md` and `proposed-entry.json`. The target skill `skills/think-belief-update-routine/SKILL.md` and `agents/think-research-framework.md` were also read whole.

## Bottom line

- **Verdict (fold): agrees, confidence high.** The core of the method is already shipped in step 2 of the target skill.
- **Fold target (belief-update-routine): agrees, confidence medium.** It is the only shipped skill that holds the seal plus the named-reason rule. What a fold would still add is thin and untested (finding 5).
- **Tier (C): agrees, confidence high.** C is the conservative reading under the split rule.
- **No Major findings.** Every figure I could check against a primary source matched. No retraction was found. Nine Minor findings follow, mostly about caveats the dossier leaves out or states a little too strongly.
- **The validator passes.** `node scripts/check-proposed-entry.mjs frameworks/_proposed/linear-sequential-unmasking/proposed-entry.json` printed "Proposed entry: OK".

## Source check (task step 1)

I read each source first-hand where I could. "Full text" means I downloaded the PDF and extracted its text with `pdftotext`. "Summary" means a page-fetch tool returned a model's summary, which is a weaker check.

| # | Source | Existence and bibliographic data | Figures and claims | Retraction |
|---|---|---|---|---|
| 1 | Dror and Kukucka 2021, Forensic Science International: Synergy 3: 100161 | CrossRef confirms authors, year, venue, article number | Summary of PMC8385162 confirms an editorial with no new data, three ordering criteria, omission of wholly irrelevant information, documentation of changes, and applicability beyond forensics (healthcare example) | None (OpenAlex is_retracted false; CrossRef shows no update notice) |
| 2 | Dror et al. 2015, J Forensic Sci 60(4): 1111-1112 | CrossRef confirms all seven authors and pages | NCJRS abstract (seen through search summary) confirms: trace analysed before reference, confidence stated, revisions limited by confidence, FBI study of erroneous identifications cited | None |
| 3 | Oberlader and Verschuere 2025, Legal and Criminological Psychology 30(1): 143-158 | CrossRef and OpenAlex confirm. Online November 2024, issue year 2025 (finding 9) | Full text, all figures confirmed (details below) | None |
| 4 | Dror, Charlton and Peron 2006, Forensic Science International 156(1): 74-78 | CrossRef confirms | Full text of pages 74-76 (mcle.org copy): five experts, four of five changed, three to non-match and one to insufficient information, experts "instructed to ignore the context", prints judged five years earlier | None |
| 5 | Fogliato et al. 2022, FAccT | CrossRef confirms. Pages 1362-1374, which the dossier omits (finding 6) | Full text (arXiv 2205.09696): 19 radiologists, 33 findings, 91% vs 89% agreement with AI (p = 0.04), overall accuracy 91% vs 90% (Table 1), "underpowered" sentence, 70 of 10560 changed, 5% of disagreement cases, 96/94 and 62/66 subgroup accuracies, second-opinion result, no extra time. All confirmed | None |
| 6 | Bucinca, Malaya and Gajos 2021, PACM HCI 5(CSCW1): 188 | CrossRef confirms | Full text (arXiv 2102.09692): three forcing designs including "update" (decide first), reduced over-reliance as a category. See finding 8 | None |
| 7 | Quigley-McBride et al. 2022, FSI Synergy 4: 100216 | CrossRef confirms five authors in the stated order | Summary of PMC8866671: a worksheet, no new data, "To date, LSU and LSU-E have been discussed conceptually" | None |
| 8 | Thompson, NIJ award 2014-DN-BX-K032, NCJ 252784 | Full text. "Final Summary Overview, Submitted January 5, 2018". "Date Received: April 2019" | 56 interviewees, 174 of 488 ASCLD members, 46 bloodstain examiners, colleague opinion had no effect, "disagreed" about context relevance, ESR trial called successful, majority of labs had not introduced sequential unmasking. All confirmed | Not applicable (grant report) |
| 9 | Freeman and Stromer 2021, PMC8449066 | Summary only. A letter responding to Dror and Kukucka | See finding 7 | None found |
| 10 | Lou and Sun, arXiv 2412.06593 | arXiv abstract page | Chain-of-thought, "Ignoring Anchor Hints" and reflection reported as "not sufficient". Confirmed at abstract level only | Preprint |
| Cited, not in sources list | Laban et al., arXiv 2311.08596 | arXiv abstract page | Ten models, about 46% flips. Confirmed | Preprint |
| Cited, unread by the engine | Osborne and Taylor 2018, Sci & Justice 58(3): 226-231 | CrossRef confirms, DOI 10.1016/j.scijus.2018.01.001 | Thompson's text calls the trial "successful", as the dossier says | None |
| Cited, unread by the engine | Casu et al. 2024 | Oberlader and Verschuere's reply cites it as Forensic Science International: Digital Investigation 50, 301795, and says LSU-E was applied to deepfake detection | Not read by me either | Not checked |

I could not check Krane et al. 2008 or Risinger et al. 2002, which the dossier already flags as unread lineage.

### Oberlader and Verschuere, figure by figure (full text)

Confirmed: 308 final participants from 317 run (nine excluded for data quality, two for control questions). BF10 = 21.53 and delta median 0.40, 95% CI [0.14, 0.68]. 76% vs 48% deviating (complete vs blind). BF01 = 7.55 and 72% vs 76% (sequencing vs complete). Exploratory rerun excluding 76 participants: BF10 = 189.74 and BF01 = 2.75. In Table 2, sequencing n = 103 with 53 case-specific upward justifications, and 0 in the blind arm. The sequencing arm saw the irrelevant information after applying the scale and after feedback on its result. The authors write that decision rules for when to depart "could help the present debiasing strategy to work". The authors also write that complete withholding "is not possible in forensic psychological assessments".

No quotation in the dossier is presented as verbatim source text. The only quoted strings are a heading from `docs/internal/AUTHORING.md` (verified present, line 131) and the dossier's own illustrative case.

## Findings

All findings are Minor. None changes the verdict, the target or the tier.

1. **Minor. Two published commentaries on the one direct test are not cited.** Kukucka and Quigley-McBride (2025), "On the benefits of sequencing case information to combat bias: A commentary on Oberlader and Verschuere (2025)", Legal and Criminological Psychology 30(2): 185-187, DOI 10.1111/lcrp.12308 (CrossRef confirms it exists; I could not retrieve its text). Oberlader and Verschuere's reply, DOI 10.1111/lcrp.12314, pp. 188-192 (full text read). The reply says the critics objected that LSU-E excludes irrelevant information rather than presenting it late, that giving score feedback lacks ecological validity, and that the design could not measure the processes of change. It also says LSU-E has other elements, such as documenting changes, that future studies should test. The dossier's four stated limits already cover the first three points, so its reading is sound. But the "who to read" paragraph and the "what would reopen the verdict" paragraph should name this exchange. Confidence that the omission is harmless to the verdict: high. Confidence in what the critique itself says: low, because I only have the reply's account of it.

2. **Minor. The null result is described more firmly in the entry than the paper supports.** The paper calls BF01 = 7.55 "moderately" favouring H0. It reports "low stability of the Bayes factors over a wide range of prior widths". The posterior median is -0.08 with 95% CI [-0.29, -0.01], and in the exploratory rerun BF01 falls to 2.75. Data collection also stopped by a preregistered Bayes-factor rule (at BF01 = 6.45, N = 317). The dossier body reports 2.75 honestly but never mentions the low prior-width stability. The entry's `reasoning` and the "decisive reason" say the component "tested null" without this. A fair summary is "moderate evidence of no difference, sensitive to the prior, weaker in the exploratory rerun". Also, 48% of fully blind participants departed from the score too, so the 48% vs 76% contrast measures extra departure, which is how the paper defines bias, not a clean bias rate. The grade is unaffected.

3. **Minor. The decision-journal skill is described slightly wrongly.** The dossier and entry say it "forbids the change this method governs". `skills/think-decision-journal/references/TEMPLATE.md` line 48 forbids editing after the outcome is known. `SKILL.md` has no edit ban at all, and the target skill's own "When NOT to Use" paraphrases it loosely. The method governs a change before the outcome, so the ban does not bite on it. The journal is still the wrong home, because it is a one-shot capture with no reveal step and no change rule. The stated reason should say that instead.

4. **Minor. "Two of four parts, about half" overstates the overlap.** Step 2 of the target seals the standing confidence "before reading new evidence, outside advice, or a counter-view this cycle". It does not form a judgment from triaged task-relevant material alone, so part (b) is only partly carried. Part (d) as the dossier defines it includes "a stricter bar when the first judgment was confident". Step 2 has a named-reason rule but no confidence-keyed bar, so (d) is also only partly carried. The overlap probably still clears the library's 20 percent ceiling, since the shared mechanism is commit before exposure and change only for a named reason. But "about half" is the engine's own tally and not a measured share. The verdict is robust either way.

5. **Minor. Target fit holds, but the fold adds very little.** I confirmed step 2 and step 5 of the target by reading the whole skill, and the commit-first guard shipped as #201 (CHANGELOG.md line 130; backlog line 447 marks it done 2026-10-20). Among the shipped skills I read (decision-journal, reference-class-forecasting, evidence-vs-inference-sort, ladder-of-inference-check, parallel-perspectives-review, linear-model-aggregation, dialectical-bootstrapping, authentic-dissent, veil-of-ignorance, brainwriting), none holds both the seal and the guard against clinging to it. The dossier's descriptions of reference-class-forecasting (steps 4 and 5), veil-of-ignorance (step 5) and dialectical-bootstrapping (steps 2 to 6) match their text. The home is therefore "the target, with the core already landed". The remaining proposal is a relevance test, which amounts to one clarifying clause on "new evidence" in step 2. It is the study authors' untested suggestion, and it targets a failure (irrelevant information cited as a reason) that was shown in laypeople on a risk scale. If a maintainer adds it, it should carry a C label and no claim of effect. The registry comment says each enrichment is a dated item in `docs/internal/backlog.md`. The row should say whether this residual is scheduled or dropped. Delayed reveal and ordered triage (parts a and c) have no home to fold into, and the library-wide fresh-context rule in `docs/internal/AUTHORING.md` already covers separation for set-aside material. So for parts (a) and (c) the honest answer is nowhere, not a different skill.

6. **Minor. Fogliato et al. details.** The dossier lists authors in arXiv order (Fitzke, Parkinson, Wilson, Fisher). CrossRef and OpenAlex give the published ACM order (Fisher, Wilson, Fitzke, Parkinson) and pages 1362-1374, which the dossier leaves out. Separately, the subgroup accuracies (96% vs 94% when the AI was right, 62% vs 66% when wrong) carry standard errors of 1 to 4 points and the paper reports no test on them. The paper itself draws the "not always warranted" conclusion from them, and the dossier follows it, so this is a caveat to add and not an error.

7. **Minor. Freeman and Stromer are framed as objectors, but they endorse the protocol.** From the page summary, the letter supports LSU-E and proposes pairing it with a counterfactual method from forensic epidemiology. Its death-in-custody argument is that the preceding circumstances are a starting point and that the wrong information was "unmasked" in the George Floyd autopsy. The dossier's "context is diagnostic" bullet is a fair paraphrase of that one argument, but the description "conceptual critique" should add that the authors support the method. I read only a summary, so confidence is medium.

8. **Minor. Bucinca et al. is described a little loosely.** The paper tests its three designs (update, wait, on-demand) as one category against simple explainable-AI designs and reports "no significant differences" within either category. So the dossier's conclusion, that the paper cannot credit commit-first alone, is right. But "does not report the update design separately" is too strong, since per-condition descriptives may be shown. Also, for overall performance the over-reliance drop was "not significantly so", and it was significant only in the carb-source task. The abstract-level claim the dossier uses ("reduced over-reliance as a category") is accurate to the abstract and weaker in the body.

9. **Minor. Smaller points.**
   - Oberlader and Verschuere is dated 2024 in CrossRef and OpenAlex (online November 2024), and the authors' own reply cites it as "2024a". The dossier's 2025 follows the volume. Either is fine, but a note would stop a future "wrong year" flag.
   - The bloodstain experiment result in Thompson's report is stated as an expectation of a forthcoming article ("An article ... is currently being prepared"), so it rests on an unpublished grant summary. The dossier cites it only as context, which is acceptable.
   - The alias "segmented testimony" stays in the entry although the dossier says no such named method exists. It was the wave-3 lead name, so keeping it is defensible. I did not check how the site renders aliases.

## Task step 2: where the move belongs

- **In the target, partly and already.** Step 2 (seal before exposure, named-reason change) and step 5 (under-updating guard) hold the working core. The only residual is the relevance clause in finding 5.
- **Not in `think-reference-class-forecasting`.** Steps 4 and 5 do seal an outside-view anchor and then adjust in small amounts, but the sealed object is a base rate, the revealed material is relevant by design, and the skill needs a reference class. Its "When NOT to Use" excludes cases with no comparable class.
- **Not in `think-decision-journal`.** Single-shot capture, no reveal and no change rule (finding 3 gives the corrected reason).
- **Not in `think-evidence-vs-inference-sort`.** It would carry only the triage, and its "When NOT to Use" says it labels the kind of claim, not truth or order of exposure.
- **`draft-blind-verification` is correctly excluded.** `frameworks/registry.mjs` has it as status `cand`, not shipped.
- **Nowhere for delayed reveal.** It is the component that tested null, and the dossier is right not to carry it.

## Task step 3: tier under the conservative rule

C is correct. The honest read is split. The bias the method targets is well documented in experts (Dror, Charlton and Peron 2006), but the protocol has no positive outcome test, and its one direct test of a component is null in laypeople for delayed reveal only. The adjacent human-AI evidence cuts both ways (Fogliato et al.). All evidence is human-subject and transferred. The rule says the lower grade governs, and C is the lowest grade that does not claim contradiction. X would be too strong, because the null test lacks a sealed judgment, a confidence and a change rule, so it does not test the full protocol. The dossier's reopen condition (a second null on the full protocol moves it to X) is sound. M and P are both correctly rejected.

## What I did not verify

- The text of Kukucka and Quigley-McBride (2025).
- Krane et al. 2008, Risinger et al. 2002, Casu et al. 2024, and the FBI study cited by Dror et al. 2015.
- Dror and Kukucka 2021, Quigley-McBride et al. 2022, Freeman and Stromer 2021, and Lou and Sun 2024 beyond page or abstract summaries.
- Whether Bucinca et al. show per-design descriptives (I read the category-level text only).
