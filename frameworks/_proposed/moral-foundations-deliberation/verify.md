# Verification report: Moral Foundations deliberation (engine run 2026-11-30)

Verifier: adversarial, read-only. Date of checks: 2026-11-30. Scope: `dossier.md` and `proposed-entry.json` in this folder, read whole, plus `skills/think-ethical-matrix/SKILL.md` (whole), the neighbouring skills, `agents/think-research-framework.md`, and the registry rows named below.

## Verdict on the engine's conclusions

- **Verdict (Fold): agrees. Confidence high.** The move belongs in `think-ethical-matrix`, and the fold is already carried out in step 3 of that skill.
- **Fold target (`ethical-matrix`): agrees. Confidence high.** `frameworks/registry.mjs` line 1845 to 1850 shows slug `ethical-matrix` with `status: "shipped"`. The validator (`node scripts/check-proposed-entry.mjs`) passes on `proposed-entry.json`, which I re-ran.
- **Tier (C): agrees. Confidence high.** The reasoning is in finding 9.
- **Source integrity: no fabricated source, no retraction found, no numeric claim without a nameable source.** Every load-bearing citation exists with the right authors, venue and year (one year/volume correction in finding 1). Every figure I could reach matches its source. No quotation in the dossier or entry is presented in quotation marks as verbatim except where noted in finding 5.

I found no Major issue. The findings below are Minor: they tighten citations, upgrade several claims the engine marked as "search-result text only" to first-hand verified, and flag one wording risk in the proposed one-sentence addition to step 3.

## Findings

### 1. Minor: Kalla, Levine and Broockman is cited as 2021 with no volume or pages

- **Evidence.** CrossRef (`api.crossref.org/works/10.1086/716944`) gives *The Journal of Politics* 84(2): 1239-1243, issued 2022-04-01 in print. OpenAlex gives an online date of 2021-08-24. The dossier and the entry say "2021" and give no volume or pages.
- **Correction.** Cite as "Kalla, Levine and Broockman (2022; online 2021), *Journal of Politics* 84(2): 1239-1243". Short research note, which also explains why the dossier could not find a comparison arm on the abstract page.
- **Verified in the same check.** The abstract (OpenAlex, verbatim) states n=52 canvassers, n=1,034 voters, "large effects on interest in taking action" and "some evidence of changes in policy attitudes". The dossier's description matches. The abstract does not mention a comparison arm, so the dossier's refusal to claim that tailoring was isolated is correct.

### 2. Minor: five claims the dossier marks "search-result text only" or "not re-checked" can be stated as first-hand verified

The dossier is conservative here, which is the right default, but these are reachable and the "could not reach" section understates what is checkable.

- **Xu, Mulder, Leliveld and Bijmolt (2025), AOM Proceedings.** The OpenAlex record for doi 10.5465/amproc.2025.18939abstract carries the abstract: 62 papers, 368 effect sizes, small positive effect on behavioral intentions and behaviors, d = .22. The dossier and entry figures match. OpenAlex lists the first author as "Shuang Xu" and CrossRef as "Sylvia Y Xu"; CrossRef's page itself has no abstract, which explains the earlier gap. OpenAlex marks it not retracted.
- **Xu, Mulder, Rink, Bijmolt and Leliveld (2026), PSPB, doi 10.1177/01461672261437934.** The CrossRef record (online 2026-04-23) contains the full abstract. It states "67 papers (k = 399)" and "small, positive effect (d = 0.22)". The five authors and the title in the entry match. The figures were therefore not "search-result text only"; they are first-hand verified via CrossRef. Note the 2025 record is an abstract-only proceedings item that the 2026 journal paper supersedes; the entry should treat 67 / 399 / 0.22 as the governing figure and keep 62 / 368 as the earlier version.
- **Feinberg and Willer (2015), 1,322 participants.** The paper PDF (fetched and text-extracted) gives the per-study sample sizes: Study 1 = 93, Study 2 = 84, Study 3 = 288 (258 after exclusions), Study 4 = 306, Study 5 = 261, Study 6 = 290 (278 after exclusions). These sum to 1,322 before exclusions. The paper does not state a total, so 1,322 is a pre-exclusion sum that matches Stanford's news figure. If the dossier keeps the figure, label it "pre-exclusion sum of per-study N" rather than "search-result text only".
- **Schein and Gray (2018).** The abstract is available (OpenAlex). It is real, with the volume and pages the dossier gives (22(1): 32-70, online 2017-05-14, CrossRef). See finding 4 for a wording problem.
- **"Bridging the Moral Divide" dissertation.** A record exists at `escholarship.org/uc/item/6j60j5mk` (found by search). I could not open the page body through the fetch tool, so the dissertation's claim stays unverified at abstract level beyond what the search text said. The dossier's decision to give it no weight is correct.

### 3. Minor: the Xu meta-analyses do not test foundation matching at all, which strengthens the C grade and is worth saying

- **Evidence.** The 2026 abstract defines the unit as "persuasive messages aimed at invoking moral obligations" and tests moderators of Moral Content (negative framing), Social Aspects (social norms) and Autonomy Restraints (assertive language). Foundation-matched reframing is not named as a moderator in the abstract.
- **Why it matters.** The dossier says the persuasion line "measures persuasion, not deliberation quality". That is true, but run C's S grade was borrowed from an even more distant source: d = 0.22 is for moral appeals in general, not for the foundation-tailored reframing that Feinberg and Willer (2015) and Kalla et al. (2022) study. The dossier should say the meta-analysis cannot be read as a measure of foundation matching either.
- **Confidence.** Medium: I read abstracts only, not the paper's moderator tables.

### 4. Minor: the Schein and Gray paraphrase overstates

- **Claim in the dossier.** "moral judgment runs on a single template of perceived harm, and ... loyalty or purity are varieties of perceived harm", and "the foundation columns collapse into a wellbeing column".
- **Evidence.** The abstract (OpenAlex) says condemnation tracks "three elements: norm violations, negative affect, and ... perceived harm". It says the theory "argues against intuitive harmless wrongs and modular 'foundations,' but embraces moral pluralism through varieties of values and the flexibility of perceived harm". The words "single template" are not in the abstract, and "embraces moral pluralism" cuts against "collapse into one column".
- **Correction.** State only that TDM argues against modular foundations and holds that perceived harm underlies moral content. Drop "collapse into a wellbeing column" or mark it as the dossier's own inference. The conclusion that the vocabulary "bounds how much it can claim" survives.

### 5. Minor: details in the Atari et al. (2023) reading; one quotation in the shipped target dossier is not verbatim against the version I read

- **Verified first-hand.** I downloaded the paper (`osf.io/download/q6c9r/`, an 86-page manuscript) and read it. Abstract: 25 populations, Study 1 N = 3,360 (five populations), Study 2 N = 3,902 (19 populations), Study 3 N = 1,410 (three populations). Table 6 reads Purity intercepts 39.5 percent, Loyalty 24.6 percent, Equality 21.9, Authority 16.7, Proportionality 11.4, Care 5.3; note "A threshold of 25% non-invariance or less is considered acceptable". The founding references are present: Haidt and Joseph (2004); Graham et al. 2009, 2011, 2013. CrossRef confirms authors, JPSP 125(5): 1157-1188, 2023.
- **The purity-caution sentence is reachable.** The dossier lists "the sentence ... that states the purity caution in words" as not reached. It is in the manuscript: "For Purity, caution should be practiced when comparing group-level means."
- **Network result.** The text says the exploratory graph analysis found "one dimension in 16 samples and two dimensions in four samples (Ireland, New Zealand, and Peru)". That is four samples but three countries named, and 16 + 4 = 20, not 19. The dossier's phrase "a single dimension in most of the 19 populations" is safe; do not add counts.
- **Quotation check on the shipped target.** `skills/think-ethical-matrix/evidence/dossier.md` line 97 quotes "scores on care, equality, proportionality, loyalty, and authority" and "25% noninvariance". The manuscript I read has capitalised foundation names, no comma before "and Authority", and "non-invariance" with a hyphen. The shipped dossier says it checked the published PDF at par.nsf.gov, which may differ from this manuscript. I could not reach that PDF. This is outside the proposed files, so I flag it for the maintainer to re-check against the version of record; it does not change the verdict.

### 6. Minor: the proposed one-sentence addition to step 3 can contradict step 4 and the voiceless rows

- **Evidence.** The proposed addition says to attribute a foundation only from the party's own stated concerns, with a confidence flag. But step 4 of `think-ethical-matrix` says to fill every party-by-column cell with an impact specification and not to leave blanks. And step 2 requires rows for voiceless parties, which have no stated concerns. The "When NOT to Use" section also says cells are impact specifications, not perspective voicings. Read literally, a rule that a foundation is attributed only from stated concerns leaves cells empty or pushes the matrix toward voicing.
- **Why it matters.** The dossier itself identifies this tension in prose but the proposed sentence does not resolve it, so the edit as drafted could fail the matrix's own quality checklist.
- **Correction.** Scope the sentence to voiced parties and tie the flag to the existing tags. For example: for a party that can state its own concerns, mark a foundation as that party's concern only where the party stated it, otherwise tag the cell [contested] and flag low confidence; voiceless rows keep impact claims and are never attributed a foundation. Never infer a foundation from group identity (Graham, Nosek and Haidt 2012); the agent's own moral profile is not neutral (Abdulhai et al. 2024).
- **Confidence.** Medium-high: this is my reading of the two skill steps.

### 7. Minor: two shipped skills the dossier did not test as alternative homes

- **Evidence.** `think-problem-restatement` varies framings by "altitude, stakeholder, and goal-versus-implementation", and `think-causal-layered-analysis` has a worldview layer for clashing worldviews. Neither appears in the dossier's homes table.
- **Effect on the verdict.** None. Neither names concerns by a fixed vocabulary or produces a party-by-concern grid, so neither could host the move. The dossier's reading of the other candidates is accurate: `think-interest-based-negotiation` step 2 requires a counterparty and a deal (it infers counterparty interests with confidence flags, as the dossier says); `think-veil-of-ignorance-reasoning` sets identity aside; `think-reflective-equilibrium` has no party roster (its own description routes parties-by-principles audits to the ethical matrix); `think-speculative-harms-anti-goals` is a harm frame; `think-boundary-critique` decides who counts. Add these two to the table for completeness.

### 8. Minor (confirmed claim, follow-up needed outside this run): the `stakeholder-lens-review` registry row is wrong

- **Evidence.** `frameworks/registry.mjs` line 91 to 101 says the row "ships as the stakeholder mode of parallel-perspectives". `skills/think-parallel-perspectives-review/SKILL.md` names six lenses (facts, upside, risks, intuition, alternatives, process) and has no stakeholder mode; a grep for "stakeholder" in that file returns nothing. A repo plan (`docs/internal/plans/2026-06-17-track-b-showcase.md` line 52) states the skill was "cut for overlap" and is not shipped. `skills/think-ethical-matrix/evidence/dossier.md` line 64 nonetheless cites "its folded stakeholder-lens mode" as an existing mode.
- **Verdict on the dossier.** The engine is right, and this is a real catalog inconsistency. It does not change this fold, but the registry row and the ethical-matrix dossier line should be corrected as a separate item.

### 9. Tier test against the conservative rule: C holds

- **Rule.** `agents/think-research-framework.md` says a split or transferred read takes the lower grade, and that S or M needs backing on the ACTUAL move.
- **Test.** The only S-tier-looking line (persuasion, run C) is borrowed from a sibling operation (writing appeals in a target's moral terms) on human subjects. The instrument validation (Atari et al. 2023) grades the measure, not the move. No study of deliberation quality or of agents exists, and I found none either; the one evaluated program (Selterman, Welker and Duong 2025) measures moral reframing accuracy against a waitlist group, with two of three authors at the developer institute (OpenAlex: Constructive Dialogue Institute). The honest read is C, and the lower-grade rule gives C even before considering P.
- **Why not P.** P needs an established practice of foundation columns in ethics analysis. I searched the shipped skills (`Moral Foundations`, `MFQ`) and found it only in `think-ethical-matrix`, added 2026-10-20 as the optional column set.
- **Why not X.** The contrary evidence (Graham, Nosek and Haidt 2012; Table 6; the network result; Schein and Gray) bounds use but does not test and refute the move.
- **Consistency.** The shipped skill already grades the column set C on its own while the skill is P, so the entry tier and the target agree.

### 10. Mechanical checks on the entry, retractions

- `check-proposed-entry.mjs` passes. `foldInto` matches a `shipped` slug. `evalDate` is 2026-11-30. The entry has no `dossierPath`, which matches other `_proposed` entries (check-registry only checks `dossierPath` when present). Source `kind` values are free text under the registry rules.
- **Retraction check.** OpenAlex `is_retracted` is false for Graham, Nosek and Haidt (2012); Kalla et al.; Atari et al.; Feinberg and Willer (2015 and 2019); Schein and Gray; Abdulhai et al.; Selterman et al.; and the 2025 Xu et al. record. CrossRef shows no `update-to` on the 2026 Xu et al. record. I did not find a retraction notice for any cited source.
- **Other first-hand matches.** Graham, Nosek and Haidt (2012): 2,212 US participants, direction right but magnitude exaggerated, "Liberals were least accurate about both groups" (OpenAlex abstract, verbatim). Abdulhai et al. (2024): authors, EMNLP 2024 pp. 17737-17752, abstract wording matches the dossier, and the abstract does not name which foundations the models favour, as the dossier says. Feinberg and Willer (2015): authors, PSPB 41(12): 1665-1681, six studies, same issue list. Feinberg and Willer (2019): *Social and Personality Psychology Compass* 13(12), doi 10.1111/spc3.12501.

## What I could not confirm

- The text of the Berkeley dissertation (page body did not load).
- Xu et al. moderator tables (abstracts only), so finding 3 is at abstract level.
- The published-version wording of the Atari et al. purity sentence (I read an OSF manuscript, not the JPSP version of record).
- Selterman, Welker and Duong (2025) methods and effect sizes (abstract only, as the dossier says).
- Whether Kalla et al. had a comparison arm (not stated in the abstract).
- The fix of the dossier's "pages 12 to 15" reading claim, which I cannot independently check.
