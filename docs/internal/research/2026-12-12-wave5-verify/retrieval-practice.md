# Adversarial verification: retrieval-practice (wave 5)

Verifier run 2026-12-12 against the checkout E:/tmp/tfs-wave5-brief. I read dossier.md and proposed-entry.json whole.

## Bottom line

I agree with the verdict: document only (status cand, verdict reject, tier C, family meta-thinking-and-reflection, foldInto empty). Confidence is medium to high. Every one of the 15 cited sources exists with correct authors, year, venue and pages. Every quotation I could check is verbatim. Two statements in the dossier are wrong or overstated and need correction before the entry is pasted: the "only within-session result favors rereading" claim, and the "no correction found" claim. Neither changes the verdict.

proposed-entry.json passes `node scripts/check-proposed-entry.mjs` (exit 0). A cand/reject row has two precedents in frameworks/registry.mjs (lookahead-search-with-backtracking at tier C, hidden-competing-commitments-map at tier A), so the status and verdict pair is accepted practice.

## Findings

### 1. Major - "The only within-session result favors rereading" and "the session form has no demonstrated benefit, even for retention" are overstated

The dossier, the JSON reasoning and decisive reason 2 all rest on Roediger and Karpicke (2006). That study gave no feedback. The dossier admits this. But the dossier's own source, van Eersel et al. (2016), reports a within-session result in the opposite direction, and the dossier omits it.

- The OpenAlex abstract of 10.3389/fpsyg.2016.01977 says, for Experiment 1: "Additionally, we observed an advantage of retrieval practice on the final test administered after 5 min." That condition used cued recall with feedback. The advantage was on a far-transfer test.
- The abstract then says Experiment 2 reduced the effect when a reread-plus-statements control was added, and that "focused exposure to key information appears to be a significant factor". So the 5-minute advantage is probably explained by feedback exposure. That is a reasonable reading, but the dossier must state the result and then the caveat. It states neither.
- A second counter-lead is Rowland (2014). The dossier says the overall effect size was not seen. Fraundorf, Caddick, Nokes-Malach and Rottman (2023, doi 10.1186/s41235-023-00508-8, fetched from PMC10409703) reports Rowland's finding that the testing benefit was g = 0.41 when the retention interval was under a day and g = 0.69 when it was over a day. That is a secondary report, and it does not isolate the no-feedback condition. It still shows that a positive effect exists at sub-day delays on average.
- The same Fraundorf source says restudy outperforms retrieval practice when the final test immediately follows practice. So the claim "restudy wins at short delay" holds for the no-feedback, immediate-test case only.

Correction: say that testing without feedback lost to restudy at 5 minutes (Roediger and Karpicke 2006), that testing with feedback led at 5 minutes on a far-transfer test in Experiment 1 of van Eersel et al. (2016) but the lead shrank against an exposure-matched control, and that no study tested a single recall-then-check cycle followed by action in the same sitting. Drop "no demonstrated benefit even for retention". The verdict still stands on decisive reasons 1 and 3.

### 2. Major - "No retraction or correction was found in OpenAlex or CrossRef" is false for Adesope et al. (2017)

CrossRef for 10.3102/0034654316689306 lists an `updated-by` relation: DOI 10.3102/0034654317700823, type correction, label Correction, source publisher, dated 2017-03-15. CrossRef titles that item "Corrigendum" (Review of Educational Research 87, NP1). OpenAlex indexes it as a separate work of type erratum. OpenAlex `is_retracted` is false for the article itself, which is why a retraction-only check missed it.

I could not read the corrigendum text. SAGE returned HTTP 403, and a web search found no notice text. The dossier uses Adesope only for a qualitative sentence and states no figure from it, so the damage is limited. The blanket claim in the dossier's Sources section and in the JSON reasoning is still wrong. Correction: record the corrigendum by DOI, state that its content was not read, and say that nothing quantitative is taken from Adesope.

### 3. Minor - Eglington and Kang (2018) can be confirmed at tool-summary depth, and that changes the framing of "the one direct test"

The engine marked this source "snippet only; unconfirmed; no weight". I retrieved two page summaries: a University of Melbourne research record (fetch tool, which refused to reproduce the abstract verbatim) and a web search summary of the Springer DOI page. Both agree that the paper ran three experiments building on Tran et al. (2015), that sentences presented one at a time gave no benefit, and that sentences presented together during practice let fill-in-the-blank and free recall improve later deductive inference more than rereading. CrossRef confirms authors, 30(1): 215-228, online 2016-09-15, no update relation. OpenAlex and Europe PMC hold no abstract.

So there are two direct tests of retrieval practice on deductive inference from the same line of work: one null (Tran) and one conditionally positive (Eglington and Kang). That is a stronger case for C, not X, which matches the engine's grade. The dossier should upgrade the read-depth label from snippet to tool summary and drop the claim that it "carries no weight". The tier does not change.

### 4. Minor - Missed leads, both of which support the verdict

- Avvisati and Borgonovi (2020), Educational Psychology Review 32(3): 791-814, doi 10.1007/s10648-020-09520-6. OpenAlex abstract: a randomized field experiment on PISA 2012 in 32 countries found that more mathematics test practice "had a small positive effect on mean mathematics performance on the second test, but no effect on general reasoning and problem-solving ability." The practice was problem-solving tests, not recall of studied text, so it is adjacent. It is the nearest large-sample null on general reasoning. No retraction in OpenAlex, no CrossRef update.
- Corral, Carpenter and St. Hilaire (2023), Psychonomic Bulletin and Review 30(5): 1954-1965, doi 10.3758/s13423-023-02268-4. Europe PMC abstract: problem-solving practice with feedback, example study and a mixed condition "performed equally well on the posttest" in four experiments, including three with an immediate posttest. This is an adjacent null on analogical transfer, and the immediate-posttest experiments are within-session.

I found no published failed replication specific to the direct claim "retrieval practice improves judgment on the reasoner's own problem". That absence is consistent with the dossier's reopen condition.

### 5. Minor - Design claims the sources do not state

- The JSON reasoning says "objective tests scored every outcome". The dossier says "In every supporting study, objective tests scored the outcome, not self-ratings" and "Outcomes were researcher-set tests" (Pan and Rickard). None of the abstracts I read states who scored the outcomes. For Roediger and Karpicke the abstract mentions that participants also gave confidence ratings, though the outcome measure was recall. This is a plausible inference, not a first-hand fact. Label it as inferred.
- "The program has many independent laboratories" is not stated in any abstract read. Yang et al. say "222 independent studies", which refers to independent samples, not independent research groups.
- "Near zero" (decisive reason 1 and JSON) is stronger than the Pan and Rickard abstract, which says the intercept predictions were "substantially reduced, often indicating no positive transfer". The dossier body quotes this correctly. The summary line should use the same words.

### 6. Minor - Pan and Rickard (2018): a favorable result is omitted

The abstract says transfer is "greatest across test formats, to application and inference questions, to problems involving medical diagnoses". The dossier lists only the weakest conditions. The omitted clause is the closest positive to a reasoning outcome in the whole meta-analysis. It still measures studied material, so C holds, but the dossier's own rule (negative and positive results equally prominent) calls for including it. Every other quoted clause from this abstract is verbatim, including the d = 0.40, CI [0.31, 0.50], 192 effect sizes, 122 experiments, 67 articles and N = 10,382.

### 7. Minor - Dunlosky et al. (2013): the high-utility basis is incomplete

The abstract says practice testing and distributed practice received high utility because they "have been shown to boost students' performance across many criterion tasks", and it lists criterion tasks as memory, problem solving and comprehension. The dossier reports the rating without this. It does not change the tier, since the monograph is a narrative review, but it is a pro-method clause the reader should see.

### 8. Minor - Distinctness wording is internally inconsistent

The engine says the method "is distinct, so this is not a Fold", and also that the overlap with think-draft-blind-verification is about half of its four steps, "above the roughly 20 percent ceiling". Under docs/contributing.md line 25 and the agent file, distinct means sharing no more than about a fifth of the working mechanism with any shipped skill. By that rule, a 50 percent overlap is not distinct.

I read think-draft-blind-verification whole. Its working mechanism is: list claims, write open questions, answer blind in a fresh context, compare, revise only on conflict. Recall without the source followed by comparison is indeed its core, so for an agent running the move the overlap is at least as high as the engine says. The conclusion the engine needs is different from the one it wrote: the mechanism overlap is high, the direction of trust is reversed (source outranks recall there, recall is being trained here), and a learner in the method's calling situation would not reach that skill, so it is not a clean fold. The verdict is reject on evidence and scope, not "distinct". The JSON sentence "The method is distinct, so it is not a fold" should be reworded.

I also read the SKILL.md files of think-interval-calibration-check, think-belief-update-routine and think-consider-the-unknowns. The low-overlap calls are right: none has a recall-from-memory step, and the walls match the engine's description. A grep of skills/**/SKILL.md for recall, from memory and closed-book found no recall-then-check step except in draft-blind-verification. A grep of frameworks/registry.mjs for retrieval, testing effect, active recall and practice testing found no entry, so nothing proposes an alias on a shipped entry. foldInto is empty, so there is no fold target to validate.

### 9. Minor - The `excl` precedent is mischaracterized

The dossier says `excl` "has been used for methods excluded on the merits of their evidence". Several excl rows were excluded for non-evidence reasons. note-and-vote (tier P) was excluded because the only role for an agent was stenographer for a human group's vote, not a thinking move the agent performs. concept-knowledge-theory (tier C) was excluded for failing the artifact commitment, "on operationalizability not overlap". These are the same grounds as decisive reasons 2 and 3 here (the recall sheet carries no decision, and an agent has no study-then-forget cycle).

This means excl/reject is a better-supported alternative to cand/reject than the dossier says. The brief (line 226) defines "document only" as "worth a library page, not a skill", and the engine's argument for a public page (two waves, strongest retention evidence among study techniques) fits that definition, so I still agree with cand/reject. A maintainer should know that excl is a legitimate second choice. The brief's own closed-groups table also lists "self-explanation and elaborative interrogation as study techniques" under Reject, which supports the engine's named runner-up, no entry.

### 10. Minor - RECITE affiliation claim not verifiable from the arXiv record

The dossier and JSON say the authors were at Google. The arXiv Atom record for 2210.01296v2 lists five authors (Sun, Wang, Tay, Yang, Zhou) with no affiliations. The ICLR 2023 acceptance and the model list (PaLM, UL2, OPT, Codex) match. I could not confirm the affiliations from this record, and I believe at least two authors were at a university. Soften to "several authors were at a model provider" or drop it. RECITE is correctly treated as an adjacent method and carries no weight.

### 11. Minor - Process breach is self-reported and cannot be checked

The engine says it ran one extra Bash pipeline over frameworks/registry.mjs. It was read-only and the registry is unchanged in the checkout from what I can see. I have no tool to audit the engine's command log. Noted only.

## Source-by-source status

All identifiers resolved in CrossRef. OpenAlex `is_retracted` was false for every item I checked. "Verbatim" means the quoted words appear in the abstract record I fetched.

| # | Source | Exists and bibliographic data correct | Quotations and figures | Status check |
|---|---|---|---|---|
| 1 | Pan and Rickard 2018, 144(7): 710-756 | Yes | Verbatim; figures match | No update; see finding 6 for an omission |
| 2 | Tran, Rohrer, Pashler 2015, 22(1): 135-140 | Yes (online 2014-05-17) | Verbatim via Europe PMC (PMID 24838305) | No update, not retracted |
| 3 | Roediger and Karpicke 2006, 17(3): 249-255 | Yes (CrossRef title omits the subtitle) | Both quoted clauses verbatim | No update |
| 4 | van Gog and Sweller 2015, 27(2): 247-264 | Yes | Paraphrase matches the abstract | No update |
| 5 | Mayrhofer et al. 2023, 14: 1258359 | Yes | "vanished" clause verbatim; abstract also says the study was preregistered | No update |
| 6 | van Eersel et al. 2016, 7: 1977 | Yes | Both quoted sentences verbatim; the 5-minute Experiment 1 result is omitted (finding 1) | No update; OpenAlex not retracted (the engine skipped this check) |
| 7 | Sigayret et al. 2026, 17: 1727423 | Yes | Matches | No update |
| 8 | Yang et al. 2021, 147(4): 399-435 | Yes | "medium extent (g = 0.499)", 48,478 and 222 verbatim | No update |
| 9 | Rowland 2014, 140(6): 1432-1463 | Yes | Abstract matches; effect sizes available only via a secondary source (finding 1) | No update |
| 10 | Adesope et al. 2017, 87(3): 659-701 | Yes | Quoted phrase is a substring of the abstract | Corrigendum exists (finding 2) |
| 11 | Dunlosky et al. 2013, 14(1): 4-58 | Yes | Ratings correct; see finding 7 | No update |
| 12 | Agarwal 2019, 111(2): 189-209 | Yes | Matches | No update |
| 13 | Rhodes and Tauber 2011, 137(1): 131-148 | Yes | g = 0.93, 4,554 participants, 112 effect sizes, g = 0.08 all correct | No update |
| 14 | Eglington and Kang 2018, 30(1): 215-228 | Yes | Confirmed at tool-summary depth (finding 3) | No update |
| 15 | Sun et al. 2023, arXiv 2210.01296 | Yes | Models and tasks correct | Affiliation claim unverified (finding 10) |

The "also excluded" figures (Rowland and Adesope effect sizes, I-squared, 0.50 and 0.70, 89 against 73 percent) are correctly left out.

## Tier test

I agree with tier C as the governing grade. The rule in agents/think-research-framework.md and the section "How to grade evidence" of the brief says a split or transferred read takes the lower grade, and the graded form is what one reasoner runs in one session. Applying it:

- Retention of studied material: S, from three meta-analyses (Yang 2021, Rowland 2014, Adesope 2017) and a narrative review. This is the tested package (repeated, usually with feedback, delayed test).
- The session form (one recall attempt, then act): no direct test found. The 5-minute evidence is split, per finding 1.
- Judgment on the reasoner's own problem: one null (Tran), one conditional positive (Eglington and Kang), a null on general reasoning (Avvisati and Borgonovi, adjacent), an equal-performance null (Corral et al., adjacent), and a meta-analytic transfer estimate that is positive before bias correction and weak after it. Every outcome tests studied material.
- All evidence is from people. No language-model study was found, and my one search agreed.

C is the right conservative grade. X is not warranted because no study shows harm and transfer appears under moderators. Letting S govern would transfer the retention result to an outcome it never measured, which the rule forbids. The dossier's argument on this point is sound.

## Verdict

Agree: document only (status cand, verdict reject). Recommended edits before admission:

1. Replace the "only within-session result favors rereading" sentence in decisive reason 2, the dossier and the JSON reasoning (finding 1).
2. Fix the "no correction found" statements and record the Adesope corrigendum by DOI (finding 2).
3. Upgrade Eglington and Kang from snippet to tool summary, and state that two direct tests of deductive inference exist (finding 3).
4. Optionally add Avvisati and Borgonovi (2020) and Corral et al. (2023) as adjacent nulls (finding 4).
5. Reword "distinct, so not a fold" (finding 8), and correct the `excl` characterization (finding 9).

Alternatives I considered and rejected: Build (fails on evidence for judgment and on overlap with draft-blind-verification), Fold into think-draft-blind-verification (purpose and direction of trust reversed, and a learner would not reach it), Fold into think-consider-the-unknowns (that fold concerns the explanation-depth check, a different move), out-of-scope in the engine's sense (that label means pm-skills). No entry and excl/reject remain defensible alternatives for a maintainer who reads scope strictly.

## What I could not check

- No source was read in full text. All reads were abstracts, Europe PMC records, or tool summaries.
- The Adesope corrigendum text (HTTP 403).
- The Rowland effect sizes at primary source. The 0.41 and 0.69 figures come from Fraundorf et al. (2023).
- Eglington and Kang's abstract verbatim (Springer sign-in redirect; the Melbourne page truncates).
- RECITE author affiliations, and Karpicke and Blunt (2011), which the engine also did not read.
- The engine's Bash command log.
