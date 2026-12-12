---
title: E-Prime translation
slug: e-prime-translation
generated_status: true
---

<!-- STATUS:GENERATED (gen-site.mjs from frameworks/registry.mjs) - do not edit between these markers -->
<!-- /STATUS:GENERATED -->

## What it is

E-Prime is English written without any form of the verb "to be": no "is", "are", "was", "be", "been" or contractions of them. D. David Bourland Jr., a student of Alfred Korzybski, devised it from Korzybski's general semantics. Secondary sources date its devising to the late 1940s and its publication to a 1965 essay, "A Linguistic Note: Writing in E-Prime", in the *General Semantics Bulletin*. This run saw that history only in search-result text and did not read the 1965 essay.

The general-semantics argument runs like this. A sentence such as "the launch is a failure" states an evaluation as if it were a property of the thing. Search-result text describes Kellogg and Bourland (1990) as naming this misuse of "to be" a godlike mode of speech, because it makes an opinion sound like a pronouncement on the nature of things. This run did not read their wording first-hand. Rewriting without "to be" forces the writer to name an observer and an act: "the launch missed two of its three targets", or "the review board called the launch a failure".

The registry row frames the move narrowly: restate each "X is Y" conclusion without the verb "to be", so that it says who observed what. That narrow form matters for the verdict below. The method as its originators teach it has two possible forms.

1. **The whole-text ban.** Write everything in E-Prime. This is a constraint on all output, not a step aimed at conclusions.
2. **The conclusion rewrite.** Take each evaluative "X is Y" claim and restate it as an attribution: who observed or judged what, from what basis.

The second form is the cognitive move. The first form is a style discipline that carries it along with many rewrites that do no epistemic work, such as "she is running" becoming "she runs".

## When it helps / when it misleads

It helps in two situations.

- **A conclusion is stated as a fact about the world, and its source is hidden.** "The vendor is unreliable" hides whether someone measured uptime, heard a complaint, or inferred it from one outage. The rewrite makes the writer say which.
- **A label is doing the work of an argument.** A noun label with "is" ("he is a blocker") reads as a stable trait. The adjacent developmental evidence below shows that noun labels lead people to judge a trait as more stable than a verb phrase describing the same behavior. Rewriting to the behavior ("he declined three review requests") removes that unearned stability.

It misleads or wastes effort in five cases.

- **The ban is applied to everything.** Most uses of "to be" are auxiliaries, locations or identities that carry no hidden judgment. Kenyon (1992) points out that progressive forms such as "is running" identify nothing, and that naming and asking who someone is depend on identification. A whole-text ban spends effort on rewrites that change nothing.
- **A synonym replaces "is" and keeps the judgment.** Kenyon (1992) argues that substitutes such as "exists as", "qualifies as", or "I found the movie more rewarding" satisfy the letter of E-Prime while keeping the same object-property judgment. The rewrite is only useful when it names an observer and a basis. Removing the verb is not the point.
- **The writer expects the rewrite to change the reasoning.** The agent evidence below tested that hypothesis directly and disconfirmed it. Any vocabulary constraint, including a ban on words such as "very" and "just", raised task accuracy as much or more. E-Prime's gain was the smallest.
- **Attribution is mistaken for verification.** "The report says X" is true whether or not X is. The rewrite exposes the source; it does not check it. The target skill already states this boundary: it sorts claim type and does not verify truth.
- **The text is creative, conversational or trivial.** The rewrite adds friction with no audit value, as the target skill's own "When NOT to Use" already says of the whole sort.

## What the evidence says

**Governing tier: C (conceptually plausible, under-tested).** This overturns the preliminary row's A. The honest read is split between A and C. E-Prime as practiced, the whole-text ban, has an A record: practitioner testimony, essays and classroom reports, plus one cross-sectional correlational study and one survey. The conclusion rewrite, which this dossier identifies as the move and which the fold carries, has no controlled test in people or in agents that this run or the verifier found. The verifier also found three further testimony pieces in *ETC*: Zimmerman (2001), 58(3): 340-347; Dawes (2010), 67(4): 447-451; and Bourland (1989), 46(3): 202-211. None reports a controlled comparison. Its rationale rests on general-semantics argument and on adjacent noun-label evidence, which is the library's definition of C. The library ranks C below A (`scripts/lib/tier-lib.mjs`, `TIER_RANK`), and a split read is capped at its weaker half, so the governing tier is C. Confidence in C is medium: the whole-text ban's quantitative record is positive but mixed or null across four studies, so a reader who grades the method by it might keep A, the library's nearest bucket for that record.

The agent line tested the whole-text ban, not the conclusion rewrite, and it disconfirmed the mechanism that E-Prime theory proposes. Adjacent evidence on noun labels supports part of the rationale but tests a different contrast.

**The agent line: a self-replication that disconfirms the mechanism.**

- Jehu-Appiah (2026a), "Umwelt Engineering: Designing the Cognitive Worlds of Linguistic Agents" (arXiv 2603.27626, submitted 29 March 2026), is the original study. This run read the abstract through the fetch tool. Three language models reasoned under two vocabulary bans, No-Have and E-Prime, across seven tasks (N = 4,470 trials). The No-Have ban raised ethical reasoning by 19.1 points and classification by 6.5 points. The abstract describes E-Prime's effects as large but model-dependent, with a cross-model correlation of r = -0.75. The author names the lack of an active control that matches the constraint prompt's elaborateness as the primary limitation.
- Jehu-Appiah (2026b), "Trivial Vocabulary Bans Improve LLM Reasoning More Than Deep Linguistic Constraints" (arXiv 2604.02699, submitted 3 April 2026), is the replication with active controls. This run read the abstract and the HTML full text through the fetch tool, and checked the quoted sentence below verbatim against the abstract. Six models (Claude Sonnet 4, Claude Haiku 4.5, GPT-4o, GPT-4o-mini, Gemini 2.5 Pro and Gemini 2.5 Flash Lite) ran seven reasoning tasks under five conditions, for 15,600 trials and 11,919 after compliance filtering. The control scored 83.0 percent. The four treatments were three vocabulary bans (E-Prime, No-Have, and a neutral ban on filler words such as "very" and "just") and one elaborated metacognitive prompt. On the compliant first-pass trials, the filler-word ban gained 6.7 points, No-Have 5.4, the metacognitive prompt 4.2, and E-Prime 3.7. The abstract states: "Every prediction from the cognitive restructuring hypothesis was disconfirmed." The author proposes that any constraint pushing a model off its default generation path acts as an output regularizer.
- **What the replication does not show.** E-Prime still beat the control. A GEE logistic regression clustered by item, as summarized by the fetch tool, gave z = 2.56 and p = 0.010 for E-Prime. So "weakest, with its mechanism disconfirmed" is accurate, and "no effect" would not be. The study measured accuracy on reasoning tasks under a whole-output ban. It did not test a targeted rewrite of conclusions, and it did not measure attribution language. In an exploratory pilot of 15 ethical-dilemma responses per condition from one model, E-Prime left hedging density unchanged, at 0.77 hedges per 100 words in both the control and E-Prime conditions. In the same pilot, dialectical engagement rose from 40.0 to 80.0 percent in the E-Prime condition (n = 15 per condition, one model, exploratory). The replication is also model-dependent: in its Table 3, E-Prime falls below control for GPT-4o (83.3 against 88.9) and GPT-4o-mini (79.3 against 84.0) and rises far above it for Claude Sonnet 4 (95.4 against 83.9). The pooled comparison also rests on unequal filtered trial sets (E-Prime 1,469 trials, control 2,740).
- **Independence and design limits.** The replication is by the same single author as the original. It is an arXiv preprint with no stated peer review. Its analysis plan was committed to version control before scoring, which the author says is not an external pre-registration. E-Prime alone had a compliance retry loop, which the author lists as an asymmetry. The primary tests treat trials as independent, which the author calls anti-conservative.

**The human line: correlational and survey evidence, no test of the rewrite.**

- Oltean and David (2020, *Journal of Rational-Emotive and Cognitive-Behavior Therapy* 38(2): 143-154) is titled as an empirical test of E-Prime theory. This run read the abstract through the fetch tool on two pages and confirmed the bibliographic record on CrossRef, which lists no retraction or update. In a cross-sectional sample of 197 participants, more frequent use of "to be" correlated negatively with general rational beliefs (r = -.211, p = .021) and with preference beliefs (r = -.251, p = .003). The abstract does not report results for the other outcomes it lists: irrational beliefs, functional and dysfunctional negative emotions, the functionality of inferences, and psychological distress. **Flag:** with 197 participants, r = -.211 would give an uncorrected p near .003, not .021, and r = -.251 would give p below .001. Both reported values fit a Bonferroni correction across seven tests, since .003 times 7 is about .021. That is the likely explanation, but the abstract does not state a correction, and this run could not reach the full text to confirm it. The design is correlational, so it cannot show that reducing "to be" causes anything. It does not test a rewrite.
- Thompsen and Ahn (1992, *ETC: A Review of General Semantics* 49(2)) surveyed 214 users of a university email system about copula deletion and flaming. The CrossRef record (*ETC* 49(2): 146-164, "To Be or Not to Be: An Exploration of E-Prime, Copula Deletion and Flaming in Electronic Mail") and its abstract, which the verifier read, report no statistically significant relationship between copula deletion and flaming, and conclude that omitting "to be" does not by itself convey the advantages of E-Prime. It is a null survey result, not testimony for the ban, and it carries no weight in the grade. The survey asked about the users' own habitual copula deletion, whose most cited motive was writing quickly, not an instructed rewrite.
- The remaining human material is testimony. Kellogg and Bourland (1990, *ETC* 47(4): 376-392), "Working with E-Prime: Some Practical Notes", is a practitioner guide. Its PDF is a scanned image that the fetch tool could not read. The verifier read pages 1 to 5 and 17 as page images. There the authors show the move the fold carries ("There is no solution to this problem" becomes "I don't see how to solve this problem (yet)") and argue that only the all-or-nothing form works. The "godlike mode of speech" wording was not found in the pages the verifier read.

**The adjacent line: noun labels signal stability.**

- Gelman and Heyman (1999, *Psychological Science* 10(6): 489-493), "Carrot-Eaters and Creature-Believers", taught 115 five- and seven-year-olds about a hypothetical person's trait. Children judged the trait significantly more stable over time and across contexts when it was given as a noun label than when it was given as a verb phrase. This run read the abstract in the CrossRef record. The study supports one piece of the E-Prime rationale: a label stated with "is" carries more implied permanence than a description of behavior. It tests noun labels against verb phrases in children, not removal of the verb "to be", and not a debiasing rewrite. It is transferred and adjacent, and it cannot raise the tier.
- Walton and Banaji (2004, *Social Cognition* 22(2): 193-213), "Being What You Say: The Effect of Essentialist Linguistic Labels on Preferences", is reported in search-result text to extend the noun-label effect to adults' own preferences. This run confirmed only its bibliographic record on CrossRef. Its findings carry no weight here.

**Why C, and not A or X.** The library's seven-tier model defines A as anecdotal, C as conceptually plausible but under-tested, and X as poor or contradictory, and it ranks them A above C above X. The A record belongs to the whole-text ban: testimony, a correlational study, a survey, and two agent preprints. None of it measures the conclusion rewrite, which is the move this entry grades and the part the fold carries. Grading the rewrite by the ban's record would transfer evidence from a different form of the method, which is the laundering the conservative rule exists to stop. The tier is C rather than X because no study shows that the attribution rewrite misleads or harms. The whole-text ban still beat the control, and the disconfirmed claim is E-Prime's mechanism, not the usefulness of a wording aid.

**Run C's proposal does not survive in full.** Run C proposed C with an agent line of M. This run reaches C by a different route. The agent evidence shows an effect consistent with the author's generic-regularizer account, and a filler-word ban beats it, so it is not M evidence for this move. It bounds the ban and supports nothing about the rewrite.

**Split and transfer.** The honest read is A/C: A for the whole-text ban, C for the conclusion rewrite. The agent line is a single-author preprint pair on the whole-text ban, which bounds the method and disconfirms its mechanism, and it does not test the rewrite. The adjacent line is transferred from children's category reasoning. Nothing raises the grade, and the split is capped at C.

## Why it is or is not a skill here

**Verdict: Fold into `think-evidence-vs-inference-sort`. The preliminary verdict and target are reproduced, and the fold has already landed. The tier moves from A to C.**

The test maps each working part to the shipped skill text that already carries it.

| Working part | Where the library already carries it | Overlap |
|---|---|---|
| Find the claims stated as "X is Y" | `think-evidence-vs-inference-sort` step 1 breaks the text into one-assertion claims; step 2 labels each evidence, inference or assumption | High |
| Restate each as who observed what, from what basis | `think-evidence-vs-inference-sort` step 3: "for a claim stated as 'X is Y,' restate it as who observed what", added under wave-4 decision D7 in PR #210 (the E-Prime rewrite prompt) | Full |
| Expose an evaluation presented as a property | `think-evidence-vs-inference-sort` step 2 labels it an inference, and step 4 gives it a confidence rating; the quality checklist requires that no confident inference is mislabeled as evidence | High |
| Step a conclusion back down to what was observed | `think-ladder-of-inference-check` steps 2 to 4 separate the observable data from the meaning and assumptions added | Medium |
| Write all text without "to be" | No shipped skill | None, and the agent evidence says it carries no move of its own: a filler-word ban did better |

The conclusion rewrite is carried in full by `think-evidence-vs-inference-sort`. The only unclaimed part is the whole-text ban. The agent evidence shows that the ban works, where it works at all, as a generic output regularizer that any shallow vocabulary constraint reproduces. A ban with no specific mechanism and no artifact is a style rule, not a durable cognitive move. Once both forms are mapped, no distinct move remains, so the method is not a Build. It is not a Recipe either, because one step of one shipped skill carries it.

**Why `think-evidence-vs-inference-sort` is the home.** The rewrite is a claim-level operation, and that skill is the library's claim-level ledger. Its step 3 already records the basis of each claim, and an attribution is a basis stated in the sentence itself. The skill also carries the boundary that the rewrite needs: it sorts claim type and does not verify truth. Its existing framing of the prompt as "a wording aid, not a debiasing technique" matches what the agent evidence supports.

**The runner-up homes, and why each loses.**

- **`think-ladder-of-inference-check`** is the closest alternative. Restating "X is Y" as who observed what is a step down the ladder from conclusion to data. The ladder works on one contested conclusion and reconstructs the whole climb, including the data left out and an alternative reading. The rewrite is a per-claim wording aid across a whole text, which is the sort's unit of work, not the ladder's.
- **`think-walton-argumentation-schemes`** asks critical questions of source-based arguments, such as an argument from expert opinion. That critiques an argument's scheme once the source is known. The E-Prime rewrite comes earlier: it makes the writer name the source at all.
- **`think-parallel-perspectives-review`** carries an optional third-person restatement for a reviewer who is personally involved. That is a distancing move on the reviewer's standpoint, not an attribution of a claim to its observer.

**What a fold would add to `think-evidence-vs-inference-sort`.** No new step: step 3 already carries the attribution rewrite, framed as a wording aid, and it rightly leaves out the whole-text ban. The skill's Evidence section graded that prompt A, and it would need to say C if this entry is admitted. (#275, the stale-statement fixes, changed it to C on 2026-12-12.) The record also gains two facts: the six-model replication is by the original study's author, and its four treatments are three vocabulary bans plus one metacognitive prompt.

**The tier correction.** The preliminary row graded the method A. This vetting grades it C, for the split described under "What the evidence says". The verdict and target do not change.

**Corrections to the preliminary row's reasoning.** These change wording, not the verdict.

- The row says E-Prime was "the weakest of four constraints". The four treatments were three vocabulary bans and one elaborated metacognitive prompt.
- The row calls the study "an active-control replication". It is a replication by the same single author as the original (arXiv 2603.27626), a preprint with no external pre-registration.
- The row says the only quantitative human study is correlational. Oltean and David (2020) is that correlational study. Thompsen and Ahn (1992) is a second quantitative study, a survey whose CrossRef abstract the verifier read and which reports a null result. Neither tests the rewrite, so the conclusion stands.
- The replication tested a whole-output ban on task accuracy. It did not test the conclusion rewrite, and E-Prime still beat the control (GEE p = 0.010).

## Lineage and who to read

- **Alfred Korzybski, *Science and Sanity* (1933).** The general-semantics source of the objection to the "is" of identity and the "is" of predication. This run did not read it.
- **D. David Bourland Jr., "A Linguistic Note: Writing in E-Prime" (1965, *General Semantics Bulletin*).** The coinage. Not read by this run.
- **Kellogg and Bourland (1990), "Working with E-Prime: Some Practical Notes", *ETC* 47(4): 376-392.** The practitioner guide. The engine could not read the PDF, and the verifier read pages 1 to 5 and 17.
- **The 1992 *ETC* symposium, volume 49, issue 2.** It carries James D. French's "The Top Ten Arguments against E-Prime" (pp. 175-179), seen only in search-result text, and Bourland's reply. Ralph E. Kenyon Jr.'s "E-prime: The Spirit and the Letter" (dated 1992) was read through the fetch tool on the author's site; its venue is *ETC* 49(2), Summer 1992, pp. 185-188, per the author's page that the verifier read.
- **Jehu-Appiah (2026a, 2026b).** The only agent tests: read the replication's limitations section before citing either figure.
- **Gelman and Heyman (1999).** The adjacent evidence that noun labels imply stability.

## Sources and how each was read

Every page this run read was read through the fetch tool, which returns a model summary of the page, not its raw text. "First-hand" in this table means the source's own page was read that way, not a search snippet. The one quoted sentence, from the abstract of Jehu-Appiah (2026b), was checked verbatim against that abstract.

| # | Source | What it measured or states | How this run read it | Grade of the line |
|---|---|---|---|---|
| 1 | Jehu-Appiah (2026b), arXiv 2604.02699 | Six models, seven tasks, 11,919 compliant trials; E-Prime +3.7 points over an 83.0 percent control, the smallest of four treatments; mechanism disconfirmed | Abstract and HTML full text first-hand, through the fetch tool | Agent bound on the whole-text ban; does not test the rewrite |
| 2 | Jehu-Appiah (2026a), arXiv 2603.27626 | Original study: three models, seven tasks, N = 4,470; E-Prime effects model-dependent (r = -0.75); no active control | Abstract through the fetch tool | Agent line, superseded by its own replication |
| 3 | Oltean and David (2020), *Journal of Rational-Emotive and Cognitive-Behavior Therapy* 38(2): 143-154, doi 10.1007/s10942-019-00329-z | Cross-sectional, N = 197; "to be" frequency correlated r = -.211 with rational beliefs and r = -.251 with preference beliefs | Abstract through the fetch tool on two pages; CrossRef record first-hand; Springer full text refused by an authentication redirect | A (correlational; no test of the rewrite) |
| 4 | Gelman and Heyman (1999), *Psychological Science* 10(6): 489-493, doi 10.1111/1467-9280.00194 | 115 children aged five and seven judged traits more stable when given as a noun label | Abstract in the CrossRef record; the APS page refused with HTTP 403 | Adjacent, transferred; cannot raise the tier |
| 5 | Kenyon (1992), "E-prime: The Spirit and the Letter" | Critique: synonyms keep identification; many uses of "to be" identify nothing | Page read through the fetch tool; venue *ETC* 49(2): 185-188 per the author's page | Critique (A) |
| 6 | Thompsen and Ahn (1992), *ETC* 49(2) | Survey of 214 email users; no significant link between copula deletion and flaming | CrossRef abstract read by the verifier; null result; pp. 146-164 | Not used for the grade |
| 7 | Kellogg and Bourland (1990), *ETC* 47(4): 376-392 | Practitioner guide to writing in E-Prime | Fetch tool could not read the scanned PDF; the verifier read pages 1 to 5 and 17 | Practitioner testimony (A) |
| 8 | French (1992), *ETC* 49(2): 175-179 | Ten objections to E-Prime | Search-result text only | Not used for the grade |
| 9 | Walton and Banaji (2004), *Social Cognition* 22(2): 193-213, doi 10.1521/soco.22.2.193.35463 | Noun labels and adults' preferences, per secondary citation | CrossRef bibliographic record only; no abstract | Not used for the grade |

## Numeric claims self-check

- 83.0 percent control; +6.7, +5.4, +4.2 and +3.7 points; six models; seven tasks; 15,600 and 11,919 trials: Jehu-Appiah (2026b). The control, +6.7, +3.7, six models, seven tasks and both trial counts are in the abstract. The +5.4 and +4.2 figures are from the HTML text. Both were read through the fetch tool.
- GEE z = 2.56, p = 0.010; 0.77 hedges per 100 words; 15 responses: Jehu-Appiah (2026b), HTML text through the fetch tool.
- Three models, seven tasks, N = 4,470, +19.1, +6.5, r = -0.75: Jehu-Appiah (2026a), abstract through the fetch tool.
- N = 197, r = -.211 with p = .021, r = -.251 with p = .003: Oltean and David (2020), abstract through the fetch tool on two pages. Flagged: r = -.211 at N = 197 implies an uncorrected p near .003; a Bonferroni correction across seven tests is the likely, unconfirmed explanation.
- 115 children, aged five and seven: Gelman and Heyman (1999), CrossRef abstract.
- 214 email users: Thompsen and Ahn (1992), CrossRef abstract read by the verifier, no weight in the grade.
- 1933, late 1940s, 1965, 1990, 1992: lineage dates from bibliographic records and search-result text, not research figures.
- Pages 376-392, 175-179, 143-154, 489-493, 193-213: bibliographic records as described in the sources table.
- 20 percent overlap ceiling: the library's own selection bar, not a research figure.

No other numeric claim appears in this dossier.

## What this run could not reach

- Bourland's 1965 essay and Korzybski's *Science and Sanity*, so the originators' own statement of the move is from secondary sources.
- The text of Kellogg and Bourland (1990), whose PDF is a scanned image.
- The full text of Oltean and David (2020), behind an authentication redirect, so the p-value discrepancy is unresolved.
- The full text of Thompsen and Ahn (1992), whose CrossRef abstract the verifier read.
- The full texts of French (1992) and Walton and Banaji (2004).
- Any test of the narrow attribution rewrite, in people or in agents. None was found. The replication's bootstrap confidence intervals, which the paper says are in tables not reproduced in the HTML body, were also not seen.
