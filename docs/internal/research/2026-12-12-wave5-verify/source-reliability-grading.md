---
title: Verification of the source-reliability-grading vetting
slug: source-reliability-grading
verified: 2026-12-12
verifier: adversarial verifier (research-engine run, wave 5)
---

# Verification report: source-reliability grading (the Admiralty code)

## Bottom line

I agree with the verdict: document only (status cand, verdict reject), tier C, family assumption-and-belief-challenge, no foldInto. Confidence is medium on the tier and medium on the verdict. I did not find a verdict or tier that the evidence supports better.

I do not agree with how a few passages describe the evidence. One passage is contradicted by a source abstract (finding 1), and one sentence in the entry text frames a high agreement figure as support for "only moderate" agreement (finding 7). The Field Manual 30-5 date is a small sourcing wrinkle, not an error (finding 2). None of these moves the tier or the verdict. The first two should be corrected before the entry is admitted.

My agreement with tier C is conditional on one open item that I could not close: the body of Irwin and Mandel (2019), whose abstract says its guidelines are "supported by empirical evidence". OpenAlex reports the article as not open access, and I did not reach it. If that body holds an accuracy or calibration comparison of two-scale grading against a numeric estimate, the grade would move.

Every bibliographic record the dossier cites exists and matches CrossRef, OpenAlex or arXiv on authors, year, venue, volume and pages. I found no retraction, correction or expression of concern on any record that has a metadata record. The proposed entry passes `node scripts/check-proposed-entry.mjs`. Neither file contains an em-dash, an en-dash or a mention of pm-skills.

## What I checked, and how deeply

Read-depth caveat for the whole report: every web read below went through WebFetch, which answers a prompt about a page with a small model. By the brief's own rule, a tool's summary of a page is not a first-hand read. Where I quote a passage, the quotation is what that tool returned for the page, and I name it as a quotation. Nothing here is a plain full-text read of a source. The "Defence Research and Development Canada" affiliation of the Kelly et al. authors and the dossier's claim that "no study by the system's originators exists" were not checked first-hand by me, and the second is an absence claim that I could not test beyond the searches in finding 6.

- Kelly, Budescu, Dhami and Mandel (2025): CrossRef record, and the Cambridge Core HTML article text, queried through WebFetch in both of its text chunks (the page is 159,681 characters, and the second chunk held only the reference list, captions and a footer). The figure and table cells did not render, on the Cambridge article page or on its core-reader page, so any number that lives only in Table 3, 5 or 6 is unconfirmed by me (finding 3).
- Samet (1975), Mandel et al. (2023), Irwin and Mandel (2019): CrossRef records, and OpenAlex abstracts rebuilt from the inverted index in word order (the abstracts of Samet and Irwin and Mandel were quoted back to me in word order and match the dossier's quotations).
- Baker et al. (1968) and Miron et al. (1978): CrossRef records. The Baker figures: Icard (2024) on arXiv, HTML version, quoted through WebFetch.
- Yang and Menczer (2025): arXiv abstract page and the CrossRef record of the WebSci DOI. Loru et al. (2025): CrossRef, the arXiv abstract page, and passages of the arXiv HTML v3 quoted through WebFetch. Ge et al. (2025): arXiv abstract. Peterson et al. (2026) and Karakas and Simsek (2026): the NeurIPS virtual pages.
- Registry, skills and engine: `frameworks/registry.mjs`, the SKILL.md of `think-evidence-vs-inference-sort`, `think-walton-argumentation-schemes` and `think-draft-blind-verification` whole, and the first 40 to 50 lines of `think-consider-the-unknowns` and `think-analysis-of-competing-hypotheses` including their "When NOT to Use" sections. I also read the lateral-source-check dossier line that the engine quotes, the lateral-source-check verifier report, `agents/think-research-framework.md` and the grading section of the wave-5 brief.

Not reached: the Irwin and Mandel (2019) body (closed access), the Samet (1975) body, the Baker and Miron primary reports, the NATO STANAG and AJP documents, the Peterson and Karakas posters beyond their abstracts, and the NATO STO SAS-114 material (finding 6).

## Findings

### 1. Major. The dossier calls the Irwin and Mandel (2019) proposal "untested", but the abstract says it is empirically supported.

The dossier's by-name section says "that proposal is itself untested", and item 6 calls the paper "a critique with proposals, not an outcome test". The OpenAlex abstract, rebuilt in word order, reads: "Specific guidelines, supported by empirical evidence, include use of numeric probability estimates to quantify the judged likelihood of information accuracy, promoting collector-analyst collaboration and periodic revaluation of information as new information is acquired." The authors therefore claim empirical support for the numeric-probability guideline. The engine read only this abstract, so it cannot know that the support is thin, and "untested" is a claim about a study's design that the source contradicts.

The quotation the dossier does use, "mask rather than effectively guide subjectivity", is verbatim.

A related overstatement sits in the entry's decisive reason and in "Why it does not ship". They say the research line's own recommendation, from Samet (1975) and Irwin and Mandel (2019), is "a single numeric probability of accuracy". Samet's abstract recommends "the development of a single-dimensional, quantitative scale", which is not stated to be a probability. Irwin and Mandel list numeric probability as one of three guidelines inside a proposal to replace rigid all-purpose methods with context-sensitive guidelines.

Correction: replace "untested" with "the authors cite empirical support that this run could not read, because the article is closed access". Rewrite the decisive reason to say that Samet recommends a single-dimensional quantitative scale and Irwin and Mandel recommend numeric probability estimates among other guidelines.

Effect on the tier: not checked. I tried for an open copy, and OpenAlex reports `is_oa: false`, no `oa_url` and no PDF location, so I did not read the body. The abstract's sentence describes support for numeric probability estimates, not a comparison of two-scale grading against them. But I cannot rule out that the body contains such a comparison, and if it does the grade could move toward X or toward a higher grade. My agreement with C is conditional on that item, and it is listed in the unreached sources below.

### 2. Minor. The two sources the dossier cites for Field Manual 30-5 give different dates, and the dossier reports only one.

The lineage section says the US Army's Field Manual 30-5 (1951) carried an earlier version, "as cited by Kelly et al. (2025) and Icard (2024)". The reference list of Kelly et al. reads: "United States Department of the Army. (1951). Field manual FM 30-5, combat intelligence. Washington, DC." So the 1951 date is correct for Kelly et al. In Icard's reference list, entry [12] is "FM-30-5 (Field Manual): Combat Intelligence, Department of the United States Army, 1971". The two sources therefore date the manual differently, which probably reflects two editions. The dossier's sentence is correct for Kelly et al. and not for Icard.

Confirmed in Kelly et al.: the code was "developed by the British Admiralty's Naval Intelligence Division during World War II" (citing Hanson 2015 and Irwin and Mandel 2019), NATO STANAG 2511 is cited as NATO (2003, first edition), AJP-2.1 is cited as NATO (2016, edition B, version 1) and described as the updated version, a source rated A is "tried and trusted", and a completely novel source is rated F.

Correction: write "Field Manual 30-5 (1951 in Kelly et al.; Icard cites a 1971 edition)". No change to the verdict or the tier.

### 3. Minor. Two Kelly et al. figures could not be reproduced, and one preregistration statement is broader than the source.

- I made one extra attempt at the tables through the Cambridge core-reader page for the same article. It carries the same text, and Tables 3 and 5 are placeholders there too. The text I read confirms the direction of every trustworthiness result: "in all 3 comparisons, the item with higher source reliability had higher ratings" in Experiment 1, and in Experiment 2 "2 out of 3 comparisons (A5-E1 and C5-E3)", with "A3 was not rated significantly more trustworthy than C1". I could not confirm "p = .210" or "Cohen's d 0.64 to 0.72", because Tables 3 and 5 did not render. The article does not name Cohen, and the d values I could see in the text (0.27, 0.65 and others) are not clearly this range. Neither figure is load-bearing.
- Confirmed from the text or the abstract: 74 analysts (52 Canadian, 22 UK) and 175 nonexperts; the codes A1, A5, E1, E5 plus A3 and C1 in one set and C5 and E3 in the other; 100-point sliders; accuracy, informativeness and likelihood of use each elicited twice; F(1, 72) = 562.06 and 490.91 with generalized eta squared .51 and .48 in Experiment 1; F(1, 173) = 393.52 and 398.41 with .27 and .26 in Experiment 2; A5 against E1 on accuracy, t(73) = 2.30, p = .024, d = .27; error lowest at medium consistency; the consistency hypothesis called inconclusive; the reanalysis of the Mandel et al. data with a different scoring rule; Icard's three-by-three matrix described and untested; funding from CSSP-2018-TI-2394 and the Department of National Defence project AC2I-031.
- Preregistration: the article states that Experiment 2's analyses were not preregistered, and the text I read is silent on Experiment 1. The dossier says so correctly for Experiment 2. The entry's `reasoning` says "analyses not preregistered" for the whole study. Narrow that to Experiment 2.
- "No ground truth, no no-code condition, hypothetical items" is the dossier's inference. The article never uses the word "hypothetical" and does not discuss ground truth, but each item is presented only as "a piece of information with this combination of reliability and credibility ratings", so the inference is sound. Say "items carried codes only" and mark the rest as inferred.

### 4. Minor. The Samet versus Kelly "could not reconcile" note overstates the conflict.

Samet's abstract, verbatim in word order, says "Subjects were relatively consistent in their interpretations, but marked differences between subjects were observed." Kelly et al. say that for Samet "consistency was ambiguous or inconsistent for one-third of the cases", which leaves two thirds consistent, and that the "vast majority of participants were inconsistent at least some of the time". Those two readings can both hold, because "relatively consistent" is compatible with a third of cases being ambiguous. Write that the two descriptions are reconcilable, and keep the caveat that the Samet body was not read.

All other Samet statements in the dossier match the abstract: 37 intelligence officers, two replications, accuracy rating weighted much more than reliability rating, a linear relation between rating level and probability, "Most subjects were unable to treat reliability and accuracy independently", and the recommendation of a single-dimensional quantitative scale. The Mandel et al. (2023) abstract matches too, including N = 25 and 27, the 6 by 6 by 2 design, the ten retested items, and the fall in intra-analyst reliability, inter-analyst agreement and effective cue use as inconsistency rose.

### 5. Minor. The Baker figures are confirmable as reported by Icard, and the Baker identifier is thinner than the dossier implies.

- Icard (2024, arXiv HTML) says: "In 1968, Baker, McKendry & Mace analyzed 695 joint ratings", "87% of the scores (NN = 608 out of 695) fell stricly along the diagonal", "score B2 alone comprised 75% of all the ratings", and the collected ratings "differed from the instructor's solution about 49% of the time for credibility, and 15% of the time for reliability". The dossier's figures match. They remain secondary, because the Baker report was not read, and the dossier correctly keeps them out of the tier.
- The CrossRef record for 10.1037/e463552004-001 is a PsycEXTRA dataset record titled "Certitude judgments in an operational environment" by Baker, McKendry and Mace, 1968. It carries no report number or issuing laboratory. "Technical Research Note 200" comes from Icard's reference list, and "Behavioral Science Research Laboratory" came from neither source I read. Mark that name unconfirmed.
- Miron, Patten and Halpin: CrossRef confirms the title "The Structure of Combat Intelligence Ratings", the three authors, September 1978, Defense Technical Information Center, report ARI-TP-286.
- The dossier says retraction checks were not run for Baker and Miron. CrossRef shows no retraction or correction notice on either record, so the table can say "CrossRef: none" for both.

### 6. Minor. I found no direct null or failed replication, and I found one supporting adjacent study the engine missed.

- Direct tests of two-scale grading against a single estimate or no grading: none found. I ran five web searches (Admiralty code with ground truth, numeric versus verbal Admiralty ratings, language-model prompts with two ratings, structured analytic techniques with source ratings, and supplied versus self-assessed reliability). The absence is as weak as the engine's own: several searches, not a systematic review.
- Missed adjacent support: Hwang, Park, Park, Kim, Park and Ok, "Retrieval-Augmented Generation with Estimation of Source Reliability", arXiv 2410.22954 (v1 2024-10-30, v5 2025-10-14, preprint, venue not stated on the page). The abstract says RA-RAG "first estimates source reliability by cross-checking information across multiple sources", aggregates by weighted majority voting, and "consistently outperforms baselines". This supports the direction that estimated or supplied reliability helps an agent. It uses one reliability weight per source, not two scales, so it does not test this move and should not change a grade. It belongs in the agent line with the Peterson and Ge results.
- A NATO STO SAS-114 experiment (Annex D of STO-MP-SAS-114) appears in search results as a precursor of the Kelly et al. work and cites Samet. Both the plain and the percent-encoded sto.nato.int URLs returned HTTP 404 to me, so I did not read it. Treat it as an unreached lead.
- Search summaries said Samet's participants were "Army captains". The Samet abstract says "intelligence officers", so the dossier's wording is the verified one.

### 7. Minor. The entry text uses the Loru figure of 85 to 97 percent as support for "only moderate", and it is a high figure.

The entry's `reasoning` says "Recall-only source ratings agree only moderately with experts (Yang and Menczer 2025, nine models, average rho 0.50; Loru et al. 2025, PNAS, six models, 85 to 97 percent on unreliable domains through a tool summary)". A tool-mediated read of the arXiv HTML v3 returned these Loru figures: six models (DeepSeek V3, Gemini 1.5 Flash, GPT-4o mini, Llama 3.1 405B, Llama 4 Maverick, Mistral Large 2), 2,286 domains "successfully classified", agreement "ranging from 85 to 97% across models" on domains NewsGuard rated Unreliable, and "GPT-4o mini and Llama 4 Maverick, in particular, misclassify 32% and 35% of reliable domains". The rating is binary, reliable or unreliable. An agreement of 85 to 97 percent is high. The moderate part of the picture is the 32 and 35 percent error on reliable domains for two of the six models. Correction: give both figures in the entry. For the read depth, replace "tool summary" with "confirmed by a second tool read of the arXiv HTML v3, with verbatim quotations of the three figures above" (my own read was also tool-mediated, so it is not a plain full-text read). The dossier's table lists the figures correctly, so only the entry sentence needs the fix.

Other adjacent items, confirmed: Yang and Menczer, arXiv 2304.00228 v3 (2025-02-14), WebSci 2025, DOI 10.1145/3717867.3717903, pages 127-137, issued 2025-05-19, nine models from OpenAI, Google and Meta, average rho 0.79 among models and 0.50 against experts, liberal bias by default. CrossRef shows no update notice. The dossier omits the pages. Ge et al.: arXiv 2505.17762, "Camera-ready for IJCAI 2025, AI and Social Good" in the comments field, abstract matches. Peterson et al.: poster at the NeurIPS 2026 workshop Agentic AI for Biological Discovery, "mean reciprocal rank gains of 0.222-0.232 in a prospectively selected evaluation gene set", models unnamed, "prompting it to assess each source without supplied reliability estimates reduces performance" for one model. Karakas and Simsek: poster at the NeurIPS 2026 workshop Interpreting Agent Behavior, "partially register explicit reliability cues, especially in the expanded 200-item evaluation", effect "much smaller than in humans and remains poorly calibrated".

### 8. Minor. The decisive reason drops two limits that the dossier body states.

The entry opens its language-model line with "asking a model to assess sources itself performed worse than a plain prompt". The Peterson abstract says this held for one unnamed model, on a gene-partner ranking task with two evidence sources in a biology workflow. It is not a test of grading reports on two scales. The dossier body says "one study with unnamed models and no ablation of the two-scale move". Carry the "one model" and "source selection in a biology task" limits into the one-line decisive reason.

### 9. Minor. "Widely requested by name" has no source.

The reasons for document only rather than no entry say the method is "widely requested by name". I found no demand data, and the dossier names none. The claim is plausible, because the Admiralty code is standard in open-source and threat-intelligence practice, but it is the decisive step between no entry and document only. State it as the maintainer's judgment, or cite the wave-5 look that raised the lead.

## Distinctness test

I read `think-evidence-vs-inference-sort`, `think-walton-argumentation-schemes` and `think-draft-blind-verification` whole, and the walls and steps of `think-consider-the-unknowns` and `think-analysis-of-competing-hypotheses`. I grepped `frameworks/registry.mjs`, `INDEX.md` and the catalog for Admiralty, NATO, STANAG, "source reliability", "credibility" and "track record". No registry row or catalog entry covers this method, and none of the proposed aliases ("Admiralty code", "Admiralty System", "NATO System", "6x6 source and information grading") collides with a registry name or alias. The only hits for source credibility are the lateral-source-check row, the Yang and Menczer citation, and two skill lines that use "track record" for forecasting calibration, which is unrelated.

- The engine's facts about `think-evidence-vs-inference-sort` hold. Its first "When NOT to Use" line reads "As a fact-checker. It labels what *kind* of claim something is, not whether it is true." Its step 3 records the basis or source of each claim, and its step 4 rates confidence only for inferences. A credibility rating from confirmed to improbable is a judgment about truth, so a fold would change that skill's scope. I agree with the engine and with the wave-5 note that flagged this. The dossier counts "two of six steps" against the method's six parts, and the skill itself has seven steps. The count is a judgment, and it is stated.
- `think-walton-argumentation-schemes`: its step 4 slots, "E is credible and unbiased, X is consistent with other experts and the evidence", map almost exactly to the two ratings, and step 5 answers them as separate questions. By step count that is about a third of the method's six parts, above the roughly 20 percent ceiling. The engine rests the distinctness call on mechanism, because the skill's gate admits "a single, usually short, defeasible argument" and not a batch of reports. That is the same argument the lateral-source-check verifier accepted for the 20 percent ceiling, and it holds here. But the method's own claim to distinctness (grade a batch, keep the two coordinates apart, carry both forward) is thin, and I put my confidence at medium to low, one step below the engine's "medium". The verdict does not depend on it, because the verdict is not Build.
- Fold: the verdict is not Fold, so there is no `foldInto` and no alias is proposed on a shipped entry. Checking the fold the wave-5 looks proposed, I agree it is the wrong disposition. The target's wall excludes the move, and a rating column limited to source reliability would drop half the method.
- `lateral-source-check` is a registry row now (cand, build, P). The wall the engine quotes appears in its dossier: "Keep the verdict about the source. Do not report a claim as true because its source passed." The engine's statement that a candidate cannot be a fold target is right, and the note to the maintainer that a two-field source profile could record both ratings inside it is reasonable.
- `think-red-team-light` has one line asking whether a source "has a motive and the means to mislead", which is a source-motive probe and not a track-record grade. The dossier does not name it. It does not change the call.

## Tier test

The engine's rules say a split or transferred read takes the lower grade, and the wave-5 brief says the session-sized form, not the tested package, is the graded form, and that a direct test outranks a test of the package.

- Tested form: decoding. People read codes that someone else assigned, and the outcomes are consistency, agreement and weight. Session-sized form: one reasoner assigns both ratings. Nothing tests that form for any outcome. Both forms land on C.
- Why not X: the brief defines X as "poor or contradictory: the evidence cuts against it", and the registry's own ACH row is X because outcome trials were null or negative. Here the contrary evidence (Samet 1975, the Baker diagonal, Miron et al. 1978, Mandel et al. 2023) concerns whether people keep the scales apart. It is not an outcome test. Kelly et al. (2025) show both scales used with large effects, which weakens the contrary reading further. The precedents the dossier cites exist as described: `linear-sequential-unmasking` is tier C and its reasoning says "a null test of the full protocol would move the grade to X", and `cognitive-bias-checklist` is tier C with its core assumption called contradicted. X remains the live alternative for a reader who takes "contradictory" literally, and I rate it second.
- Why not P: pedigree in defence and open-source use is not outcome evidence under the brief's first rule.
- The language-model line does not raise the human grade, which agrees with the brief's rule that agent evidence cannot lift the human grade.

I agree with C, at medium confidence. I looked for the conservative rule's hidden split (a C read on one form and an X read on the other) and found none.

## Verdict

I agree with document only. The evidence supports neither Build nor Fold:

- Build would need an outcome test or a distinct, evidenced move. There is no outcome test, and the one-session form lacks its inputs (a track record, and corroboration).
- Fold has no valid target (evidence-vs-inference-sort excludes the move; Walton is gated to one argument; draft-blind-verification never rates a source).
- No entry at all would be defensible, but three comparable cand and reject rows at C (retrieval-practice, ecocycle-planning, positive-deviance) are already in the registry, so document only is consistent with how the library records a distinct method that does not ship.

Edits to make before admission: findings 1, 3 (preregistration scope), 7 and 8, in both the dossier and the entry `reasoning`. Findings 2, 4, 5, 6 and 9 are wording or additions to the dossier.

## Not verified, or only partly

- The Irwin and Mandel (2019) body (OpenAlex: not open access; my tier agreement is conditional on it) and the Samet (1975) body: not read.
- Kelly et al. table cells, including p = .210 and d 0.64 to 0.72: not rendered, not confirmed.
- The Baker and Miron primary reports, the STANAG and AJP documents, and the Field Manual: not read.
- The NATO STO SAS-114 material: both URLs returned HTTP 404.
- The Peterson and Karakas posters beyond their abstracts, and any retraction record for a workshop poster.
- Ge et al. is confirmed at abstract level only, and its IJCAI 2025 venue comes from the arXiv comments field. I saw an IJCAI proceedings link (ijcai.org/proceedings/2025/1073.pdf) in search results but did not open it.
- No trademark search, and no Retraction Watch query. My retraction checks are CrossRef and OpenAlex metadata only.
- The engine reported that it broke its own Bash limit by running read-only commands before it switched to Read and Grep. I cannot check that from the files. It affects the run's process record and not the content of the dossier.
