# Verification report: Positive deviance (bright-spots analysis)

Verifier run date: 2026-12-12. Checkout: E:/tmp/tfs-wave5-brief. Files read whole: `frameworks/_proposed/positive-deviance/dossier.md` and `proposed-entry.json`.

## Bottom line

I agree with the verdict (document only, status cand, verdict reject), the tier (C), the family (systems-and-consequences, with strategy-and-opportunity as a defensible alternative) and the empty foldInto. Confidence is medium to high.

I do not agree with how the decisive reason is worded. The engine says the package "has two direct tests that found no effect". That wording is one-sided. The first-hand record shows a pooled null with extreme heterogeneity that contains positive individual trials, plus a systematic review the dossier never cites that reports mixed results. This does not change the verdict or the tier, because both rest on the absence of any test of the session-sized move. It does change what the dossier and the registry `reasoning` field should say.

How I read sources: CrossRef and OpenAlex records, including OpenAlex abstracts, were read first-hand through their APIs. Full-text figures were read through the WebFetch tool, which returns a model-written summary. Those figures are therefore the same depth as the engine's "tool summary" label, and I mark them that way below.

## Findings

### 1. Major: the "two direct tests that found no effect" framing hides positive package trials and a mixed systematic review

Evidence, checked first-hand:

- The Triatmaja et al. (2023) abstract, read from OpenAlex, says the three pooled differences were not significant. The same abstract also says "There was an increase in LAZ, WAZ, and WHZ scores in the intervention group". The full text, through the fetch tool, says the pooled set is 4 studies (3 for LAZ and WHZ). Three of the four are randomized (Kang, Ethiopia; Schroeder, Vietnam; Young, Cambodia) and one is quasi-experimental (Anino, Kenya). The authors rated the whole set "a low risk of bias". I-squared was 98 percent for LAZ and 93 percent for WAZ and WHZ. The non-significance is therefore a heterogeneity and small-k result, not a finding of no effect in each trial.
- Kang et al. (2016), *Maternal and Child Nutrition*, doi 10.1111/mcn.12349, is the Ethiopia cluster randomized trial inside the pooled set. Its OpenAlex abstract reports 1,790 children and 12 clusters (6 vs 6). It reports a length-for-age difference of 0.021 z per month (95% CI 0.008 to 0.034) and 8.1 percent lower stunting at 12 months (P = 0.02). The authors conclude the programme "was effective". The programme adapted the Positive Deviance/Hearth approach. The dossier names only the Schroeder trial as positive and never names Kang or Young.
- Bisits Bullen (2011), *Tropical Medicine and International Health*, doi 10.1111/j.1365-3156.2011.02839.x, is "The positive deviance/hearth approach to reducing child malnutrition: systematic review". It is absent from the dossier and the entry. Its OpenAlex abstract reports 10 peer-reviewed studies and 14 grey-literature reports covering 17 programs in 12 countries. Nine programs used a pre-post design with no control. Of the eight programs that reported nutritional outcomes, five reported some positive result. The authors call the overall result "mixed". Both RCTs improved carer feeding practices. This review is not retracted (OpenAlex `is_retracted` false). It is the earlier and wider test of the package, and the brief's rule "Report negative results as prominently as positive ones" cuts both ways: a reader of the decisive reason would think the package evidence is null when it is mixed and leans positive.

Correction: replace "two direct tests that found no effect" with wording such as "the pooled test of the package is non-significant and extremely heterogeneous, and its individual randomized trials lean positive; the evidence for the package is mixed, and no test isolates the move". Cite Bisits Bullen (2011) and Kang et al. (2016). The tier does not move, because the session form is untested either way.

### 2. Major: the Sreeramoju et al. (2018) null is weaker than the dossier makes it, and the paper's headline result is positive

Evidence:

- The OpenAlex abstract concludes "A positive deviance approach appeared to have a significant impact on patient safety culture". The culture score was steady at 69 percent on PD wards and fell from 79 to 75 percent on non-PD wards (P = .005). The abstract says "Systemwide interventions independent of PD resulted in HAI reduction in both intervention and control wards". Monthly HAI rates fell from 4.8 to 2.8 on control wards and from 5.0 to 2.1 on PD wards.
- The full text, through the fetch tool, says "The differences between the 2 study groups were not statistically significant" for HAI. So the engine's figure is right at tool-summary depth. But the study is six wards at one hospital, it calls itself observational, and a CMS-agreement hand-hygiene programme ran hospital-wide. A non-significant difference here cannot distinguish "no effect" from "no power". The dossier itself says it is confounded, but the dossier's `proposed-entry.json` reasoning and the summary's decisive reason still count it as a direct test with no effect.
- Who judged the outcome: HAI was found "through review of medical records by the study team" (fetch-tool summary). The dossier says "chart review, not self-report" but omits that the reviewers were the study team, which matters under the grading rule "Say who judged the outcome". The same paper lists the research staff as running the PD inquiry.

Correction: label Sreeramoju as "small, confounded, inconclusive on HAI, positive on culture", not as a null test. Add that the study team reviewed the charts.

### 3. Minor: dossier says the programmes were "multi-week"; the tool-summary of the full text is internally inconsistent

The Triatmaja Table 2 (fetch-tool summary) gives "10 to 12 days intervention" with 6 to 12 months follow-up. The text is said to give conflicting durations (for example 2 weeks and 12 months for the same trials), and per-study sample sizes disagree with the text (Kang 1,125 in the text vs 1,790 in the table; Schroeder 240 vs 232). The dossier already notes the 2,459 vs 2,467 mismatch. It should say "10 to 12 days of sessions plus 6 to 12 months of follow-up" or say the durations are inconsistent in the source. This does not affect the tier argument, which only needs the package to differ from a session.

### 4. Minor: the "unlocated" 2023 Ethiopian cluster randomized trial is probably Kang et al. (2016)

Dossier last section lists "a 2023 Ethiopian cluster randomized trial" as unlocated. A Crossref and OpenAlex search found Kang et al. (2016), a cluster RCT in rural Ethiopia, already inside Triatmaja. I cannot confirm that the engine's lead is this paper, because the lead says 2023 and Kang is 2016. A later Ethiopian protocol (West Omo Zone) and a Bangladesh registered trial also appeared in a search and I did not open them. Treat the lead as "possibly Kang et al. (2016)" and keep it carrying nothing.

### 5. Minor: retraction status for Marsh et al. (2004) can be closed, and the engine's metadata checks hold

- All ten DOI-bearing sources exist in CrossRef with matching authors, year, venue, volume, issue and pages: Triatmaja (Nutrients 15(8) 1961), Sreeramoju (OFID 5(10) ofy231), Baxter 2016 (BMJ Qual Saf 25(3):190-201, online 2015-11-20), Bradley 2009 (Implement Sci 4:25), Bradley 2006 (NEJM 355(22):2308-2320), Baxter 2019 (28(8):618-626), Denrell and Liu (PNAS 109(24):9331-9336), Denrell 2003 (Organ Sci 14(3):227-243), Geddes (Polit Anal 2:131-150), Marsh et al. (BMJ 329(7475):1177-1179). CrossRef shows no `update-to` notice for any of them.
- OpenAlex `is_retracted` is false for all ten, including Marsh et al. (2004), whose status the dossier says was not checked, and Wishik and Van der Vynckt (1976), doi 10.2105/ajph.66.1.38 (AJPH 66(1):38-42, correct). That status check is a metadata flag, not a search of publisher pages for corrections or expressions of concern, which I did not run.
- Wishik and Van der Vynckt (1976): the OpenAlex abstract says "upper 25 per cent in height and weight", matching the dossier's "upper quarter".
- Pascale (2010) at Harvard Business Press and Zeitlin (1990) at United Nations University exist in Open Library. The Heaths' *Switch* (2010) was not confirmed from the Open Library result, which returned unrelated first-publish years, so "bright spots" attribution to *Switch* stays unverified by me.
- The proposed entry passes `node scripts/check-proposed-entry.mjs` (single-entry schema OK). It has no `dossierPath`, which the document-only precedent row for lookahead-search-with-backtracking carries; this is a paste-time step, not a defect.
- No en-dash or em-dash appears in either file.

### 6. Quotations and numbers: all checked items match; two are paraphrases

Verbatim and correct (against OpenAlex abstracts or the fetch-tool full text):

- Triatmaja: "There were no significant differences between the intervention and control groups" and "can be used as an alternative". Pooled mean differences, CIs, k, n and I-squared (0.33, -0.36 to 1.03, 3 studies, n = 1,574; 0.28, -0.04 to 0.61, 4, n = 1,681; 0.25, -0.16 to 0.66, 3, n = 1,574; 98 and 93 percent), and asymmetric funnel plots all match the full-text summary.
- Baxter 2016: "37 of 818 articles met the inclusion criteria", "Research quality was low, articles lacked detail and comparison groups were rarely included". The third quotation is a truncation: the source continues "and compared with other quality improvement approaches", which supports the dossier's "no comparison with another approach" point and could be quoted in full.
- Baxter 2019: 4 plus 4 wards, 70 staff, 8 focus groups, 14 characteristics, "no 'silver bullets'". Bradley 2006: 365 hospitals, 28 strategies, six associated, 8.2 to 19.3 minutes. Bradley 2009: four stages, the suitability conditions, and "Based on hypotheses from the qualitative study, we developed a web-based hospital survey" (fetch-tool summary).
- Marsh 2004 (fetch-tool summary): 12 communes, 240 children (120 and 120), monthly for six months and again at 12 months; 74 percent figure cites a 1997 BASICS report and a 1999 book chapter; "relatively weak study designs"; "four to six people"; Hearth appears only in reference titles.
- Denrell and Liu: "69 out of 119 participants never predicted higher performers to be less skilled than those with moderately high performance". The dossier paraphrases this as "never predicted that the top performers could be less skilled than moderately high performers". It is a fair paraphrase, but it is given without quotation marks, which is correct. The page says participants had feedback and incentives, so the finding is stronger than the dossier's plain "small experiment" suggests.
- Geddes: three published studies. Denrell 2003: the abstract does not state a formal model, as the dossier says.
- Design claims: "randomly assigned three of six wards" and "the authors describe the study as observational" are in the Sreeramoju abstract. The dossier states no claim that the Bradley 2006 study was preregistered or independent.

Nothing in the engine's quotations is invented. The problems are framing (findings 1 and 2), not fabrication.

### 7. Minor: search for a missed direct null on the move did not find one

One WebSearch and two CrossRef bibliographic searches found no study that compares outlier extraction with another hypothesis-generating method, for people or for agents, and no direct null of the move. They did find the sources in findings 1 and 4, and an AEA registry entry for a randomized trial of positive deviance in Ugandan education (Atuhurra, doi 10.1257/rct.5238). That entry is a registration, not a result, and I did not open it. I did not search for language-model studies beyond a single query, matching the engine's depth. So "no test of the move" survives, with low to medium confidence given the narrow search.

### 8. Distinctness: overlap claim confirmed

I read the relevant sections of the five SKILL.md files and the problem-restatement file under `E:/tmp/tfs-wave5-brief/skills/`, and grepped `frameworks/registry.mjs`.

- `think-reference-class-forecasting`: When to Use is cost, time or odds of success; step 2 says "Resist a class that is too narrow or too flattering". Both quoted claims match. Picking best performers is a flattering subset, so the proposed fold step would contradict the target.
- `think-qualitative-comparative-analysis`: the front matter says `posture: warn_redirect`, `recommendation-policy: explicit_request_only`, and its description routes comparable case sets to reference-class forecasting and a single case to process tracing. The engine's reach argument holds.
- `think-causal-dag-adjustment-check`: its When to Use names "Only survivors, hires, renewers, respondents or 'active' accounts were kept", and When NOT to Use covers estimation and does not discover a graph. It is the downstream audit, as the dossier says.
- `think-process-tracing` covers N equals one and its own text names causal-dag-adjustment-check and the contested QCA lens as the cross-case routes. `think-after-action-review` step 4 is "Capture what to sustain" for one's own event. `think-problem-restatement` has no strengths-based or peer-contrast step.
- Grep of the registry and all SKILL.md files for "positive deviance", "bright spot", "appreciative", "outlier", "best performer", "top performer" and "benchmark" found no shipped method that selects outliers and extracts practices. Positive deviance appears only in the wave-5 brief (line 57) and the new files. Appreciative Inquiry appears only in the brief's fold table (line 133) as one researcher's call.
- The 20 percent ceiling: I count the same five working parts and agree that no shipped skill covers more than one of them. The fractions remain judgments. Verdict reject (document only) is not a Fold, so there is no foldInto to match and no alias is proposed for a shipped entry. The three aliases are on the new entry, and none collides with an existing alias in the registry.

One omission, Minor: the brief lists a separate wave-5 lead, "Aids to generating hypotheses, as distinct from testing them" (line 57 area). If that lead is ever built, positive deviance's analytic core is a hypothesis-generating move that belongs there. The dossier does not mention it, and the verdict does not depend on it.

### 9. Tier: C is correct

The rules in `agents/think-research-framework.md` and the brief's "How to grade evidence" say split or borrowed evidence takes the lower grade, and the graded form is the one a single reasoner runs in one session. The package is a facilitated community programme with 10 to 12 days of sessions and 6 to 12 months of follow-up. The session form has no test. C follows. X is not warranted, because no study shows harm and the trap literature (Denrell and Liu 2012; Denrell 2003; Geddes 1990) justifies a When NOT condition, not a refutation. P would be wrong, because it grades the method as practised, not the session form. The dossier's own caveat that human evidence cannot raise an agent line is also right.

## Verdict check

Document only (status cand, verdict reject) is supported. Not Build: no evidence for the session-sized move, and the guard against chance extremes (Bradley stage 3) is dropped. Not Fold: the asking situation ("some sites already succeed with the same resources") does not reach reference-class forecasting, whose step 2 forbids a flattering class, or QCA, which is explicit-request-only, or causal-dag-adjustment-check, which audits a claim already on the table. Not no-entry: the method is well known by two names, so a by-name request needs a recorded residue. Not out of scope: the analytic core is something one reasoner can do.

## What to change before paste

1. Reword the decisive reason and the `reasoning` field per findings 1 and 2, and cite Bisits Bullen (2011) and Kang et al. (2016) (finding 1).
2. Say the HAI reviewers were the study team (finding 2).
3. Fix the "multi-week" wording (finding 3), mark the Ethiopian lead as possibly Kang et al. (finding 4), and close the Marsh retraction check (finding 5).
4. Add `dossierPath` when pasting.

## What I could not confirm

- The Young et al. (Cambodia) result: I saw only a search snippet saying the traditional programme had a positive effect at 3 months. I did not open the paper.
- The Heath and Heath (2010) attribution, and the two unlocated scoping reviews.
- Full text of any source directly; every full-text figure above is through the fetch tool's summary.
- Whether the Denrell and Liu experiment details in the supporting information match the engine's description; I read only the PMC main text summary.
