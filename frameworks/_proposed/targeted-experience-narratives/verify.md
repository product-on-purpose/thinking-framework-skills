---
title: Targeted Experience Narratives - adversarial verification
slug: targeted-experience-narratives
verifier_date: 2026-11-30
---

# Verification of the targeted-experience-narratives vetting

## Bottom line

The verdict (Fold), the fold target (`reference-class-forecasting`, status shipped at `frameworks/registry.mjs` line 728) and the tier (C) all hold up. Confidence is high on the verdict and the target, and medium-high on the tier. Every bibliographic record and every figure I could check first-hand matches its source. I found no retraction. The problems are in how the dossier characterizes the central source and in what the proposed fold note would claim, not in any fabricated number.

`node scripts/check-proposed-entry.mjs` on `proposed-entry.json` prints "Proposed entry: OK".

## How I checked

I used these sources directly, without a summarizing fetch tool: the CrossRef works API for nine DOIs, PubMed efetch XML for Shaffer (PMID 27090559), Gilbert (PMID 19299622) and Ubel (PMID 15998183), OpenAlex work records, abstracts and the full citing-works list, the PMC full-text XML for Dillard (PMC4033575), and the PMC page for Ellis (PMC7189982). I read the target skill's `SKILL.md` whole, grepped every shipped `SKILL.md` and dossier, and read the "When to Use" and "When NOT to Use" sections of the nearest skills.

## Findings

### 1. Major - "unrepresentative" is the dossier's own inference, and the proposed wall may point at a conflict the sources do not show

The dossier says "The 2016 title says representative accounts failed and unrepresentative ones worked", says targeting "conflicts with the target's warning against a flattering class", and says a fold "must not import 'choose unrepresentative accounts'". The PubMed abstract (read first-hand) defines the two conditions this way: representative narratives describe "a range of possible experiences", and targeted narratives target "the direction of forecasting bias". It never uses the word "unrepresentative".

The 2026 review by Hundal, Scherr and Zikmund-Fisher, which the dossier itself cites, frames the contrast differently. Its CrossRef abstract says experience narratives work "by describing what people most likely (targeted) or might (representative) experience". On that reading a targeted account depicts the modal experience of people who lived the outcome. That is close to the typical outcome of a reference class, which is exactly what the target skill anchors on. So the posture conflict is not established. The abstract supports only "range-covering versus bias-directed", not "representative versus unrepresentative of the experiencers".

Correction: restate the contrast in the source's own terms (range of possible experiences versus direction of the bias), cite the Hundal 2026 "most likely" framing, and say plainly that whether a targeted account is unrepresentative of experiencers is not stated in anything read. The proposed wall can stay ("real reports only, never agent-written; do not curate accounts by guessed bias direction"), but its stated rationale should not rest on "flattering class". Confidence: high that the abstract and the review say what I quote; medium that the conflict is spurious, because the full text is closed.

### 2. Major - the proposed fold note would put a C/M-grade extension inside an S-tier skill without a visible grade

The target skill is tier S and its Evidence section rests on the planning fallacy (Kahneman and Lovallo; Flyvbjerg). The dossier's fold text adds an affective-forecast note to step 2 and cites Gilbert et al. (2009). The dossier says elsewhere that this evidence is "transferred", but the proposed note does not carry that label. This is the laundering failure the engine's grading rule names: a cousin's robustness lifting a different move.

The overlap claim is also generous. Gilbert et al. used one other person's reaction (a single surrogate) in two undergraduate experiments (n = 25 and n = 88). The target skill's step 3 needs a distribution with typical and worst-case values and a named data source. A single surrogate is not a distribution. The "High" overlap in the dossier's table for step 3 should read "partial". The fold still clears the 20 percent ceiling, because the outside-view logic is shared, so the verdict stands.

Correction: require that the fold note state its own grade and design (human forecasters, a single surrogate, tier C or M at best), and that it not touch the target's tier S, its Evidence paragraph, or its eval answer key.

### 3. Minor - "N = 196" and "one condition" misdescribe Shaffer et al. (2016)

The abstract says "participants (N=366) were surveyed about their experiences with 10 common medical events", and "participants (N=196) were again surveyed". Those totals include the people who had experienced an event and supplied the actual-discomfort ratings. Only the people who had not experienced an event made predictions and were randomized to narrative or control. The dossier writes "targeted narratives against control (N = 196)" and "one study of one condition (N = 196)". The randomized comparison groups are therefore smaller than 196, and the design covers 10 events, not one condition. This strengthens the case for a low tier. The figure itself (366 and 196) is correct and matches the abstract.

### 4. Minor - the open item on Ellis et al. (2018) is resolvable, and the answer favors the dossier

The dossier says it "could not confirm whether Shaffer et al. (2016) is" in Ellis et al. I read the Ellis PMC page. Reference 68 is Shaffer et al. (2016), and it carries no asterisk, while the page states "An asterisk (*) denotes studies that were included in the analytic sample". The methods say "two authors could not be reached for the necessary statistical information (67, 68)". So the meta-analysts found the paper, needed its statistics, and did not include it. Confidence: medium, because the same sentence cites reference 67, which does carry an asterisk. Dillard et al. (2010) is reference 42 and is asterisked, so the dossier's statement that Dillard is in the sample is correct. The dossier's quote that the authors "say these interventions do not guarantee more accurate forecasts" is also confirmed ("these approaches do not guarantee an increase in the accuracy of forecasts").

### 5. Minor - the "31 citing works" check was a title scan, and the dossier says so

OpenAlex gives cited-by 34 and a citing list of exactly 31, as the dossier states. Three of the 31 have no DOI. I read abstracts for the three review-type citers (Shaffer et al. 2018, *Annals of Behavioral Medicine*, on narratives; the 2021 IPDAS narrative update; Ludolph and Schulz 2017, a systematic review of 87 debiasing studies). None reports a targeted-versus-representative comparison at abstract level. That supports "no replication found", but only at abstract level. The dossier's wording ("scanned every title") is honest. The task summary's phrasing ("none of the 31 citing works repeats the comparison") is stronger than a title scan can support and should say "no title or abstract I read reports it".

### 6. Minor - the conference-abstract figures have no nameable source

The "8 of 10 events", "5 of 8" and "2 events worse" figures, and the 2015 cold pressor result, come from "search-result text" of SMDM 2014 and 2015 abstracts with no title, DOI or URL. I searched OpenAlex and CrossRef for them and found nothing. The dossier flags them as unverified and gives them no weight, which satisfies the engine rule's "explicitly flag" clause. But `proposed-entry.json` carries the same suggestion ("suggest a failed first attempt and partial success across events") in its reasoning field. Recommend dropping the figures from the entry and the dossier body, or keeping only the sentence "two conference abstracts were seen only as search snippets and could not be located". I could not confirm them.

### 7. Minor - small mischaracterizations of cousin studies

- Dillard et al. (2010): the dossier says "randomized 1,533". The PMC text says 1,744 participated and 1,533 (88 percent) who spent at least 30 seconds on the message were analyzed. The d = .30, d = .11 and d = .11 figures match, and so does the authors' limitation that they did not test whether participants actually overestimated the barriers. The panel was Survey Sampling International, which fits "online panel".
- Yan et al. (2021): the dossier says "hypothetical parents". The abstract says the participants were Amazon Mechanical Turk adults who had a child under 6 or planned a pregnancy within 5 years, reading a vignette about a hypothetical baby. The participants were real parents or prospective parents. N = 1,966 and "narratives increased pessimistic forecasting" are correct.
- Dossier "What it is" gives the example that targeted accounts "describe less discomfort than forecasters expect". The abstract says only that "affective forecasting errors were observed in both studies" and does not give the direction. The sentence is phrased as an "if" illustration, so it is acceptable, but it should say the direction is not stated in the abstract.

### 8. Minor - source count and one unconsidered neighbor

The engine file asks for 3 to 6 named sources; the dossier table lists 10 rows and `proposed-entry.json` lists 9 sources. This is a format overage, not an error. The "other homes considered" list omits `think-futures-wheel`, whose consequence-mapping move resembles the defocusing correction. The omission does not change the result, because Ubel et al. (2005) found that reducing the focusing illusion did not raise disability quality-of-life estimates, but the dossier should name it.

## Source-by-source check

| Source | Existence, authors, year, venue, pages | Figures and claims | Retraction |
|---|---|---|---|
| Shaffer, Focella, Scherer, Zikmund-Fisher 2016, *Patient Educ Couns* 99(10):1611-1619, doi 10.1016/j.pec.2016.04.004 | Confirmed (CrossRef, PubMed, OpenAlex) | N = 366 and 196, 10 events, two separate studies each against a control, RCT publication type, targeted reduced error and representative did not, recommendation sentence all match the abstract. OpenAlex says closed access; I did not retrieve the publisher page | None found; OpenAlex `is_retracted` false |
| Gilbert, Killingsworth, Eyre, Wilson 2009, *Science* 323(5921):1617-1619 | Confirmed (title "The Surprising Power of Neighborly Advice") | n = 25 and 88, judges and participants both mistaken, all match | None |
| Dillard et al. 2010, *Soc Sci Med* 71(1):45-52 | Confirmed; authors Dillard, Fagerlin, Dal Cin, Zikmund-Fisher, Ubel | Ages 49-60, never screened, d = .30, .11, .11, limitation sentence match (see finding 7 on N) | None |
| Ellis et al. 2018, *Ann Behav Med* 52(2):157-174 | Confirmed | 133 effect sizes, 37 publications, N = 72,020, d = 0.24 (regret), 0.29 (behavior), 0.19 (intentions) match. The methods text mentions 38 studies and 135 effect sizes before analytic exclusions, an internal discrepancy in the source, not the dossier | None |
| Hundal et al. 2023, *Commun Monogr* | Confirmed; the record is volume 91(1), pp. 102-125, print 2024 | Two experiments, emotional flow, raised accuracy and intent, no N in the abstract; Zikmund-Fisher not an author; all match | None |
| Yan et al. 2021, *Med Decis Making* 41(3):305-316 | Confirmed | N = 1,966; narratives increased pessimistic forecasting; lowered tracheostomy choice (OR 0.38 and 0.25); no accuracy measure | None |
| Ubel, Loewenstein, Jepson 2005, *J Exp Psychol Appl* 11(2):111-123 | Confirmed; the real title is "Disability and Sunshine: ..." | N = 852, 698, 312 and the adaptation-versus-focusing result match | None |
| Wilson and Gilbert 2005, *Curr Dir Psychol Sci* 14(3):131-134 | Confirmed; CrossRef title "Affective Forecasting", subtitle "Knowing What to Want" | Impact bias, focalism, neglect of quick recovery match | None |
| Hundal, Scherr, Zikmund-Fisher 2026, *Med Decis Making* 46(1):3-14 (online 2025-10-20) | Confirmed | Narrative review; mechanisms need more research; no replication reported; also the "most likely (targeted)" framing in finding 1 | None |
| SMDM 2014 and 2015 conference abstracts | Not found | Not verified | Not applicable |
| Shaffer and Zikmund-Fisher 2013 taxonomy | Found as "All Stories Are Not Alike", *Med Decis Making*, online 2012-10, print 2013 | Date reading as 2013 is acceptable | None |

## Test of the fold claim

Whole-file reading of `skills/think-reference-class-forecasting/SKILL.md` confirms the dossier's quotations of the target: step 2 says "Resist a class that is too narrow or too flattering", step 3 forbids fabricating base rates, and steps 4 and 5 anchor and adjust conservatively. A grep of every `SKILL.md` and every skill dossier for "affective", "impact bias", "surrogat" and "Gilbert" matched only an unrelated "Gilberto" (Montibeller), so the dossier's claim that no shipped skill covers affective forecasting is correct.

The neighbors route as the dossier says. `think-interval-calibration-check` explicitly sends "a wrong central estimate" to `think-reference-class-forecasting`. `think-consider-the-unknowns` sends cases with a genuine reference class to the same target. `think-dialectical-bootstrapping` says that a real reference class dominates simulating a crowd from one mind. `think-woop` and `think-premortem` are single-actor or failure-imagining moves with no step that consults people who lived the outcome.

Verdict on placement: the move belongs in `think-reference-class-forecasting` as a short, graded note, not as a new skill and not in a different skill. "Nowhere" (document only) is the live alternative, and it is defensible because the distinctive half is a curator's device. I agree with Fold, on the condition in finding 2 that the note carries its own grade.

## Test of the tier

The conservative rule in `agents/think-research-framework.md` says that when the honest read is split, or the evidence is transferred from human-subject studies, the entry takes the lower grade. The dossier reads the tested object as M at most and the self-applied move as C, so the split is M/C and the rule gives C. I agree. The reasons hold up against my checks: two separate randomized studies, a cross-study contrast, between-group error, no effect sizes available even to the Ellis meta-analysts, no independent replication found, and no test of a forecaster choosing accounts for their own forecast. The M rating for the tested object is, if anything, generous (finding 3). P is correctly rejected, because no practice of selecting accounts by bias direction was found. The `robust-decision-making` row at registry line 2747 is also tier C for a single-reasoner move, so the precedent exists, though that row in this checkout is still marked preliminary, so "vetted the same day" is a claim I could not check from this tree.

## What I could not check

- The full text of Shaffer et al. (2016): effect sizes, sample source, who wrote the narratives, event-by-event results.
- The SMDM 2014 and 2015 abstracts.
- The full texts of Gilbert, Ubel, Yan and Hundal (2023), so everything about them is at abstract level.
- Whether the Ellis exclusion of Shaffer is certain (finding 4, medium confidence).
