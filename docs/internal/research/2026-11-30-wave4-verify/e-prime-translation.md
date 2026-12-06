# Verification report: E-Prime translation vetting (fold into evidence-vs-inference-sort, tier C)

Verifier: adversarial, read-only, 2026-11-30. Read in full: `dossier.md`, `proposed-entry.json`, `skills/think-evidence-vs-inference-sort/SKILL.md` and its `evidence/dossier.md`, `agents/think-research-framework.md`, and the preliminary row in `frameworks/registry.mjs`. Read the Instructions and "When NOT to Use" sections of `think-ladder-of-inference-check`, `think-parallel-perspectives-review`, `think-walton-argumentation-schemes`, `think-problem-restatement`, `think-argument-mapping`, `think-belief-update-routine` and `think-consider-the-unknowns`. Ran `node scripts/check-proposed-entry.mjs` on the entry: it passes. Source checks used the arXiv API and the arXiv HTML full text, CrossRef, OpenAlex, the Springer abstract page and the author's page for Kenyon. No git.

## Bottom line

The verdict (fold), the target (`evidence-vs-inference-sort`, registry status shipped) and the tier (C) all hold. Every load-bearing citation exists, the quoted sentence is verbatim, and every figure I could reach matches the source. No retraction or withdrawal was found for any cited source. There is no Major finding. The problems are smaller: one bibliographic error that also sits in the proposed entry, an absence claim ("no test of any kind") that is stated more firmly than the search supports, a few omissions that make the agent evidence look cleaner than it is, and a list of follow-up edits the dossier does not give the human who admits the entry.

Confidence: high on sources and figures, high on the fold home, medium on tier C (it is a cap, so it is the safe direction, but the "A half" is graded more generously than its evidence supports).

## Findings

### 1. Minor: "no test of any kind" is stated more firmly than the search supports

- The dossier says the conclusion rewrite "has no test of any kind in people or in agents", and the tier overturn (A to C) rests on it. Its own last section says only that none "was found". An absence claim is the load-bearing premise of the tier, so the wording matters even though the grade does not move.
- OpenAlex lists E-Prime papers in *ETC: A Review of General Semantics* that the dossier does not mention: Zimmerman (2001), "E-Prime as a Revision Strategy", 58(3): 340-347; Dawes (2010), "Clearer Thinking through Practicing E-Prime", 67(4): 447-451; Bourland (1989), "To Be or Not to Be: E-Prime as a Tool for Critical Thinking", 46(3): 202-211. I read the OpenAlex abstract text of all three (the publisher pages return 403). Zimmerman is a first-person classroom account: the author asked students to remove "to be" in revisions and to paraphrase half their sentences in E-Prime, and reports what the failures showed. Dawes and Bourland open as essays on Korzybski's "is of identity" and on E-Prime as a critical-thinking tool. None reports a controlled comparison. All three are practitioner testimony, which is tier A and does not change the cap.
- So the absence claim looks right, but it was not supported in the dossier by naming these. I rate it Minor because I found nothing that moves the grade, and I could read only the opening of each text.
- Correction: replace "has no test of any kind" with "no controlled test of it was found", in `dossier.md` and in the entry `reasoning` ("which no study in people or agents has tested"). Add the three titles to the testimony list.

### 2. Minor: Kellogg and Bourland (1990) has the wrong page range, in both files

- Dossier and `proposed-entry.json` give `ETC 47(4): 376-379`. CrossRef (DOI 10.66774/etc_4704_376) gives pages 376-392. I opened the scanned PDF at the source URL with the page reader: the first page prints "376" and "Winter 1990-91", the last printed page (the end of the notes) is "392", and the file has 17 pages. So the range is 376-392.
- Title, authors, year, volume and issue are right.
- The dossier says the PDF is unreadable. It reads as page images, so the guide can be checked first-hand. I read pages 1 to 5 and 17. Not found in those pages: the "godlike mode of speech" wording that the dossier attributes to Kellogg and Bourland through search text. I did not read pages 6 to 16, so that attribution stays unconfirmed.
- Correction: change 376-379 to 376-392 in the dossier (lineage list, sources table, numeric self-check line "Pages 376-379") and in the entry source title. Change "could not read" to "read in part".

### 3. Minor: Thompsen and Ahn (1992) resolves, and it is a null result, not support

- The dossier says the library record "did not resolve" and carries the figures from search text. The CrossRef record resolves (DOI 10.66774/etc_4902_146, *ETC* 49(2): 146-164, title "To Be or Not to Be: An Exploration of E-Prime, Copula Deletion and Flaming in Electronic Mail"). Its abstract confirms 214 users of an electronic mail system at a major university, no statistically significant relationship between copula deletion and flaming, and that the most cited motive for deletion was writing quickly.
- The abstract also draws the conclusion that omitting "to be" "does not by itself convey the advantages of E-Prime". The dossier lists this survey inside the "A record" for the whole-text ban. It is a null result for that form, not testimony for it. The dossier's description "tested omission of the verb for speed" is also loose: the survey asked about the users' own habitual copula deletion, not an instructed ban.
- Correction: cite the full record (including pages 146-164), move it from "not used for the grade" to read at abstract level, and describe it as a null survey result. It does not change the tier.

### 4. Minor: the pooled +3.7 hides a split by model, and the entry states the author's mechanism as fact

- First-hand check of arXiv 2604.02699 (HTML full text): Table 2 pooled accuracy is control 83.0 percent, E-Prime 86.7, No-Have 88.4, elaborated prompt 87.2, neutral ban 89.7. Table 3 (per model) shows E-Prime below control for GPT-4o (83.3 against 88.9) and GPT-4o-mini (79.3 against 84.0), and far above it for Claude Sonnet 4 (95.4 against 83.9).
- The dossier says "model-dependent" only for the original study. The replication's own pattern is also model-dependent, and the dossier does not say so. The paper itself writes that "the pooled advantage masks substantial heterogeneity".
- The paper's text says "E-Prime ranks last among treatments in 4 of 6 models". Its own Table 3 does not show that: E-Prime is the lowest of the four treatments only for GPT-4o and GPT-4o-mini. For Haiku, Flash Lite and Gemini Pro the elaborated prompt is lowest, and for Sonnet 4 E-Prime is second. I could not reconcile the sentence with the table, so I did not rely on it. The dossier does not quote it, which is the safe course; the "perfect inverse order of theoretical depth" in the abstract is also a pooled statement, and the paper itself says the inversion holds within only 3 of 6 models.
- The pooled comparison rests on unequal trial sets. After the first-pass and compliance filters the counts are E-Prime 1,469, control 2,740, neutral ban 2,460, and E-Prime keeps only 70 syllogism trials against 402 for control. Section 3.6 shows E-Prime at 86.7 percent in the all-trials, over-90-percent and 100-percent columns, but that is because first-pass exclusion already forces 100 percent compliance for E-Prime, so 3.6 does not test selection for E-Prime. Section 3.8 partly addresses it: E-Prime's retry rate was 45.6 percent, and retried accuracy was within 2 points of first-pass accuracy for most models, with no consistent direction. It does not compare against control on matched items. I therefore rate the +3.7 as probably real but not shown to be free of selection. For the neutral ban, the paper reports +6.0 on all trials and +6.7 at 100 percent compliance, and the ranking is the same at every threshold, so the ordering the entry relies on is as sound as the paper permits.
- `proposed-entry.json` `reasoning` says "the result is a generic regularizer effect". That is the author's proposed mechanism (the abstract says the results are "consistent with" it), not a tested finding. The dossier words it correctly ("The author proposes"); the entry does not.
- Correction: add one sentence on the per-model split (negative for both OpenAI models, strongly positive for Sonnet 4) and one on the unequal filtered trial sets. Reword the entry to "consistent with the author's regularizer account".

### 5. Minor: the qualitative pilot is quoted selectively

- Verified: 15 ethical-dilemma responses per condition, Claude Sonnet 4 only, hedges per 100 words 0.77 for control and 0.77 for E-Prime.
- Same table (Table 6): dialectical engagement rose from 40.0 percent (control) to 80.0 percent (E-Prime), frameworks invoked fell from 2.2 to 1.3, and structural markers fell from 23.8 to 10.5. These are 15 responses and one model, so they prove nothing, but a reader asking "does the ban change reasoning style" should see both the null hedging figure and the doubled dialectical figure.
- Correction: add the dialectical figure, flagged as n = 15 and exploratory.

### 6. Minor: the "A half" is graded more generously than its evidence

- The dossier counts two agent preprints inside the A record for the whole-text ban. They are controlled experiments with a positive but smallest effect, and the replication disconfirms the proposed mechanism. They are not anecdote. The correlational study (Oltean and David) and the survey (a null result, finding 3) are not anecdote either, but neither supports the ban.
- This does not move the governing tier: the conservative rule caps a split read at the lower half, and the rewrite half is C either way. It means "A for the whole-text ban" should be described as "positive but mixed or null across the ban's four quantitative studies", with A as the library's nearest bucket, not as a clean A record. It also makes the dossier's closing line, that "a reader who grades the method by the ban's record would keep A", weaker than stated.
- Correction: soften that sentence. Keep C.

### 7. Minor: the Oltean and David p-value flag can be firmed up, and the dossier's confidence in the quoted figures is right

- Abstract confirmed verbatim in meaning: 197 participants, cross-sectional, Pearson correlations, r = -.211 with p = .021 for general rational beliefs, r = -.251 with p = .003 for preference beliefs. The abstract's authors call it "first evidence in favor of E-Prime's assumption". Journal, volume 38, issue 2, pages 143-154, DOI 10.1007/s10942-019-00329-z confirmed in CrossRef and OpenAlex. Not retracted.
- My arithmetic matches the dossier's flag: at N = 197, r = -.211 gives an uncorrected p of about .003 and r = -.251 about .0004. Multiplying by 7 gives .021 and .003, so a seven-test Bonferroni correction fits both.
- Two details in the dossier have no support in the abstract I read. The dossier says the 197 participants were "recruited online"; the abstract says only that 197 participants completed the measures. The dossier also cites "a Malaysian writing instructor" who found E-Prime useful, with no author, year or title, from search text. The first is an unsourced detail and the second is an unattributable anecdote; neither carries weight in the grade, and both should be dropped or sourced.
- New evidence the dossier did not have: the paper's CrossRef reference list includes Benjamini and Hochberg (1995) on false discovery rate and a Holm-Bonferroni calculator (Gaetano 2013) with Haynes (2013) on Holm's method. So a multiple-comparison correction was applied. The exact method is still unconfirmed, because the full text is paywalled, but the "unresolved discrepancy" is probably resolved.
- Correction: state that the reference list points to a Holm or false-discovery correction and keep the "unconfirmed" label.

### 8. Minor: two source statuses in the dossier are out of date

- Kenyon (1992): the dossier says the venue "was not confirmed". The author's page (xenodochy.org/gs/e-prime.html) states it was first published in *ETC* 49(2), Summer 1992, pp. 185-188. I read the whole page. It matches the dossier's paraphrase: Kenyon says "exists as" and "qualifies as" are substitutes for "is", that auxiliary "is" in "is running" does not identify anything, that names depend on identification, and that "I found the movie more rewarding than the novel" falls short of the spirit of E-Prime. Kenyon also states the purpose directly: "E-prime says 'say who says so'". That is the conclusion rewrite, in the originators' own tradition, and it supports the dossier's two-forms framing. The dossier could cite it for that. Update the registry source title and the sources table.
- Walton and Banaji (2004): the dossier saw only the bibliographic record. The OpenAlex abstract (Social Cognition 22(2): 193-213, DOI 10.1521/soco.22.2.193.35463, not retracted) confirms three experiments in which noun labels made others' preferences, and the participants' own, look stronger, more stable and more resilient than verbs did. The dossier's description holds. It stays adjacent and transferred, with no weight in the grade.
- French (1992): CrossRef confirms *ETC* 49(2): 175-179, "The Top Ten Arguments Against E-Prime".

### 9. Minor: the originators argue for the all-or-nothing form, and the dossier does not say so

- I read pages 1 to 5 of Kellogg and Bourland (1990). On pages 379 and 380 they describe the move the fold carries: E-Prime turns "There is no solution to this problem" into "I don't see how to solve this problem (yet)", and "This is true" into "The available evidence supports hypothesis X". That supports the dossier's two-forms framing and gives the rewrite a named origin. They also write that one "cannot just rewrite" a text in E-Prime without changing its meaning, and they ask "Why eliminate ALL uses of the verb"; they answer that only an all-or-nothing approach "works successfully" (page 380). Page 377 says that "numerous articles, books, even dissertations" testify to E-Prime's effectiveness, which is testimony.
- So the originators do not teach the narrow rewrite as a separate method. The dossier's split into "the whole-text ban" and "the conclusion rewrite" is the engine's own construction. That is a reasonable reading and it supports C (the rewrite is not tested as taught), but the dossier should say the split is the engine's, not the tradition's.

### 10. Minor: admitting the entry leaves several places that still say A, and the dossier names only one

- The dossier says the skill's Evidence section "would need to say C". Those places also state the grade A: the `think-evidence-vs-inference-sort` `SKILL.md` Evidence paragraph ("is graded A"), the registry row being replaced (`tier: "A"`, "Graded A"), `docs/internal/backlog.md` line 450 ("E-Prime translation, A"), and the D7 bullet in `CHANGELOG.md` line 138 ("graded A"). `site/src/content/docs/about/why-not.md` line 58 states no grade, but it still carries the "Preliminary ... not yet vetted" label and needs updating once the row is admitted (it is probably generated from the registry; I did not check). The wave-4 synthesis table in `docs/internal/research/2026-10-19-wave4-external-research.md` lists the row as A; that is a dated record and can stay.
- The target skill's own tier stays P, so the tier-lib invariants (frontmatter against prose against registry) are not touched by the prompt's grade. I did not run the gate.
- The target skill's `evidence/dossier.md` source 4 is correct (83.0 percent control, +3.7, filler-word ban +6.7, the quoted prediction sentence). It should also state that the ban's replication is by the original single author. The dossier already lists this as a fact the record "gains".
- Correction: list these edits as a follow-up for the human who admits the entry, since the research engine may not write them.

## Source-by-source check

| # | Source | Result |
|---|---|---|
| 1 | Jehu-Appiah (2026b), arXiv 2604.02699, submitted 2026-04-03 | Exists, one author, v1 only, no withdrawal. Abstract read. Verbatim: "Every prediction from the cognitive restructuring hypothesis was disconfirmed." Confirmed in the abstract: 5 conditions, 6 models, 7 tasks, N = 15,600, 11,919 after filtering, control 83.0 percent, neutral ban +6.7, E-Prime +3.7, "All four treatments outperformed the control". HTML full text: No-Have +5.4, elaborated prompt +4.2, GEE z = 2.56, p = 0.010 for E-Prime, 130 item clusters; analysis plan at a version-control hash, "not external pre-registration"; retry loop for E-Prime only, listed as an asymmetry; item-level independence flagged as anti-conservative. Models: Claude Sonnet 4, GPT-4o, Gemini 2.5 Pro, Claude Haiku 4.5, GPT-4o-mini, Gemini 2.5 Flash Lite. All match the dossier. |
| 2 | Jehu-Appiah (2026a), arXiv 2603.27626, submitted 2026-03-29 | Exists, same single author. Abstract: three models, two bans (No-Have, E-Prime), seven tasks, N = 4,470, No-Have +19.1 points on ethical reasoning and +6.5 on classification, E-Prime "dramatic but model-dependent", cross-model correlations "reach r = -0.75", "primary limitation is the absence of an active control". The dossier says "large", the abstract says "dramatic"; the meaning holds. |
| 3 | Oltean and David (2020), J Rational-Emotive & Cognitive-Behavior Therapy 38(2): 143-154 | Confirmed. See finding 7. |
| 4 | Gelman and Heyman (1999), Psychological Science 10(6): 489-493 | Confirmed in CrossRef: 115 children aged 5 and 7, noun label against verbal predicate, trait judged significantly more stable over time and contexts. Not retracted. Adjacent, as the dossier says. |
| 5 | Kenyon (1992) | Confirmed and venue now known. See finding 8. |
| 6 | Thompsen and Ahn (1992), ETC 49(2): 146-164 | Confirmed; null result. See finding 3. |
| 7 | Kellogg and Bourland (1990), ETC 47(4) | Exists; page range wrong (finding 2). Pages 1 to 5 and 17 read from the PDF; the "godlike mode of speech" attribution is not in those pages and stays unconfirmed (finding 2). |
| 8 | French (1992), ETC 49(2): 175-179 | Confirmed. |
| 9 | Walton and Banaji (2004) | Confirmed; abstract now readable (finding 8). |
| 10 | Bourland (1965) and Korzybski (1933) | Not checked. The dossier says it did not read them; the late-1940s and 1965 dates stay secondary-source claims. |

Quotations and numbers: the one quotation in the dossier and entry is verbatim. Every number in the "Numeric claims self-check" list maps to a source named by author and year, except the 20 percent ceiling, which is the library's own bar (`agents/think-research-framework.md`). I found no number without a nameable source. I found one wrong figure: the Kellogg and Bourland pages (finding 2).

## The fold test: does the move belong in the target?

Yes. I read the target `SKILL.md` whole, and the registry row for `evidence-vs-inference-sort` (`status: 'shipped'`, line 567 of `frameworks/registry.mjs`).

- Step 3 of `think-evidence-vs-inference-sort` already says "For evidence, name the source or observation", and its optional sentence restates "X is Y" as "who observed what", framed as "a wording aid, not a debiasing technique". The dossier's table quotes this accurately. The rewrite is an optional sentence inside a step, so the dossier's overlap grade "Full" is fair, with one caveat: because the text says "Optional", the fold is carried but not required.
- The distinct-move test favors fold over build. The only part with no shipped home is the whole-text ban, and the replication shows no move of its own there. A near-equivalent case of "no distinct move" could argue for reject. The registry's fold status records the method and its home, which the library uses for named methods the catalog covers, so fold is the better fit.
- `think-ladder-of-inference-check` (the runner-up): steps 2 to 4 separate observable data, selected data, and added meaning for one conclusion, and its "When NOT to Use" says it is wrong for conclusions that follow from direct data. The dossier's reason for the loss holds: the ladder reconstructs one climb, while the rewrite works claim by claim. The two skills do overlap in spirit. The ladder's own "When to Use" names the sort as a usual predecessor ("often after an evidence/inference sort"); the sort's text does not name the ladder.
- `think-parallel-perspectives-review`: its optional step 1 third-person restatement is a distancing move on the reviewer, not a claim attribution. Dossier correct.
- `think-walton-argumentation-schemes`: its single-argument scope and keyed critical questions come after the source is known. Dossier correct.
- `think-argument-mapping`, `think-problem-restatement`, `think-belief-update-routine` and `think-consider-the-unknowns`: none carries an attribution rewrite. A search of every `SKILL.md` for "who observed", "who says", and similar phrases finds only the sort. I found no closer home.
- Conclusion: the move belongs in the target and nowhere else. The dossier's one weakness here is the one in finding 10, the list of places left to edit.

## The tier test

- `scripts/lib/tier-lib.mjs` `TIER_RANK` is `['S', 'M', 'P', 'V', 'A', 'C', 'X']`, so C ranks below A. The conservative rule in `agents/think-research-framework.md` says a split or transferred read takes the lower grade, "never the optimistic half". An A/C split therefore emits C. The dossier applies this correctly.
- The C half is the rewrite itself: it rests on argument (Kenyon's "say who says so"), and on adjacent children's noun-label evidence (Gelman and Heyman) and adult preference evidence (Walton and Banaji), none of which tests an attribution rewrite. `docs/contributing.md` defines C as conceptually plausible but under-tested. That fits.
- Finding 9 adds support: the originators themselves defend the whole-text form, so the narrow rewrite is not "E-Prime as taught", and evidence for E-Prime does not transfer to it.
- Why not X: X is "poor or contradictory". The replication contradicts the mechanism for the ban, but no study shows the rewrite misleads, and the ban still beat control pooled. I agree with the dossier that X is not warranted, with medium confidence. A stricter reader could argue that the ban's record is contradicted and the rewrite's rationale is the same mechanism, but the author's mechanism is about vocabulary restructuring, which the rewrite does not claim.
- The tetralemma proposed entry makes the same A-to-C move, so this entry is consistent with precedent.
- Medium confidence on C, as the dossier says. The failure mode I would watch is finding 1: if a controlled classroom or revision study exists, the rewrite could rate above C. I found none among the three unread titles' abstracts.

## What I could not reach

- Full text of Oltean and David (2020), Bourland (1965), Korzybski (1933), Zimmerman (2001), Dawes (2010) and Bourland (1989). The publisher pages for the *ETC* articles return 403. I read only pages 1 to 5 and 17 of Kellogg and Bourland (1990).
- Any controlled test of the rewrite. I searched OpenAlex for E-Prime studies and found none, but a negative search is not proof.

## Corrections to apply before admission

1. Reword "no test of any kind" to "no controlled test was found" and add the three *ETC* titles to the testimony list (finding 1).
2. Fix Kellogg and Bourland pages to 376-392 in the dossier and the entry (finding 2).
3. Update Thompsen and Ahn to the resolved record and describe it as a null result (finding 3).
4. Add the per-model split and the unequal filtered trial sets, and reword the entry's "generic regularizer effect" (finding 4).
5. Add the dialectical-engagement figure with its n = 15 caveat (finding 5).
6. Soften "A record" for the whole-text ban (finding 6).
7. Note the likely correction method behind Oltean and David's p-values, and drop or source "recruited online" and the unattributed instructor (finding 7).
8. Replace "venue not confirmed" for Kenyon with *ETC* 49(2): 185-188 (finding 8).
9. Say that the two-forms split is the engine's construction and that the originators defend the whole-text form (finding 9).
10. List the places that still say A: skill Evidence paragraph, registry row, backlog line 450, changelog bullet, and the why-not page label (finding 10).
