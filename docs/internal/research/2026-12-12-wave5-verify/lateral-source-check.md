---
title: Verification of the lateral-source-check vetting
slug: lateral-source-check
verified: 2026-12-12
verifier: adversarial verifier (research-engine run, wave 5)
---

# Verification report: lateral source check

## Bottom line

I agree with the verdict, Build at tier P with status cand, in family assumption-and-belief-challenge. Confidence is medium on distinctness and medium on the tier. Document only (status cand, verdict reject) stays a live alternative, and the corrections below make it a closer call than the dossier presents.

I do not agree with how the dossier and the entry describe the evidence. Three corrections push the same way, toward a weaker direct-test record for the session-sized form. None of them moves the tier, because P is already the conservative grade. They do change what the entry text should say.

All ten bibliographic records the dossier cites match CrossRef and OpenAlex. I found no retraction, correction or expression of concern on any of them. Of the direct tests of a short form, one is new to the engine: a large preregistered null in Martini et al. 2025. The other two, Oswald 2026 and Panizza 2022, were known to the engine, and I deepened them with material the abstracts do not carry. I also resolved two of the engine's open items (Oswald delivery and preregistration) and confirmed one figure the engine excluded as unconfirmed.

## What I checked, and how deeply

Every DOI was checked through the CrossRef works API and the OpenAlex works API. Abstracts were compared word for word with the OpenAlex word index and, where CrossRef carried one, with that. Full text was read first-hand for these sources:

- Panizza et al. 2022: Europe PMC full text of PMC8981191.
- Martini et al. 2025: Europe PMC full text of PMC12488950.
- Brodsky et al. 2021: Europe PMC full text of PMC8012470.
- Fendt, Muth and Edelsbrunner 2025: the open PDF at epub.ub.uni-muenchen.de/129131.
- Breakstone et al. 2021: the open PDF at misinforeview.hks.harvard.edu.
- Caulfield 2019, "SIFT (The Four Moves)": the Hapgood page itself.
- The Stanford news release on the 2022 field study: read from ed.stanford.edu.

Oswald et al. 2026 was not read in the journal text. I tried the publisher page (HTTP 403), the PMC article page (HTTP 403), the NCBI efetch XML (the publisher disallows full-text XML), Europe PMC full-text XML (HTTP 500) and the MPG PuRe file twice (HTTP 500, "database in recovery mode"). Instead I read D4.2 of the SoMe4Dem project (files-www.mis.mpg.de, D4.2_SoMe4Dem.pdf), which reports the same study with the same N = 2,666 and the same hypotheses. It is a project deliverable, not the peer-reviewed text, so its numbers could differ from the journal version.

Retraction check: CrossRef carried no update-to or correction relation, and OpenAlex reported is_retracted false, for all ten dossier DOIs and for Martini 2025. I did not query the Retraction Watch database, so this is a metadata check only.

Bibliographic details confirmed: Oswald, Psychological Science 37(8): 527-539, online 2026-07-06 (the dossier lacked volume and pages); Panizza, Scientific Reports 12: 5678, 2022-04-05; Aslett, Nature 625(7995): 548-556, online 2023-12-20; McGrew, British Journal of Educational Psychology 89(3): 485-500; Wineburg et al., Journal of Educational Psychology 114(5): 893-909; Brodsky, Cognitive Research: Principles and Implications 6: 23; Fendt, Learning and Individual Differences 124: 102782; Wineburg and McGrew, Teachers College Record 121(11): 1-40; Kozyreva et al., Current Directions in Psychological Science 32(1): 81-88; Breakstone et al., Harvard Kennedy School Misinformation Review, 2021-02-23.

## Findings

### 1. Major. The Oswald primary source-discernment result is a near-null, and the dossier does not say so.

The dossier quotes the abstract, "but not all effects were statistically distinguishable from zero". That quotation is verbatim. The abstract does not say which effects. The D4.2 report does:

- H1s, lateral reading improves source trustworthiness discernment against control: b = .011, 90 percent CI [-.001, .023]. That is 1.1 percentage points, and the report calls it "marginal support".
- H1c, claim credibility discernment: b = .016, 90 percent CI [.003, .028]. That is 1.6 percentage points.
- H2s and H2c, two weeks later: b = .007 [-.006, .02] and b = .005 [-.008, .019].
- An exploratory analysis that controls for website familiarity gave b = .012 [.0002, .024], and the report says both strategies "are most suitable when people do not know a source". That supports the hard wall that skips well-known sources.

The move this skill adds is judging a source, so H1s is the move's own primary outcome, and its interval includes zero. The dossier and the entry should say that.

The same report settles two items the dossier left open:

- Delivery was a 5-minute video, "based on a video by the Stanford History Education group". It was not a text prompt and not a course.
- The study was preregistered on OSF. The dossier says preregistration is unconfirmed. I confirmed it from D4.2, not from the journal text.

The video reuses the originators' material, so the evidence is less independent of the originators than the authors' affiliation alone suggests. The outcome was participants rating websites for trustworthiness against a key, which matches the dossier's description.

Correction: state the H1s figure and the 5-minute video in the dossier and the entry reasoning, mark preregistration as confirmed from the project report only, and note that the journal text was not reached.

### 2. Major. A large preregistered null on a short video form was missed: Martini et al. 2025.

Martini, Floris, Ronzani, Ausili, Pennacchioni, Adorno and Panizza (2025), "The impact of interventions against science disinformation in high school students", Scientific Reports 15: 34278, doi 10.1038/s41598-025-16565-6. CrossRef and OpenAlex confirm it exists, with no retraction flag. It is the same research group as Panizza et al. 2022.

Read depth: full text (Europe PMC, PMC12488950). The design:

- Field experiment in Northern Italian high school classrooms, final N = 2,288 at the first lecture. The authors state that classes were randomly assigned to three treatment groups and a control group.
- Civic Online Reasoning (lateral reading and click restraint) was one arm. It was delivered as one pre-recorded video, 20 minutes 45 seconds for this arm, after a roughly 10-minute scripted introduction. This is a session-sized form.
- The outcome was students' accuracy rating of Instagram posts as scientifically valid or invalid, scored against posts that professional fact-checking organisations had judged. It measures claim accuracy, not trust in a source.
- Control classes took the test first and watched a video afterwards, so no between-group comparison exists at follow-up.
- Result: "none of the interventions significantly increased news discernment (all p corrected > 0.747)", and the follow-up effects were also non-significant (all p > .734). The abstract adds that Civic Online Reasoning "indirectly enhanced accuracy by promoting lateral reading and click restraint, albeit among a small subset", and that the inoculation arm raised generalised skepticism.

This is a direct test of a short form of the move's family, run in the field, preregistered and null. It belongs with Oswald and Panizza in the "negative and null results, first" block. It tests claim accuracy, so it bears on the move indirectly, the same way Panizza does. Two statements in the dossier need adjusting: that the taught form "reads as M at best", and that no direct test found anything but small positive effects. It does not change the P tier, which is already the cap.

I did not check who scored the outcome beyond the fact-checker key, and I did not read the preregistration.

### 3. Major. Panizza et al. 2022: the body is weaker than the abstract sentence the entry quotes.

The abstract quotation is verbatim ("the pop-up worked when the source of information was unknown"). I rate this Major only because of the entry text, not because the dossier hid anything: the dossier already says this at tool-summary depth, and my full-text read confirms it. The entry's `reasoning` string, which readers see on the registry surfaces, carries only the abstract phrase. From the full text:

- Experiment 1 found no pop-up effect on accuracy: beta = -0.009, 95 percent CI [-0.207, 0.188], p = .918. Only the monetary incentive was significant.
- Experiment 1 contrasts by source type: after family-wise correction, only one was significant, the incentive on unknown sources (beta = 0.558, p = .005). The pop-up had none.
- Experiment 2 used posts from generally unknown sources. The pop-up effect on accuracy scores was beta = 0.137, 95 percent CI [-0.018, 0.292], p = .034, and p = .052 with errors clustered by post. It had no effect on correct guessing (p = .334).
- The pop-up did raise use of the techniques. The authors link that to accuracy only through an exploratory mediation analysis.

So the "worked when the source was unknown" result is one small effect in Experiment 2 that loses conventional significance under clustering. Correction: carry the Experiment 1 null and the Experiment 2 borderline result into the entry, and upgrade the read depth to full text.

### 4. Minor. The Fendt meta-analysis has an open full text, and it is less strong than its abstract.

The abstract matches the dossier word for word, including g = 0.42 and the prediction interval [-0.33, 1.17]. The full text is open, so the dossier's "no subgroup figure" was a gap that could be closed. What it says:

- 64 studies from 60 articles, 246 effect estimates, 17,120 participants. Lateral reading is 14 of the 64 studies. The authors state a 10 percent alpha level for inference.
- Lateral reading beat multiple-document literacy by beta = 0.21 (SE 0.11, p = .067). Lateral reading against all other approaches combined was beta = 0.18 (p = .093). So "largest effects" in the abstract is significant only at the authors' relaxed alpha.
- Intervention length overall did not moderate the effect (beta = -.00, p = .977). In a robustness check, the approach-by-length interaction was positive for lateral reading (p = .002), about 0.10 per extra 100 minutes. Descriptively, one-time interventions (mean 63.8 minutes) and passive multimedia (mean 16.7 minutes) showed smaller effects than curricula (mean 993.9 minutes), but length was not a significant moderator, so this is weak evidence either way.
- Interventions that used the open Internet were more effective.

The open-Internet finding supports the hard wall that requires tools. I could not parse the subgroup table reliably from the PDF, so I give no subgroup g. A search snippet put lateral reading at g = 0.55, and I could not confirm that.

### 5. Minor. Breakstone et al. 2021 is confirmable, and the dossier excluded it as unconfirmed.

The dossier lists "3 of 87 at pretest and 67 of 87 at posttest" as unconfirmed because the PDF could not be read. The open PDF states it: "At pretest, only 3 of 87 students engaged in lateral reading ... At posttest, 67 of 87 did so." The design is a pre-post comparison with no control group, four one-hour modules, and Stanford authors including Wineburg, so excluding it from the grade was right.

One detail in the full text is worth adding to the dossier. Of the 67 students who read laterally at posttest, 31 either concluded the site was credible or rejected it for irrelevant reasons. Only 36 correctly questioned its credibility. Reading laterally is therefore not the same as reaching a sound verdict. That supports the hard wall that keeps the verdict about the source and does not equate leaving the site with being right.

### 6. Minor. Wineburg and McGrew 2019: the dossier understated what the abstract says.

The dossier says fact checkers "reached better-warranted conclusions in less time", and that this was "seen only in search-result text, not in the abstract". The abstract does contain it: "Compared to the other groups, fact checkers arrived at more warranted conclusions in a fraction of the time." The other quotation, "read laterally, leaving a site after a quick scan", is verbatim. Sample (10 historians, 10 fact checkers, 25 undergraduates) is correct. The Breakstone reference list also cites a 2017 working paper by Wineburg and McGrew (SSRN 3048994) with a near-identical title. The entry's 2019 attribution matches the peer-reviewed paper and is fine. Caulfield's own post says he has worked on the moves "since 2017", and his SIFT post is dated 2019-06-19 under a CC BY 4.0 licence, with no trademark mark on the page. I did not run a registration search.

### 7. Minor. Wineburg et al. 2022: randomization is still unsettled, and a lesson-length discrepancy is unreported.

I could not settle open question 1.

- The abstract quotation ("matched/control design", "cluster-randomized, repeated-measures analysis") is verbatim.
- The Stanford release says the study "is the first randomized experiment in an urban school district to investigate the effect of the new curriculum", and says Google.org funded it. It also says half the students got the usual curriculum and half got the Civic Online Reasoning curriculum, without saying how.
- The release says "six 50-minute lessons". The abstract says "six 1-hour lessons". The dossier uses the abstract figure and does not mention the discrepancy.
- "Twice as well as they had before" is a pre-post statement about the treated students. It is not a treatment-versus-control figure.
- The APA supplemental-materials URL did not return a usable file, and I did not reach the SSRN preprint or the journal full text.

### 8. Minor. Brodsky et al. 2021 is correctly described, with scoring detail the dossier lacks.

Full text confirms instructor-matched sections, N = 136 against 94, and no randomization. Four instructors each taught at least one curriculum section and one business-as-usual section. Outcomes were scored on a 0 to 4 rubric. Two authors independently scored a randomly selected 16.5 percent of responses, with weighted kappa 0.93. The scorers were authors of the study, and Caulfield is a co-author, so the outcome judges were not independent of the curriculum's originators. Add that to the independence note.

### 9. Minor. Agent-line evidence exists that bears on the walls, though none tests the move.

I agree that I found no study in which a language-model agent performs the lateral check and is compared with a matched baseline. The dossier's "Agent line: none" holds. Four adjacent items were missed or not read. All are abstract depth.

- "Evidence Laundering: Deep Research Agents Mistake Correlated Sources for Independent Evidence", EMNLP 2026 main, aclanthology.org/2026.emnlp-main.509. The abstract describes agents that rely on agreement among retrieved documents when judging a claim, and shows that several paraphrased copies of one false claim can pass as independent support. This is direct support for the hard wall that records each party's independence.
- Synthetic Web Benchmark, arXiv 2603.00801. Accuracy collapses when one high-plausibility misinformation article is placed high in the search ranking. It supports the data-void wall for agents.
- SMeL Test, arXiv 2508.02074. No tested model consistently filters untrustworthy content; the best API model hallucinates up to 70 percent of the time.
- TREC DRAGUN resource paper, arXiv 2602.24277 (Zhang, Smucker and Clarke). I confirmed the authors and that it is a benchmark for question generation and report generation. The 2024 Lateral Reading track overview exists in CrossRef (NIST SP 1329), but I did not confirm its author list.

Yang and Menczer is confirmed: arXiv 2304.00228, WebSci '25 proceedings pp. 127-137, doi 10.1145/3717867.3717903, nine models from three providers, average rho 0.79 among models and 0.50 against experts, liberal bias in default configurations. One small overreach: the dossier says larger models refused "to rate less popular sources". The abstract says only that larger models refuse "due to insufficient information".

None of these is a test of the move, and none should change a grade. They are worth one sentence in the agent line.

### 10. Minor. The overlap count with Walton is generous, though the distinctness call survives.

I read `think-walton-argumentation-schemes`, `think-draft-blind-verification` and `think-evidence-vs-inference-sort` whole, including each "When NOT to Use". I also grepped `frameworks/registry.mjs`, `INDEX.md`, `framework-catalog.md`, the skills and the backlog.

- No registry row, skill or catalog entry covers lateral reading, SIFT, Caulfield, Wineburg, Civic Online Reasoning, source-credibility checking or critical ignoring. The only mentions are the lead's own provenance: backlog.md line 490, the wave-4 report line 61 and the wave-5 brief line 36. The engine's grep claim is confirmed.
- Walton step 4 fills the expert-opinion slots (the expert is an expert in the relevant field, is credible and unbiased, and agrees with other experts). Step 5 answers the keyed questions as "answered (the argument or context discharges it)". So Walton does cover who the source is and whether it is credible, answered from the argument and its context. By step count that is two of the lateral check's seven steps (identify who is behind the source, and the verdict), about 29 percent, not the engine's one of seven, about 15 percent.
- The step count is not the measure. The mechanism that makes the lateral check distinct, consulting outside parties about the source and recording their independence, is absent from Walton, and Walton's gate restricts it to one short presumptive argument. By mechanism the overlap is under the roughly 20 percent ceiling. I accept "distinct", but the dossier should say the count is 15 to 30 percent by step count and under 20 percent by mechanism.
- The sentence "nobody asking 'can I trust this report?' would reach either fold target" is too strong for Walton. Walton's own worked pattern is "the analyst report says the market is contracting, so we should not enter". A person asking whether that report can be trusted could reach Walton and get a presumption verdict from context. The correct statement is that they can reach it, and that it answers from context and not from outside evidence. The dossier says exactly this elsewhere, so this is a wording fix.
- The entry is not a Fold, so there is no `foldInto`, and no alias is proposed on any shipped entry. The new entry's aliases ("lateral reading", "SIFT", "four moves", "fact-checker reading", "source vetting by lateral reading") do not collide with any name or alias in the registry.
- Closest neighbours the dossier did not name: `think-red-team-light` has one line asking whether a source "has a motive and the means to mislead" (line 43), and nothing that consults outside parties. `think-analysis-of-competing-hypotheses` and `think-process-tracing` do not address source reliability in their text. I found no better fold target.

### 11. Minor. The entry JSON needs updating to match findings 1 to 3.

- The sentence "preregistration is not stated in the abstract" is now stale, because preregistration is confirmed from D4.2.
- Add Martini et al. 2025 to `sources` as an experimental-study and to the null block in `reasoning`.
- Replace the Panizza clause with the Experiment 1 null and the Experiment 2 borderline result.
- Neither the dossier nor the entry contains an em-dash or en-dash. I counted zero of each in both files.

## Tier test

The conservative rule in `agents/think-research-framework.md` says a split or transferred read takes the lower grade. The wave-5 brief adds that the session-sized form takes the lower grade when it differs from the tested form, and that a direct test outranks a test of the package. Applying those:

- The session-sized form, one reasoner checking one source, has three direct tests, all preregistered and all weak. A 5-minute video gave a 1.1 point source-discernment gain with an interval that includes zero (Oswald 2026, N = 2,666). A pop-up gave a null in Experiment 1 and a borderline effect in Experiment 2 (Panizza 2022, N = 5,387). A 21-minute video lesson gave no significant improvement in classroom randomization (Martini 2025, N = 2,288, claim accuracy as the outcome).
- The taught form has positive but small, matched or originator-run studies and a meta-analysis whose lateral reading advantage is marginal and whose prediction interval crosses zero.
- All evidence is human. The agent line is empty.

P is the right governing grade. M is not supportable. X is not supportable either, because none of the direct tests found backfire and the taught-form results lean positive. C is arguable, since the direct tests of the session-sized form are weak. I would keep P, because P covers a defensible method with modest controlled support, and the dossier's reasoning for P is sound once findings 1 to 3 are added.

## Verdict

Build at P, status cand, is acceptable. I checked the written selection bar in `docs/contributing.md`. It requires four commitments and the overlap ceiling, and it excludes only grade X from shipping. The method meets each commitment: a descriptive name, an honest P grade with a dossier, a named artifact (the source profile), and a "When NOT to Use" section. The bar sets no floor between P and X, and many shipped skills sit at P. So three weak direct tests do not fail the bar. They decide how the evidence section must read.

My reasons for Build:

- The move is distinct above the ceiling by mechanism (finding 10). No shipped skill consults outside parties about a source.
- An agent with web tools can run it, and the hard walls in the dossier (tools required, exclude self-description, record independence, keep the verdict about the source, skip well-known sources) are well chosen. Findings 1, 4, 5 and 9 add evidence for four of those walls.
- The precedent the dossier cites is fair: Walton ships at P on instruction-only evidence. One difference favours caution here. Walton has no single-application test at all, while this method has three direct tests that came out weak or null. That is an honest reason to keep the entry at P and to lead the shipped evidence section with the nulls, as the dossier's last hard wall already says.
- The lookahead-search entry (cand, reject, C) is a different case. It was rejected on grade C, a conditional agent line and a share of mechanism above the ceiling. This method has a higher grade, and an overlap below the ceiling, so the same reasons do not apply.

If the maintainer weighs the weak session-form tests more heavily than the distinct move, the supported alternative is document only (status cand, verdict reject). I would not choose it on distinctness grounds. On evidence grounds it is close, and the edits in finding 11 should be made before admission either way.

## Not verified, or only partly

- Oswald et al. journal full text: not reached. D4.2 numbers are from the project report.
- Wineburg et al. 2022 assignment method, SSRN preprint and APA supplement: not reached.
- Martini et al. 2025: preregistration document not read.
- Fendt subgroup table: could not be parsed reliably.
- The N = 312 study (Sourcing against misinformation, Computers in Human Behavior 2023, doi 10.1016/j.chb.2023.107820) exists in OpenAlex. I could not retrieve its abstract. A search summary said its gains were mainly in identifying fake news. I did not verify that.
- The N = 344 (2026) study named in the engine's stated limits: not located.
- The TREC 2024 Lateral Reading overview author list: not confirmed.
- No trademark registration search for SIFT, and no Retraction Watch query.
