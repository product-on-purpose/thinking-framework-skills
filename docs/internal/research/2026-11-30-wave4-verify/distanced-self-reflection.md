# Verification report: distanced-self-reflection (fold into parallel-perspectives-review, tier P)

Verified 2026-11-30 by an adversarial read-only verifier. Scope: `dossier.md` and `proposed-entry.json` in this folder, tested against the sources, the target skill, and the research-engine tier rule.

## Bottom line

The verdict (Fold), the fold target (`parallel-perspectives-review`) and the tier (P) all reproduce. Confidence: high on the verdict and target, high on P.

Every figure I could check against a primary source matches. I found no invented citation, no non-verbatim quotation and no retraction. The weaknesses are two overlooked facts about the 2012 paper and the operationalization of the one-shot form (Major), plus five smaller points. None of them changes the verdict, the target or the tier. Two of them change the stated reasons for the tier.

## What I verified first-hand

Sources read in full: Grossmann and Kross (2014) from the Waterloo article-proof PDF, Grossmann et al. (2021) from the Carlson School PDF, and Kross and Grossmann (2012) from the Waterloo lab PDF. The engine did not read the 2012 paper.

Existence, bibliographic details and retraction status, through CrossRef, OpenAlex and Frontiers:

| Source | Existence and bibliographic details | Retraction or correction |
|---|---|---|
| Grossmann and Kross (2014), Psych Sci 25(8): 1571-1580 | Confirmed (two authors, right pages) | None in CrossRef; OpenAlex is_retracted false |
| Grossmann et al. (2021), Psych Sci 32(3): 381-394 | Confirmed (six authors; a preprint relation is listed) | None; OpenAlex false |
| Kross and Grossmann (2012), JEP: General 141(1): 43-48 | Confirmed | None; OpenAlex false |
| Murdoch et al. (2023), Stress and Health 39(2): 255-271 | Confirmed; online 2022-09-27, print April 2023 | None; OpenAlex false |
| Xu, Zhang and Wang (2022), Front Psychol 13: 901012 | Confirmed | None; OpenAlex false |
| Tsui, arXiv 2507.02778 | Confirmed; v1 3 Jul 2025, v3 2 Aug 2026, "Accepted to COLM 2026" | n/a |
| Lee, Kwon, Railton and Wang, arXiv 2504.10823 | Confirmed; v4 4 Jun 2026, "Published as a conference paper at ICLR 2026" | n/a |

Figures checked against the text of the paper:

- **2014:** N = 693; Study 1 N = 104; Study 2 N = 120; Study 3 N = 469 (267 and 202); 589 = 120 + 469; F(1, 102) = 33.87 and partial eta squared .25; Study 2 t(113) = 2.73, p = .007, .06; Study 3 t(442) = 2.61, p = .009, .015; Contrast 4 t(442) = 1.81, p = .071; pooled d = 0.15, 95% CI [-0.98, 1.28]. All match. Table 1 and the Method section confirm that three of the four dimensions are 1-to-7 self-ratings and that only the change item was scored by condition-blind judges. The Study 3 pronoun check showed "a trend" for the self-distanced arm. Both match.
- **2021:** N = 555; 149 opted in and 120 at the post-test in Study 1; 406 and 382 in Study 2; Kendall's W above .84 and above .79; Study 1 interaction t(2638.02) = 2.70, p = .007, r = .084; post-test group difference t(118.15) = 1.00, p = .320, r = .052; Study 2 t(718) = 2.17 and t(727) = 2.42, both p = .045, r = .080; r range .118 to .267. All match.
- **Quotation:** "confidence in the findings' robustness awaits independent replication" is verbatim and sits on page 391. The dossier's call-out of the 2021 limitation is correct.
- **Xu et al.:** 399 participants and F(1, 398) = 12.21, partial eta squared = .03, confirmed from the Frontiers full text. No distancing arm.
- **Murdoch et al.:** 25 experiments, N = 2,397, 68 effects, g = 0.19, SE 0.07, 95% CI [0.05, 0.33], and the uncertainty conclusion, confirmed from the OpenAlex abstract.
- **Tsui:** 14 open non-reasoning models, 64.5%, "Wait" reduces the blind spot by 89.3%. All three confirmed.
- **CLASH:** The "steerability from a third-party perspective" finding and the safety exception are confirmed.

## Findings

### 1. Major: Kross and Grossmann (2012) is readable, and it settles the first reopen condition against reopening

The dossier and the entry both say the 2012 method is unread, and they name "third-person restatement with coded outcomes" as the first reopen condition. A free lab PDF exists at `uwaterloo.ca/wisdom-and-culture-lab/sites/default/files/uploads/files/kross_grossmann_jepg_2012.pdf`. I read it in full. It shows:

- The outcome was **blind-coded**. Two hypothesis- and condition-blind raters coded the participants' spoken reasoning for dialectical thinking and intellectual humility, with inter-rater r above .9.
- The cue was **not a third-person restatement**. Study 1 (N = 57, 27 immersed and 30 distanced) asked participants to "imagine the events unfolding as if you were a distant observer". Study 2 (N = 54, 29 and 25) used a spatial-distance paradigm in which distanced participants reasoned as a citizen of Iceland living in Iceland.
- The subject matter was the recession and the 2008 election, not an interpersonal conflict. The paper is a Brief Report from one lab with small samples.

So half of the reopen condition is met (coded outcomes) and half is not (the cue). The condition, as written, does not fire. The dossier's statement that "the self-rating ground for P falls away" if the 2012 paper coded its outcomes is also partly overtaken: the 2012 outcomes were coded, but the cue is a different operationalization from the folded step.

Correction: replace "unread" with the facts above in the dossier, the "Named sources" table and the entry's source title. Restate the first reopen condition so that it asks for the third-person restatement itself, tested with a coded outcome. The tier stays P (see finding 2).

### 2. Major: no tested manipulation is the folded step, so the better reason for P is the operationalization gap and not only the self-rating

The fold carries "restate the situation in the third person before the lens passes". The dossier says the fold "carries the one-shot form" that Grossmann and Kross (2014) tested. The three manipulations in the papers read in full are different from that step:

- **2012:** imagery from a "distant observer" or an Iceland-citizen vantage point, with spoken output.
- **2014:** eyes closed, imagine the scenario, ask "why is he/she feeling this way?" and use one's own name and third-person pronouns as much as possible while reasoning. It was a self-talk and pronoun manipulation by the person whose problem it was.
- **2021:** the person writes about the day's event in the third person, daily for a week or a month.

None of these is an agent, or any other person, writing a one-shot third-person restatement of the situation. The dossier already says the benefit "comes when the user does the restating". It does not say that even a user-written, one-shot, written restatement is untested. Under the conservative rule in `agents/think-research-framework.md` ("the evidence is transferred... the tier MUST be the CONSERVATIVE grade") this is the stronger ground for P. Finding 1 means the self-rating ground applies to the 2014 paper only, not to the one-shot literature as a whole.

Correction: add the operationalization gap to the reasoning for the tier, and limit the self-rating point to 2014.

### 3. Minor: the dossier says both 2021 studies were preregistered, but Study 1 was registered after data collection began, and there was no no-diary control

The Method section of the 2021 paper says the predictions were preregistered "after starting data collection but before quantifying open-ended reflections and performing statistical analyses". The authors' fourth caveat says the design has no no-diary control, so diary writing alone could account for part of the effect. The dossier's description "Both studies were preregistered and randomized, with open data" omits both. Neither changes the grade of the diary form (M, narrow), but each makes it a little weaker than the text suggests.

### 4. Minor: the maintainer finding about the target is incomplete

The dossier flags that the target's SKILL.md Evidence line grades the pre-pass "M, narrow" and cites Murdoch et al. as a tested scope. It does not flag that `skills/think-parallel-perspectives-review/evidence/dossier.md` section 7, item 4, repeats "N = 693; self-distancing eliminated the self-other asymmetry" and says the figures come from the abstracts. That is the uncorrected claim the vetting itself corrects: distancing was tested on 589 people, and "eliminated" was marginal in Study 3. A fold edit has to touch both files.

### 5. Minor: the other-homes survey is sound but misses two checks

- `think-problem-restatement` is the nearest shipped skill by name ("restatement"). Its mechanism is different (altitude, stakeholder, goal versus implementation, inversion; it sharpens a problem for solving), so it does not change the verdict, but the dossier should name it and say why it is not the home.
- The `think-role-storming` skill and dossier both say "the value is the distancing, not the performance". The dossier rates its overlap low, on the ground that role-storming is for idea generation. That is defensible, but the shared lever (psychological distance) should be named.
- The shipped skills support the fold target. The "When NOT to Use" section of `think-veil-of-ignorance-reasoning` routes identity-known perspective-taking to `parallel-perspectives-review`, and `think-role-storming` routes a balanced multi-mode appraisal there. I read the "When NOT to Use" sections of after-action-review, interest-based-negotiation, ladder-of-inference-check, dialectical-bootstrapping and decision-journal as well. None of them is a better home for a one-shot third-person restatement.

### 6. Minor: the justification "the target already carries the whole of the move" is in tension with the dossier's own analysis

The dossier concludes that an agent restating the user's situation does not reproduce the tested manipulation. Step 1 of the target tells the reviewer to restate, and step 3 passes the restatement to lens subagents, which are already outside observers. So the target carries the words of the move but not the part that the evidence supports. The fold is still right, because no skill is a better home and a standalone skill would be worse. The accurate framing is "fold, and reword step 1 so that the restatement is offered to, or written by, the person whose problem it is". The dossier proposes the second half of this and should state the first half.

### 7. Minor: Murdoch et al. outcome measures remain unverified, and I could not close the gap

The abstract (CrossRef, OpenAlex, Europe PMC) names no outcome instruments, and the author keywords are "Resilience; Emotion Regulation; Perspective Taking; Construal Level Theory; Vantage Point". The abstract also says the benefit was greatest for stressors that "emphasised one's emotional state or lifetime". That supports the preliminary row's "emotional outcome" reading but does not confirm it. The Wiley page returned HTTP 403. Unpaywall lists a Macquarie repository copy, but I did not retrieve it: my one attempt used a browser-style user agent and was blocked by the harness, so I did not retry. The dossier's treatment (adjacent, no weight, outcomes unverified) is correct. The gap is real and still open.

## Not verifiable

- The ResearchGate title "Solomon's paradox A Paradox We Understand If It's Not There". I ran one extended search for independent replications and found none, which agrees with the dossier, but I did not locate that title either.
- Kross and Ayduk (2017) was not read. The dossier is honest about this.
- The 2014 supplemental material (Tables S1 to S5) was not available. No claim in the dossier depends on it.

## The fold test

The move belongs in `parallel-perspectives-review` or nowhere. It does not belong in a different shipped skill, and a standalone build would fail the 20 percent ceiling and the artifact commitment (the best-evidenced form is a human diary habit). Fold is the right outcome. Confidence: high.

## The tier test

Rule: "When the honest read is split, or the evidence is transferred... the tier you emit MUST be the CONSERVATIVE (lower) grade." The diary form is M, narrow, at best, and the folded one-shot step has no test of its own operationalization (finding 2). The human-only, same-lab, no-independent-replication profile adds to the cap. P is correct. The entry already follows the rule, and `check-proposed-entry.mjs` passes on the JSON (OK, single-entry schema valid). No tier higher than P is defensible. Confidence: high.
