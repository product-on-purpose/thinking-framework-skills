---
title: Distanced self-reflection
slug: distanced-self-reflection
generated_status: true
---

<!-- STATUS:GENERATED (gen-site.mjs from frameworks/registry.mjs) - do not edit between these markers -->
<!-- /STATUS:GENERATED -->

## What it is

Distanced self-reflection asks a person who is reasoning about a problem that involves them to describe their own situation as an outside observer would. In practice the person uses their own name and third-person pronouns ("Why is Mira feeling this way?") instead of "I" and "me". The claimed mechanism is psychological distance from the self. An egocentric focus on the immediate experience narrows what the person considers. Stepping outside that focus is said to free the reasoning moves that people apply easily to a friend's problem but not to their own.

The research line calls this gap Solomon's paradox: people reason more wisely about other people's social conflicts than about their own. In this line, "wise reasoning" has five components. They are intellectual humility, recognition that situations change, consideration of other people's perspectives, a search for compromise, and attention to how the conflict could be resolved.

The method exists in two tested forms.

- **The one-shot form.** Before reasoning about one scenario, the person is told to take a distanced, third-person perspective on it. Grossmann and Kross (2014) tested this form. Kross and Grossmann (2012) tested a distanced-perspective cue in two experiments, and the verifier later read the paper in full (see below).
- **The diary-training form.** Every day for a week or a month, the person writes about that day's most significant social event in the third person. Grossmann et al. (2021) tested this form.

The fold into `parallel-perspectives-review` carries only the one-shot form. That skill's step 1 adds an optional observer pre-pass, in which a reviewer who is personally involved restates the situation in the third person before the lens passes.

## When it helps / when it misleads

**Where the evidence says it helps.** It helps when a person reasons about their own interpersonal conflict, such as a betrayal, a relationship conflict or a dispute with a colleague. It also helps when the problem is emotionally hot enough that the person's own vantage point dominates. Every scenario in the two reasoning papers read in full was a personal social conflict.

**Where it misleads or is untested.**

- **Impersonal problems.** Grossmann et al. (2021) name the gap themselves: the training focused on interpersonal social conflicts, and they list challenges of a noninterpersonal nature, such as financial decision making, as an open question. Kross and Grossmann (2012) is the one hint of wider reach. Its OpenAlex abstract describes a distanced perspective on personally meaningful issues set in society: career prospects during a recession, and an election loss. The verifier read that paper: Study 1 (N = 57) asked participants to imagine the events as a distant observer, Study 2 (N = 54) used a spatial-distance paradigm, and two blind raters coded the spoken reasoning. A third-person restatement of a business choice therefore has no tested benefit.
- **When the reasoner is not the self in the problem.** The tested manipulation changes how the person whose problem it is refers to themselves. An agent that reasons about a user's problem is already an outside observer. If the agent rewrites the user's situation in the third person, that does not reproduce the manipulation, because the user's own vantage point has not moved. The benefit, if any, comes when the user does the restating or reads it as a description of themselves.
- **An agent reviewing its own earlier output.** This is the closest agent analog of Solomon's paradox. Tsui (2025, arXiv 2507.02778) reports that models miss errors in their own output that they correct when the same errors come from outside. The remedies that paper tested are a "Wait" cue and fine-tuning, not a pronoun change. The library's answer to that failure is a fresh context that never saw the draft (the wave-4 fresh-context rule, and the `draft-blind-verification` candidate), not a third-person restatement.
- **Strategic third-person talk.** Grossmann et al. (2021) note that third-person self-reference used for self-presentation, rather than reflection, is less likely to bring the benefit.
- **As a guarantee of wisdom.** The measured effects are small. A restatement is a prompt to consider more angles, not evidence that the angles were considered.

## What the evidence says

### The governing grade: P (honest read split, M for the diary form and P for the folded one-shot form)

The one-shot form that the fold carries rests on Grossmann and Kross (2014). Three facts from that paper, read first-hand, cap it at P.

1. **Distancing was tested on 589 people, not 693.** The 693 figure is the total across three experiments. Study 1 (N = 104) had no distancing arm. It established the self-other asymmetry in wise reasoning: participants reasoning about a friend's infidelity scored higher than participants reasoning about their own, F(1, 102) = 33.87, partial eta squared = .25. Distancing was tested in Study 2 (N = 120 students) and Study 3 (N = 469 online adults, 267 aged 20 to 40 and 202 aged 60 to 80).
2. **The outcome was mostly self-rated, about a hypothetical scenario.** The scenarios were imagined infidelity or betrayal, not the participants' real problems. Three of the four wise-reasoning dimensions were the participants' own ratings on a 1-to-7 scale, such as how important they felt it was to search for a compromise. Only the "recognition of change" dimension was scored by judges, who counted the future outcomes each participant listed. The `objectives-first-alternative-generation` row moved from M to P on 2026-11-03 because it was unresolved whether its quality ratings were participants' self-ratings. Here the question is settled: the paper's Table 1 shows that most of the outcome is self-rated.
3. **"Eliminated" is a weaker claim than the title.** In Study 2, self-distancing raised wise reasoning about one's own problem relative to self-immersion, t(113) = 2.73, p = .007, partial eta squared = .06. Self-distanced participants did not differ from participants reasoning about a friend, which the authors read as the asymmetry eliminated. In Study 3, the same contrast was smaller, t(442) = 2.61, p = .009, partial eta squared = .015. The asymmetry was reduced only to marginal significance (p = .071), and the manipulation check for the self-distanced arm showed only a trend toward more third-person pronouns. The authors pooled the elimination contrast across Studies 2 and 3 and got d = 0.15, 95% CI [-0.98, 1.28]. That is a non-significant difference, but the interval is too wide to show that no difference remains.

Kross and Grossmann (2012, *Journal of Experimental Psychology: General* 141(1): 43-48) is the earlier one-shot test, and the engine did not read it. The verifier read it in full. Its OpenAlex abstract reports two experiments in which a cue to reason from a distanced perspective about personally meaningful issues improved wise reasoning (dialecticism and intellectual humility), cooperative attitudes and willingness to join a bipartisan group. The abstract does not give the sample sizes, does not say whether the cue was third-person language or observer imagery, and does not say who scored wise reasoning. The verifier's reading of the full text: Study 1 (N = 57, 27 immersed and 30 distanced) asked participants to imagine the events unfolding as if they were a distant observer. Study 2 (N = 54, 29 and 25) used a spatial-distance paradigm in which distanced participants reasoned as a citizen of Iceland living in Iceland. Two hypothesis- and condition-blind raters coded the spoken reasoning, with inter-rater r above .9. The subject matter was the recession and the 2008 election. The cue was not a third-person restatement. The 2014 paper says its rating items were built to capture dimensions established in that earlier work, which leaves open whether the 2012 outcomes were coded or self-rated. A dissertation copy that might answer this did not return readable text. If the 2012 paper used the third-person restatement and coded its outcomes, the self-rating ground for P falls away, and the grade should be revisited first on that paper.

The diary-training form rests on Grossmann et al. (2021), which is stronger in design. Both studies were randomized, with open data. The predictions were preregistered after data collection started but before the open-ended reflections were quantified, and the design has no no-diary control, so diary writing alone could account for part of the effect (the authors' own caveat). Two raters who were blind to hypothesis and condition coded the written reflections, with very good agreement (Kendall's W above .84 in Study 1 and above .79 in Study 2). The tested form is training across days, and the outcome was coded from a fresh reflection on a new real conflict after the training.

- **Study 1** (149 participants opted into a four-week diary; 120 remained at the post-diary session): wise reasoning rose in the distanced condition and not in the first-person control. The time by condition interaction was t(2638.02) = 2.70, p = .007, r = .084. The difference between groups after the intervention was not significant, t(118.15) = 1.00, p = .320, r = .052. The effect therefore rests on the within-condition change and the interaction, not on a post-test difference.
- **Study 2** (406 online workers at baseline, 382 at the post-test, one week of diary): after the intervention the distanced condition scored higher than the first-person control, t(718) = 2.17, p = .045, r = .080, and higher than a no-instruction control, t(727) = 2.42, p = .045, r = .080.
- **The authors' own limits.** The effects per theme fell in a small-to-moderate range of r from .118 to .267. The authors also write that "confidence in the findings' robustness awaits independent replication" (p. 391, read first-hand). The 2026-10-19 synthesis noted that run A had quoted a call for independent replication that is not in the abstract. The call is in the paper's General Discussion. Run A's exact wording was not compared with it.

On this record the diary form is M, narrow. The two studies are randomized, preregistered after data collection began, and blind-coded, but they come from one lab, with small effects, an interpersonal scope and no independent replication. That profile matches `consider-the-unknowns`, which the library holds at M as a single research line. The folded one-shot form does not share that support. Its one controlled test read in full used hypothetical scenarios and mostly self-rated outcomes. None of the three tested manipulations is a one-shot third-person restatement of the situation: the 2012 paper used a distant-observer cue, the 2014 paper used eyes-closed imagery with the person's own name and third-person pronouns, and the 2021 paper used a written third-person diary (verifier, from the full texts). The split rule therefore emits **P**.

**Why P and not C or A.** C is for a move that is plausible but untested, and this move has randomized tests of the one-shot form itself, in the originators' lab. A is for anecdote, and the record here is experimental. The weakness is the measure and the lack of independent replication, which is the profile of P.

**The search for independent tests.** Two searches on 2026-11-30, one of them extended, found no independent replication of the distancing effect on wise reasoning, in either form. One extended search returned a ResearchGate entry titled "Solomon's paradox A Paradox We Understand If It's Not There". A search on that exact title found no publication record, so its content, and whether it reports a null, are unknown. Xu, Zhang and Wang (2022, *Frontiers in Psychology* 13: 901012, read as a summary of the PMC article) independently replicated the self-other asymmetry with 399 online participants, at partial eta squared = .03, far smaller than the .25 of the 2014 Study 1. They did not test a distancing intervention.

**The adjacent emotional line.** Murdoch, Chapman, Crane and Gucciardi (2023) meta-analysed 25 experiments (N = 2,397, 68 effects) of self-distanced against self-immersed reflection on a stressor already experienced. They found g = 0.19, 95% CI [0.05, 0.33], and judged that the quality of evidence, including risk of bias, leaves the benefit uncertain. These figures come from the CrossRef and OpenAlex abstract records. The abstract does not name the outcome measures. The full text returned HTTP 403 at Wiley and at the Macquarie repository, so it is unverified whether any pooled outcome measured reasoning rather than emotion. The preliminary row called it "an emotional outcome rather than reasoning". That reading is plausible, because the review frames the tactic as self-regulatory, but it is not confirmed. The meta-analysis is adjacent evidence for distancing in general, carries no weight in this grade, and cannot lift the one-shot reasoning claim.

**Agent evidence: none on the move.** No study tests an agent, or a person working with an agent, running a third-person restatement on a personal problem. Two agent papers are adjacent, and both were read at abstract level only.

- Tsui (2025; v3 2026, listed as accepted to COLM 2026; arXiv 2507.02778) reports a self-correction blind spot in 14 open, non-reasoning models, with an average blind-spot rate of 64.5%. The models often failed to correct an error in their own output that they corrected when the same error came from an external source. Appending "Wait" reduced the blind spot by 89.3%. This is an agent-native self-other asymmetry, but the remedy tested is not a third-person restatement.
- Lee, Kwon, Railton and Wang (CLASH, listed as an ICLR 2026 paper; arXiv 2504.10823) report that models are more steerable when they reason from a third-party perspective, with safety as an exception. Steerability toward a stated value is not wise reasoning about one's own problem.

Neither paper carries weight in the tier.

## Why it is / is not a skill here

**Verdict: Fold into `parallel-perspectives-review`, reproduced. Tier: P, overturning the preliminary M.**

**The single durable move.** The move is one step: restate a situation that involves you in the third person, then reason about it. The target already carries that step. Step 1 of `skills/think-parallel-perspectives-review/SKILL.md` adds the optional observer pre-pass. Step 3 hands the third-person restatement to each lens subagent. The Evidence section records the fold under wave-4 decision D4. The shared mechanism is the whole of the move, far above the roughly 20 percent ceiling, so a standalone skill would be a near-twin of one optional step.

**What a build would need, and why it fails.** The only form with blind-coded evidence is the diary training, which is repeated daily writing by a person across a week or a month. That is a habit-training protocol for a human, not an artifact an agent produces in one session. The library's commitment to an artifact, not prose, cannot be met by the part of the method that has the better evidence.

**Other homes considered.**

- `think-veil-of-ignorance-reasoning` (medium): both remove the self's vantage point. The veil strips knowledge of which party you are and forces a choice under equal odds of being anyone. Distancing keeps you yourself and changes only the vantage point. The veil's home is a values trade-off, not a personal conflict. It is a worse fit.
- `think-interest-based-negotiation` (medium on outcomes, low on mechanism): three of the five wise-reasoning themes, namely other people's perspectives, compromise and resolution, resemble its interests and mutual-gain steps. It is preparation deskwork for an agreement with a counterparty, and for a single-issue distributive dispute it runs only a zone-of-agreement path. Most personal conflicts are not negotiations of that kind, so it is a worse fit.
- `think-after-action-review` (low): it reflects on a past event, like the diary, but its domain is project and team outcomes, judged against what was expected.
- `think-role-storming` (low): it inhabits a non-self identity to generate ideas, not to evaluate one's own situation.
- `draft-blind-verification` (a `cand` row, not shipped): it is the better answer to the agent analog, an agent judging its own output, but it cannot be a fold target.

`parallel-perspectives-review` stays the best home, because the pre-pass is optional, scoped in the skill to personal and interpersonal problems, and already built.

**What a fold should add to the target.** When this dossier was written, the target's Evidence line cited the 2014 paper and Murdoch et al., but not the 2021 diary study. The stale-statement fixes of 2026-12-12 (#275) corrected that line. It now cites the 2021 study and Kross and Grossmann (2012), and it calls both blind-coded. This paragraph first called the 2021 study the only blind-coded test, which contradicted this dossier's own reading of the 2012 paper. Corrected 2026-12-14. The target still does not say that the tested benefit comes from the person whose problem it is doing the restating, so an agent should offer the restatement to the user rather than treat its own third-person summary as the distancing step.

**A finding for the maintainer, not an edit.** The target's Evidence line grades the pre-pass "M, narrow". If the proposed tier P is admitted, that line will disagree with the fold row. The line also gives Murdoch et al. (2023) as one of the two tested scopes. That source tests reflection on past stressors, with outcomes this run could not verify, so it is not a reasoning study.

**Reopen the tier** if either of two things is shown. The first is a test of a third-person restatement itself, with a blind-coded outcome. Kross and Grossmann (2012) coded its outcomes blind but used a distant-observer cue and a spatial-distance paradigm, so this condition has not fired. The second is an independent study of the one-shot restatement on a real problem, with an outcome that is not self-rated.

### What changed from the 2026-10-19 row

- **Tier: M to P.** The row graded M on the strength of both papers together. The folded one-shot form is tested, in the papers read in full, only by Grossmann and Kross (2014), with hypothetical scenarios and mostly self-rated outcomes. The M-grade evidence belongs to the diary form, which the fold does not carry. Under the split rule the entry emits P and states "M, narrow" for the diary form in its reasoning.
- **"Three experiments, N = 693" is corrected.** Distancing was tested in two of the three experiments, on 589 people.
- **"Eliminated" is qualified.** In Study 3 the asymmetry was reduced only to marginal significance, and the pooled elimination contrast has a 95% CI of [-0.98, 1.28].
- **"A second experiment replicated the effect" is qualified.** The 2021 Study 2 replicated the training effect within the same lab. Study 1's post-intervention difference between groups was not significant, and the effect is the time by condition interaction.
- **The call for replication is confirmed.** The 2021 paper calls for independent replication on page 391.
- **"An emotional outcome rather than reasoning" is unverified.** The Murdoch abstract does not name its outcomes, and the full text was refused.

## Lineage and who to read

- Igor Grossmann and Ethan Kross, who named Solomon's paradox and tested the one-shot form (2014). Kross and Grossmann (2012) is the earlier paper on distance from the self and wise reasoning.
- Grossmann et al. (2021), for the diary-training form and its preregistered tests.
- Ethan Kross and Özlem Ayduk's self-distancing program, mainly on emotion regulation. Their 2017 review in *Advances in Experimental Social Psychology* is the standard summary, which this run did not read.
- Murdoch et al. (2023), for the pooled emotional-regulation evidence and its quality caveat.
- Grossmann et al. (2021) note that third-person self-reference is an ancient form, known as illeism, with Julius Caesar's writings as an example.

The method is not branded and carries no trademark.

### Named sources

| Source | What it measured | Grade | How it was read |
|---|---|---|---|
| Grossmann and Kross (2014), *Psychological Science* 25(8): 1571-1580 | One-shot distancing on hypothetical infidelity and betrayal scenarios; three experiments, N = 693, of which 589 were in distancing designs; mostly self-rated wise reasoning | P for the one-shot form | Full text, the author's article proof PDF, read first-hand; CrossRef record shows no correction or retraction |
| Grossmann, Dorfman, Oakes, Santos, Vohs and Scholer (2021), *Psychological Science* 32(3): 381-394 | Diary training in the third person over four weeks (Study 1) and one week (Study 2); N = 555; preregistered after data collection began; no no-diary control; blind rater-coded wise reasoning | M, narrow, one lab | Full text PDF read first-hand; CrossRef record shows no correction or retraction |
| Kross and Grossmann (2012), *Journal of Experimental Psychology: General* 141(1): 43-48 | Distanced-perspective cue on personally meaningful societal issues; two experiments | Read in full by the verifier; no weight; blind-coded, but not a third-person restatement | Waterloo lab PDF read in full by the verifier; N = 57 and 54 |
| Murdoch, Chapman, Crane and Gucciardi (2023; online 2022), *Stress and Health* 39(2): 255-271 | Meta-analysis of 25 experiments on distanced reflection about past stressors; g = 0.19 | Adjacent, quality judged uncertain by the authors; outcomes unverified | Abstract through CrossRef and OpenAlex records; full text refused (HTTP 403) |
| Xu, Zhang and Wang (2022), *Frontiers in Psychology* 13: 901012 | Self-other asymmetry only, N = 399; no distancing arm | Independent replication of the asymmetry, not of the intervention | PMC article, read through a fetch summary |
| Tsui (2025; v3 2026), arXiv 2507.02778 | Self-correction blind spot in 14 models | Adjacent agent evidence, no weight | Abstract only |
| Lee, Kwon, Railton and Wang (2025; revised 2026), arXiv 2504.10823 (CLASH) | Third-person framing and model steerability | Adjacent agent evidence, no weight | Abstract only |

Kross and Ayduk (2017), *Advances in Experimental Social Psychology* 55: 81-136, was seen only in the 2021 paper's reference list and carries no weight. Every page fetch was returned as a model-written summary of the page. The figures from the two full-text papers were read from the page images of the PDFs themselves.

### Numeric self-check

Every figure in this dossier maps to a named source:

- **Grossmann and Kross (2014), read first-hand:** 693, 104, 120, 469, 267 and 202; 589 (the sum 120 + 469); F(1, 102) = 33.87; .25, .06 and .015; t(113) = 2.73 and t(442) = 2.61; p = .007, .009 and .071; d = 0.15 with CI [-0.98, 1.28]; the 1-to-7 scale; ages 20 to 40 and 60 to 80.
- **Grossmann et al. (2021), read first-hand:** 555, 149, 120, 406 and 382; Kendall's W .84 and .79; t(2638.02) = 2.70, r = .084; t(118.15) = 1.00, p = .320, r = .052; t(718) = 2.17 and t(727) = 2.42, p = .045, r = .080; the r range .118 to .267; p. 391.
- **Murdoch et al. (2023), abstract:** 25, 2,397, 68, g = 0.19 and CI [0.05, 0.33].
- **Xu et al. (2022), PMC summary:** 399 and .03.
- **Tsui (2025), abstract:** 14 models, 64.5% and 89.3%.

No figure without a named source is used.
