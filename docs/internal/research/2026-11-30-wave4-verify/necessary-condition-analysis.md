# Adversarial verification: Necessary Condition Analysis (NCA)

Verified 2026-11-30 against `dossier.md` and `proposed-entry.json` in this folder.

## Bottom line

The verdict (Fold into `qualitative-comparative-analysis`) and the tier (C) both hold. I agree with them, with medium-high confidence. The proposed entry passes `scripts/check-proposed-entry.mjs`, and `foldInto` resolves to a `status: "shipped"` entry (registry line 2313 to 2317).

All nine cited sources exist, and every author, year, venue, volume and page range matches Crossref. No source is retracted. The numeric claims I could reach match the sources.

The weak point is the stated decisive reason. The "third to a half, above the 20 percent ceiling" overlap claim is unmeasured, and it is aimed at the wrong object. The fold survives on a different ground that the dossier also gives. Fix the framing, not the verdict. There are two Major findings and nine Minor findings.

## Findings

### 1. Major: the "decisive reason" (more than 20 percent overlap) is unmeasured and mis-scoped

The engine summary and the entry's `reasoning` call the shared in-kind necessity half "a third to a half of NCA's working parts, well above the 20 percent ceiling". The dossier's own self-check admits this is "this run's judgment, not a measurement".

The ceiling in `agents/think-research-framework.md` compares the method with the working mechanism of a shipped skill. The shipped QCA skill has almost no working mechanism. It is a warn-and-redirect brief that builds no truth table, runs no Boolean minimization and performs no necessity test. Its only mention of necessity is one definitional sentence (SKILL.md line 18). A method cannot share a fifth of a mechanism that the skill declines to run.

Two sources also weaken the claim that in-kind necessity is already inside QCA.
- Vis and Dul (2018), as I read the repository abstract, say NCA states necessity "in degree" as well as in kind. They present NCA as a complement to fsQCA. NCA therefore has its own in-kind route through the empty-corner check, which is a different computation from fsQCA's.
- Dul, Hauff and Bouncken (2023, p. 707) say NCA "is not a robustness for other methods". They say it "complements" QCA and rests on "a different causality and data analysis". The originators call the two methods distinct.

The fold still stands on the grounds the dossier gives next. The in-degree half fails at session scale, there is no session-sized artifact to build, and no better home exists. The honest residue is a single check: find a case with the outcome and without the condition.

Correction: restate the decisive reason as "no session-sized move clears the distinctness and evidence bar". Keep the overlap percentage as a labelled judgment, not as the decisive reason.

### 2. Major: the fold target's scope, description and redirects do not fit a by-name NCA request

I read `skills/think-qualitative-comparative-analysis/SKILL.md` whole. Its description and "When to Use" define the skill as "the truth-table-and-Boolean-minimization method". The skill's checklist forbids reproducing "the discredited truth table or minimized configurations". NCA is neither. Its artifact is a ceiling line, an effect size and a bottleneck table.

The skill's two redirects do not answer an NCA request either. `think-reference-class-forecasting` gives a base rate, and `think-process-tracing` handles one case. Neither tests whether a condition is necessary across cases. The proposed "name any case with the outcome but without the condition" residue is not in the skill today.

So "fold into QCA" implies real edits. The description, "When to Use", "What to do instead", the aliases, the template and the eval cases all need changing. The eval cases need care because of the answer-key rule in AGENTS.md: do not copy a "Should NOT trigger" bullet into the catalog.

Where the move belongs: QCA is still the best available home.
- `think-process-tracing` already routes cross-case "which combination of conditions" work to the QCA lens in its own "When NOT to Use".
- `think-what-would-have-to-be-true` ends with "listing them is not validating them", which confirms it never tests conditions against cases.
- `think-theory-of-constraints` uses "bottleneck" for a rate-limiting step in a flow. Dul, Hauff and Bouncken use "bottleneck" for a necessary level of X, so the object differs (Table 4 and the bottleneck table).
- `think-reference-class-forecasting` builds a base rate and does not ask whether a condition is required.

"Nowhere" (a docs-only entry, the current `site/src/content/docs/about/why-not.md` posture) is also defensible, and I would not call a docs-only outcome wrong. If the maintainer admits the fold, it should be an explicit scope change to the QCA skill, not a one-line alias.

### 3. Minor: the outlier quotation is truncated, and the paraphrase goes beyond it

Dul, Hauff and Bouncken (p. 701): "Outliers have a large influence on the effect size if removed". The dossier quotes "have a large influence on the effect size" and drops "if removed". It then says "One case added or removed can create or erase the empty zone". The source supports only the removal effect. It does not say an added case creates an empty zone.

The same passage (p. 701) also says an outlier in the otherwise empty space "can represent a 'best case'" where the outcome exists without the condition. That sentence directly supports the dossier's proposed residue, and the dossier should cite it.

### 4. Minor: "the guidelines require a sample that represents a population" overstates the source

Page 700 says NCA "can be done with very small data sets (even n=1 is possible)". It continues "Most important, the cases should be selected such that they represent a larger set of cases". The word is "should", in a good-practice list. The dossier correctly says NCA "can technically run on one case", but "require" appears in the dossier and again in the entry's `reasoning`. Use "recommend" or "say cases should".

### 5. Minor: "data mining without theory inverts the method" overstates the guidelines

The guidelines (page 699 to 700) allow exploratory use. In explorative research they ask for ex post theoretical justification, and they warn that data-mined necessity "most likely" looks "meaningless or trivial". The accurate claim is that the hypothesis is required before inference in theory-testing work, and that exploratory hits need ex post justification. The dossier says the hypothesis comes first, without that qualifier.

### 6. Minor: the weak-necessity significance finding is framed as a flaw, but the source frames it as power

Sorjonen and Melin (2019), abstract: significant results appear with a very weak true necessity effect, "i.e., exhibit high power". The abstract names only the rise with sufficiency as "paradoxical". The dossier's body lists weak-effect significance under "reading significance as necessity". That is a fair caution, but the dossier omits the guidelines' own safeguard. Dul, Hauff and Bouncken (pp. 703 to 704) treat an effect size at or above 0.1 as the usual practical-relevance threshold, in addition to p at or below 0.05.

The sufficiency finding is correctly sourced. On the page I read, Type I error rose with sufficiency when necessity was zero. The dossier's "no necessity, no sufficiency stays within the nominal 5 percent" is also correct.

On the 2019 reply (Dul, van der Laan, Kuik and Karwowski), I confirmed these phrases. The test is "a valid and powerful 'minimum statistical test'". It tests the randomness of the empty space "not more, not less". The reply says the "type I error" usage "does not correspond to the definition in statistics". "Minimal check of randomness" in the dossier is a paraphrase and not a quotation, as the dossier says. The word "agrees" is slightly generous, because the reply also rejects the critique's framing.

### 7. Minor: one stated gap can be closed

The dossier says the Sorjonen, Wikström Alex and Melin (2017) abstract was not available. The abstract is on the Frontiers page, and Crossref carries an `has-part` relation. Frontiers says the necessity effect has a "negative association with the skewness of the predictor and a positive association with the skewness of the outcome". That is consistent with the dossier's second-hand wording (negatively skewed X, positively skewed Y give large effects), and the 2019 article's introduction says the same. The finding is confirmed. The claim "between unrelated variables" is still sourced only to the 2019 introduction.

### 8. Minor: a correction notice exists for Dul, Hauff and Bouncken (2023)

Crossref lists a publisher correction, DOI 10.1007/s11846-023-00634-z, dated 2023-03-22, pages 1535 to 1537. It is not a retraction. The PDF the dossier used and I re-read has a modification date of 2023-03-06, which is before the correction. I could not open the correction text, because Springer returned a login redirect. I confirmed these figures in the pre-correction copy: the effect-size bands (page 703), p at or below 0.05 (page 704), at least 10,000 resamples (page 703), the nine fields (counting human resource management and organizational behavior as one), and the eight guideline topics. I could not confirm whether the correction touches any of them. The dossier should name the correction and say it was not read.

### 9. Minor: citation metadata, retraction scan and dates

- Crossref confirms authors, venue, volume, issue and pages for all nine DOIs. Subtitles in the registry titles match Crossref for Dul (2016) and Vis and Dul (2018).
- No retraction or expression of concern appears in Crossref's `updates` relation for any DOI, and OpenAlex `is_retracted` is false for all nine. The only update found is finding 8.
- The "about 700 citing records" figure for Dul, van der Laan and Kuik matches Crossref today (700). OpenAlex shows 838. Counts differ by index, and the dossier correctly says the count measures uptake and not validity.
- The registry title for Dul et al. (2019) omits the "Commentary: Predicting the Significance of Necessity" segment that Crossref appends. Sorjonen and Melin (2019) is an article number (283), not a page range.
- The dossier uses print years. Thiem (2021) and Dul, Vis and Goertz (2021) went online in July and October 2018. Dul, van der Laan and Kuik (2020) went online in August 2018. Only Dul (2016) notes its online year. This is harmless, but a reader searching for 2018 might not find them.

### 10. Minor: the C-tier precedent is itself unvetted, and the QCA inconsistency is real

The dossier says it follows the `robust-decision-making` row. That row (registry lines 2744 to 2760) is itself `preliminary: true` and "pending deep-research vetting". It cannot anchor a precedent until it is vetted. The better anchor is the rule text in `agents/think-research-framework.md`, which is unambiguous.

The dossier correctly flags that `qualitative-comparative-analysis` ships at P with a nearly identical evidence profile: a pedigree-only method with no outcome study and a live methods dispute. The QCA skill's own checklist says "Methodological pedigree ... is not cited as if it were outcome evidence". The rule as written would put QCA at C as well. That is a maintainer decision about a different row and does not affect NCA's tier.

### 11. Minor: first-hand reading limits are accurately stated but remain

I could not read the full texts of Dul (2016), Thiem (2021) or Dul, Vis and Goertz (2021). The dossier says the same, and I did the same abstract-level check through Crossref. All three abstracts match the dossier's paraphrases. Thiem's "QCA would always outperform NCA in all relevant respects" and the reply's "applies it incorrectly" are both accurate.

Vis and Dul (2018) was checked only through the repository abstract summary, not page images. The in-kind, in-degree and "complement" claims are confirmed at abstract level.

The EUR NCA landing page (eur.nl/en/erim/necessary-condition-analysis/) does not mention QCA, so I could not test the dossier's rejected "special case" claim in either direction. The dossier correctly does not use it.

## Tier test

The conservative rule in `agents/think-research-framework.md` says a split or transferred read takes the lower grade. The dossier's honest read is P/C and the entry emits C. That is the lower grade, so the entry complies. Nothing is transferred, because there is no outcome evidence to transfer.

I confirm C. No controlled study on people or agents tests whether NCA improves judgment. I found none in the sources, and the dossier's absence claim rests on search that I did not repeat exhaustively. The method's validity is contested on both sides in the same journal issue (Thiem 2021; Dul, Vis and Goertz 2021), and the significance test has an independent critique (Sorjonen and Melin 2019). Citation counts and software availability are pedigree and do not count as outcome evidence.

## What I could not confirm

- Full texts of Dul (2016), Thiem (2021), Dul, Vis and Goertz (2021), and the content of the 2023 correction notice.
- That no outcome study of NCA exists. This is an absence claim, and I did not run a fresh literature search for it.
- Trademark status. I did not check a register, and neither did the dossier.
- Whether the "third to a half" overlap figure is right. No measurement exists to check it against.
