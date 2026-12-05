---
title: Necessary Condition Analysis
slug: necessary-condition-analysis
generated_status: true
---

<!-- STATUS:GENERATED (gen-site.mjs from frameworks/registry.mjs) - do not edit between these markers -->
<!-- /STATUS:GENERATED -->

## What it is

Necessary Condition Analysis (NCA) is a data-analysis method for claims of the form "X is necessary but not sufficient for Y". Jan Dul introduced it in *Organizational Research Methods* in 2016 (online 2015). The abstract argues that correlation and multiple regression are poorly suited to such claims. A necessary condition must be present for the outcome to occur. Its presence does not guarantee the outcome, and no other factor can compensate for its absence.

The method looks for an empty zone in a scatter plot of cases. If high X is necessary for high Y, no case should sit in the upper-left corner, where Y is high and X is low. NCA then works through six parts:

1. **A theoretical necessity hypothesis.** The hypothesis names which corner should be empty. Dul, Hauff and Bouncken (2023) show four forms, such as "high X is necessary for high Y" and "low X is necessary for low Y".
2. **The scatter plot.** Every condition tested for necessity is plotted, including the ones that fail. The plot is also inspected for outliers.
3. **A ceiling line.** The line separates the zone with cases from the empty zone. The two default lines are a step function (CE-FDH), for discrete data or an irregular border, and a straight trend line through its corners (CR-FDH).
4. **An effect size, d.** It is the empty zone above the ceiling as a fraction of the scope, which is the zone where cases could fall.
5. **A permutation test.** It asks whether an empty zone that large could come from two unrelated variables.
6. **A bottleneck table.** For each level of Y, the table gives the level of each condition that is necessary. This is necessity "in degree": a specific level of X is needed for a specific level of Y.

The in-degree statement is what NCA adds to earlier necessity analysis. Vis and Dul (2018) contrast it with fuzzy-set QCA, which states necessity "in kind": a condition is necessary for the outcome or it is not.

## When it helps / when it misleads

**Honest use.** NCA suits a research project with a sample of cases that represents a population, valid and reliable scores on X and Y, and a theory that predicts which corner is empty. Dul, Hauff and Bouncken (2023) list eight guideline topics, and theoretical justification comes first. Their text says causality "cannot be observed from data only". Under those conditions NCA gives a precise, auditable statement of what level of a condition an outcome requires.

**Where it misleads.**

- **A session-sized case set.** NCA can technically run on one case, but the guidelines say the cases should be selected so that they represent a larger set of cases. A handful of loosely scored past launches or deals is not that sample. An empty corner among six cases is easy to produce by chance.
- **Outliers.** The guidelines say that outliers "have a large influence on the effect size if removed" (p. 701). Removing one case can change the empty zone, and an outlier in the otherwise empty space can represent a "best case" where the outcome exists without the condition (p. 701).
- **Skewed data.** Sorjonen, Wikström Alex and Melin (2017) report that a negatively skewed X and a positively skewed Y can produce large necessity effects between unrelated variables. This run saw that finding only as Sorjonen and Melin (2019) report it, not in the 2017 paper. The verifier later read the 2017 abstract on the Frontiers page and confirmed the skewness finding.
- **Reading significance as necessity.** Sorjonen and Melin (2019) found that the permutation test is significant for very weak necessity effects unless the sample is very small. When a sufficiency effect is present, the test can be significant with no necessity effect at all. The reply by Dul, van der Laan, Kuik and Karwowski (2019) agrees that a significant result shows only that the empty zone is not random, not that necessity holds.
- **Data mining without theory.** Scanning many variables for empty corners and calling them necessary inverts the method. In theory-testing work the guidelines put the hypothesis before the plot. For exploratory work they ask for an ex post theoretical justification, and they warn that data-mined necessity most likely looks meaningless or trivial (pp. 699 to 700).

## What the evidence says

**Honest grade: P/C, governed at C.** As a research method in use, NCA would sit at P on this library's precedent for `qualitative-comparative-analysis`, `process-tracing` and `causal-loop-diagrams`. It is peer-reviewed, has software, is widely applied, and has no outcome study. As a move a single reasoner can run in a session, it is C. No study tests whether reasoning about necessity with a ceiling zone improves anyone's judgment, and a session almost never has the data the method needs. Under the split rule the governing grade is the lower one. This follows the `robust-decision-making` row, which governs at C for the single-reasoner move and allows P at most for the computational method as practised.

**What the research supports.**

- The logic and the procedure are published and specified: Dul (2016) for the method, Dul, van der Laan and Kuik (2020) for the significance test, and Dul, Hauff and Bouncken (2023) for good-practice guidelines.
- The method is in wide use in management research. Dul, Hauff and Bouncken (2023) call it "an increasingly used or suggested method" across business and management fields and cite applications in nine named fields. The Crossref record for the 2020 test paper showed about 700 citing records on 2026-11-30. That count measures uptake, not validity.
- The test controls false positives in one narrow case. In Sorjonen and Melin's (2019) simulations, with no necessity and no sufficiency, significant results did not exceed the nominal 5 percent.

**What it does NOT support.**

- No controlled study, on people or on agents, measures whether NCA improves judgments or decisions. Searches found none, and none of the sources read cites one.
- The method's validity is contested inside the methods literature. Thiem (2021) argues that NCA's output does not match its stated target. He adds that even if it did, QCA would outperform NCA in all relevant respects. Dul, Vis and Goertz (2021) reply in the same issue that the comment misreads NCA's aim and applies it incorrectly. This run read both abstracts, not the full texts, and does not settle the dispute.
- The statistical test's behavior is contested too. Sorjonen and Melin (2019) report that significance can rise with sufficiency, which they call paradoxical for a necessity method. Dul et al. (2019) answer that "type I error" is being applied where an alternative hypothesis is true, and they describe the test as a minimal check of randomness and nothing more. This run read that reply only through the fetch tool's summary, so it is paraphrased here.

**Transferred evidence.** Nothing is transferred, because there is no outcome evidence to transfer. All of the literature concerns inferential validity in human research. None of it concerns AI agents. A search for NCA applied by or to language models found only work on Pearl-style probabilities of necessity and sufficiency, which is a different construct. That work sets no grade here.

**Sources and grades.**

| Source | What it measured or argued | Grade as evidence for the move |
|---|---|---|
| Dul (2016), *Organizational Research Methods* 19(1): 10-52 | Proposes NCA and argues that regression cannot test necessity claims | Method proposal, no outcome test (P pedigree) |
| Vis and Dul (2018), *Sociological Methods and Research* 47(4): 872-899 | fsQCA states necessity in kind; NCA adds necessity in degree, as a complement | Method comparison by the originator, no outcome test |
| Dul, van der Laan and Kuik (2020), *Organizational Research Methods* 23(2): 385-395 | An approximate permutation test of whether the empty zone is random | Statistical method, no outcome test |
| Sorjonen and Melin (2019), *Frontiers in Psychology* 10: 283 | Simulations, N from 18 to 495: high power, nominal type I error without sufficiency, rising significance with sufficiency | Independent methodological critique |
| Dul, van der Laan, Kuik and Karwowski (2019), *Frontiers in Psychology* 10: 1493 | Reply: the test is valid for randomness, and a significant result does not support necessity by itself | Originator reply |
| Thiem (2021), *Sociological Methods and Research* 50(2): 913-925, with the reply by Dul, Vis and Goertz (2021), 50(2): 926-936 | Thiem: NCA's output misses its target, and QCA would outperform it. Reply: the comment misapplies NCA | Contested exchange, abstracts only |
| Dul, Hauff and Bouncken (2023), *Review of Managerial Science* 17: 683-714 | Topic review and eight guideline topics: theory, data, scatter plot, ceiling, effect size, test, bottleneck, description | Practice guidelines by the originator, no outcome test |

## Why it is or is not a skill here

**Verdict: Fold into `qualitative-comparative-analysis`. The preliminary row is reproduced.**

**The move.** NCA's one durable move is to test a necessity claim against cases by looking for the corner that should be empty, and then to state the level of the condition that the outcome requires. The first half is necessity in kind. The second half, the ceiling and the bottleneck table, is necessity in degree.

**What the target already carries.** The shipped QCA lens names necessity in its own definition: it "uses Boolean minimization to find which combinations of conditions are necessary or sufficient for an outcome". Vis and Dul (2018) describe fsQCA's necessity analysis as the in-kind form of the same question. So NCA's theory-first necessity hypothesis and its in-kind conclusion are already inside QCA's mechanism, which is well above the 20 percent overlap ceiling for those parts. By this run's judgment, they are between a third and a half of NCA's working parts. That overlap is an unmeasured judgment and not the decisive reason. The decisive reason is that no session-sized move clears the distinctness and evidence bar. What QCA does not carry is the in-degree half: the ceiling line, the effect size, the permutation test and the bottleneck table.

**Why the in-degree half does not earn a skill.** The QCA lens does not build its truth table, because a session lacks the input and the method certifies noise at that scale. NCA fails the same way. It needs a representative sample with valid scores. Its effect size moves with single outliers and with skew. Its test can be significant without any necessity. At session scale, a ceiling and a bottleneck table would give false precision to a handful of loosely scored cases. That is the artifact the QCA lens exists to refuse. The fold is therefore the right posture as well as the right overlap: a by-name request for NCA gets the same warn-and-redirect treatment.

**Other homes, and why they lose.**

- `think-what-would-have-to-be-true` (medium-low). It lists conditions that would have to hold for an option to succeed, and it rates confidence in each. It never tests a condition against cross-case data, and its conditions are prospective, not observed.
- `think-process-tracing` (low). Its hoop test asks whether a piece of evidence must appear if a rival explanation is true. That is necessity of evidence within one case, not necessity of a cause across cases.
- `think-theory-of-constraints` (low). Dul's sources call a necessary condition a "bottleneck", but the TOC skill means the rate-limiting step in a flow. The object differs, and the TOC skill has no cross-case data at all.
- `think-reference-class-forecasting` (low). It builds a base rate from comparable cases. It does not ask whether a condition is required.

**Not a Build.** The move has a real portable core: before asserting that a condition is necessary, look for a case with the outcome and without the condition. That core is a single check, not a procedure that emits its own artifact, and its rigorous form needs data a session lacks. It does not clear the bar for a standalone skill.

**What a fold would add.** The maintainer decided on 2026-12-04 that the entry stays documentation only, with no change to the QCA skill's scope. A later PR names the NCA lens in the QCA skill's redirect. As a fold, the QCA lens would own "Necessary Condition Analysis" and "NCA" as by-name requests, with a caveat that an empty corner in a handful of loosely scored cases is not evidence of necessity. Its redirect brief could also offer the honest session-scale residue: name any known case that has the outcome without the condition, because one such case refutes necessity in kind.

**What changed from the 2026-10-19 row.**

- The row said neither source was checked first-hand. This run read the Crossref abstracts of Dul (2016) and Thiem (2021), and the first pages of Vis and Dul (2018) and Dul, Hauff and Bouncken (2023) directly.
- The row cited Thiem (2021) without the reply. Dul, Vis and Goertz (2021) answer it in the same issue, so the dispute is two-sided.
- The row graded C without naming the precedent conflict. This run states the split: P for the research method as practised, C for the session move, governed at C. That matches the `robust-decision-making` row. It differs from `qualitative-comparative-analysis`, which ships at P on pedigree. The maintainer may want to decide whether the two rows should read alike.
- The row named no evidence about the statistical test. This run adds the Sorjonen and Melin (2019) critique and the 2019 reply.

## Lineage and who to read

- Gary Goertz and Harvey Starr (eds.), *Necessary Conditions: Theory, Methodology, and Applications* (2003), is the earlier political-science treatment. Dul, Hauff and Bouncken (2023) and Vis and Dul (2018) both cite it. This run did not read it.
- Charles Ragin's fuzzy-set work (2000, 2008) gives the in-kind, set-theoretic analysis of necessity that QCA uses.
- Jan Dul (2016) is the core article. Dul's books, *Conducting Necessary Condition Analysis* (2020) and the online *Advances in Necessary Condition Analysis* (2021), are the practitioner references. This run read neither.
- Vis and Dul (2018) is the clearest statement of how NCA relates to fsQCA.
- Dul, Hauff and Bouncken (2023) is the current statement of good practice.
- For the critique, read Thiem (2021), then the reply by Dul, Vis and Goertz (2021). Then read Sorjonen and Melin (2019) and the reply by Dul et al. (2019).

"Necessary Condition Analysis" is a descriptive method name. The pages read show no trademark mark, and this run found no trademark claim. The method's owner is the research group at Erasmus University Rotterdam. This run did not check a trademark register.

## Sources and how each was read

| Source | How it was read |
|---|---|
| Dul (2016), DOI 10.1177/1094428115584005 | Crossref record and abstract, through the fetch tool. The SAGE page returned HTTP 403. |
| Vis and Dul (2018), DOI 10.1177/0049124115626179 | Pages 872-875 read directly as page images from the Erasmus repository PDF (repub.eur.nl/pub/111509) |
| Dul, van der Laan and Kuik (2020), DOI 10.1177/1094428118795272 | Crossref record and abstract, through the fetch tool. The citing-record count of about 700 comes from that record. |
| Sorjonen and Melin (2019), DOI 10.3389/fpsyg.2019.00283 | Full article on the Frontiers site, through the fetch tool, which returns a summary |
| Dul, van der Laan, Kuik and Karwowski (2019), DOI 10.3389/fpsyg.2019.01493 | Full article on the Frontiers site, through the fetch tool, which returns a summary |
| Thiem (2021), DOI 10.1177/0049124118782548 | Crossref record and abstract, and the RePEc IDEAS record, through the fetch tool |
| Dul, Vis and Goertz (2021), DOI 10.1177/0049124118799383 | Crossref record and abstract, and the Erasmus repository record, through the fetch tool |
| Dul, Hauff and Bouncken (2023), DOI 10.1007/s11846-023-00628-x | Pages 683-685 and 700-704 read directly as page images from the open-access PDF at epub.uni-bayreuth.de |
| Sorjonen, Wikström Alex and Melin (2017), DOI 10.3389/fpsyg.2017.02192 | Crossref record; the verifier read the abstract on the Frontiers page, which states a negative association with the skewness of the predictor and a positive association with the skewness of the outcome. The claim about unrelated variables still comes from Sorjonen and Melin (2019). |

Search-result text was used only to locate sources. A search snippet said that QCA's necessity analysis is a special case of NCA, attributing that to Dul's FAQ page. That page returned HTTP 404, so the claim is not used here.

## Numeric claims self-check

- Dul (2016): volume 19, issue 1, pages 10-52; online July 2015, print January 2016. From Crossref.
- Vis and Dul (2018): volume 47, issue 4, pages 872-899. From the PDF.
- Dul, van der Laan and Kuik (2020): volume 23, issue 2, pages 385-395; about 700 citing records on 2026-11-30. From Crossref.
- Sorjonen and Melin (2019): N from 18 to 495; 1,000 permutations per analysis; type I error not above 5 percent with no necessity and no sufficiency. From the article, through the fetch tool.
- Thiem (2021): volume 50, issue 2, pages 913-925. Reply: pages 926-936. From Crossref.
- Dul, Hauff and Bouncken (2023): volume 17, pages 683-714; eight guideline topics; effect sizes small below 0.1, medium from 0.1 to below 0.3, large from 0.3 to below 0.5, very large from 0.5; practical relevance usually at d of 0.1 or more; p of 0.05 or less; at least 10,000 resamples recommended. From the PDF, pages 703-704. The effect-size bands are the guideline's own citation of Dul (2016).
- Nine fields of application: this run's count of the fields named on page 684 of Dul, Hauff and Bouncken (2023), from entrepreneurship to tourism and hospitality management.
- "Between a third and a half" of NCA's working parts shared with QCA: this run's judgment across the six parts listed above, not a measurement.

No other figure appears in this dossier.

## What this run could not reach

- The full texts of Dul (2016), Thiem (2021) and the reply by Dul, Vis and Goertz (2021). The dispute is graded from abstracts.
- The full text of the Sorjonen, Wikström Alex and Melin (2017) skewness paper (the verifier read its abstract).
- The text of a publisher correction to Dul, Hauff and Bouncken (2023), doi 10.1007/s11846-023-00634-z, dated 2023-03-22. It is not a retraction. The PDF this run and the verifier read predates it, so whether it touches the figures used here is unconfirmed.
- Dul's FAQ page on NCA and QCA (HTTP 404), and Dul's 2020 and 2021 books.
- Any trademark register.
- Any study of whether NCA, or a ceiling-zone check, improves a person's or an agent's judgment. None was found, and the C grade rests on that absence.
