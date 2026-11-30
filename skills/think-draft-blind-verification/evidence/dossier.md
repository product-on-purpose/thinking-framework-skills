# Evidence Dossier: Draft-Blind Verification

> The single source of truth for the `draft-blind-verification` skill. The `SKILL.md`, the
> sidecar (`skill.meta.yml`), and the eval cases all derive from this file. If a claim is not
> here, it does not belong in the skill. It is a condensed form of the vetted research record at
> `frameworks/draft-blind-verification/dossier.md` (vetted 2026-10-20, admitted 2026-11-03),
> which stays in place as the longer record.

| | |
|---|---|
| **Skill** | `thinking-framework-skills.draft-blind-verification` (installable name `think-draft-blind-verification`) |
| **Family** | assumption-and-belief-challenge |
| **Evidence tier** | **C** (conceptually plausible, under-tested), governing. The grade describes people. The agent line is **M, narrow**, rests on one direct ablation, and under the library's split rule cannot raise the governing grade. |
| **Confidence** | Medium that a verifier that never sees the draft beats one that does, for closed-book factual recall on the models tested. Low that this holds for current frontier models, for any task that is not factual recall, or for a person. |
| **Status** | active (authored 2026-11-30 from the research dossier; in the review fix the same day, SimToM's Table 2 and System 2 Attention's figures were re-read first-hand, and no other source was) |

## 1. The mechanism (what actually does the work)

The move checks a draft's factual claims by re-asking them, not by re-reading them. It has two working parts, and the evidence treats them differently.

1. **Claim-level questioning.** List the draft's checkable factual claims. Turn each into an open verification question that does not carry the draft's answer, such as "Did the company file for bankruptcy? If so, in what year?" rather than "Did it file in 2009?" or "In what year did the company file for bankruptcy?", which asserts the filing. A short, targeted question is often answered more accurately than the same fact embedded in long-form text. This part works even when the checker can see the draft.
2. **Blindness to the draft.** Answer the questions in a context that never saw the draft, so the answering pass cannot copy the draft's errors. The Chain-of-Verification authors describe the failure that blindness prevents: models "that attend to existing hallucinations in the context from their own generations tend to repeat the hallucinations".

Then the draft's owner compares each blind answer with the claim it came from. Where the two disagree, the draft is revised or the claim is marked unverified. The blindness is a structural constraint, not a mental act. An agent meets it by handing only the questions to a subagent or a new conversation. A person cannot meet it alone, because a person cannot un-see a draft. The human form needs a second reader who has not seen the draft, or a delay.

## 2. Lineage

The blind form of the move comes from research on language-model hallucination: Dhuliawala et al. (Meta AI and ETH Zurich) introduced Chain-of-Verification (Findings of ACL 2024). Manakul, Liusie and Gales (Cambridge) built SelfCheckGPT, the detection analog, as an independent group (EMNLP 2023). Weston and Sukhbaatar's System 2 Attention and Wilf, Lee, Liang and Morency's SimToM show the same separate-pass ingredient on input context rather than on a draft. The claim-level half has an older practitioner relative in editorial fact-checking, where a checker who did not write the piece verifies it claim by claim. That checker sees the draft, so it is the un-blinded form, and it carries no controlled evidence here. Chain-of-Verification, System 2 Attention, SimToM and SelfCheckGPT are paper names, not trademarks. The skill uses a generic descriptive name and brands none of them.

## 3. What the evidence shows, and what it does NOT show

**The agent line has one direct test of the move.** Only one study compares a verifier that sees the draft with one that does not. Dhuliawala et al. (2024) ran Chain-of-Verification on Llama 65B. On list questions built from Wikidata, precision was 0.17 for the few-shot baseline and 0.29 for the joint variant, whose verifier sees the draft. It was 0.32 for the factored variant and 0.36 for the two-step variant, whose answering steps do not see it. The two-step variant beat the factored one, so the data do not show that answering each question in isolation is best. On longform biographies, scored for factual precision, the baseline reached 55.9, joint 60.8, factored 63.7 and factor-and-revise 71.4. The 71.4 belongs to factor-and-revise, so it cannot be credited to blindness alone. In the paper's tables, the variants whose answering steps do not see the draft outperformed the joint variant on both tasks.

Two features of these numbers matter for the grade.

- The two tasks split on which ingredient matters more. On the Wikidata lists, the draft-visible joint variant captured most of the gain: it moved precision from 0.17 to 0.29, out of a total move to 0.36. On the biographies the joint variant moved the score from 55.9 to 60.8, out of a total move to 71.4, so the blind and revise steps delivered about two thirds of it. Claim-level questions and blindness both carry part of the effect.
- The research record found no independent replication of the joint-versus-blind comparison. One model, one task family and one paper carry the blindness increment.

**An independent group converges on detection.** SelfCheckGPT compares each sentence of a draft with answers sampled independently of that draft and flags the sentences those samples contradict. On GPT-3 passages about people from WikiBio, it detected hallucinated sentences without an external database. It tests detection, not revision, and it has no draft-visible comparison arm. So it supports the re-derive-and-compare half of the move, not the blindness increment.

**Transferred evidence shows that a separate pass beats an instruction to ignore.** Two studies test the same structural ingredient on input context rather than on a draft. In System 2 Attention, a separate pass rewrote the prompt to remove distracting material, and LLaMA-2-70B-chat's accuracy on factual questions rose from 62.8%, the baseline on the original distractor prompt, to 80.3%. An instruction to ignore the distraction reached 71.7% (Weston and Sukhbaatar 2023, arXiv preprint; Weston also co-authored Chain-of-Verification). In SimToM, a separate pass filtered a story down to what one character knows, and GPT-3.5-turbo on the ToMI benchmark's false-belief questions rose from 67.25 to 81.0. A single combined prompt reached 58.75. Those three scores are for the false-belief subset only; on all ToMI questions the baseline scored 68.6, the separate pass 72.8 and the single prompt 67.5 (Wilf et al. 2024, ACL, Table 2). Neither study verifies a draft. They are the direct evidence for the library's fresh-context rule (`docs/internal/AUTHORING.md`, "Set-aside material: hand it to a fresh context"), and they transfer to this method only as support for its blindness ingredient. The skill cites that rule for its blind step and does not restate the rule.

**Three other groups bound the move.**

- Huang et al. (2024) found that intrinsic self-correction, without external feedback, can lower reasoning accuracy. GPT-3.5 on CommonSenseQA fell from 75.8 to 41.8 after self-correction.
- Stechly, Valmeekam and Kambhampati (2025) tested GPT-4 on Game of 24, graph coloring and STRIPS planning. Self-critique sharply lowered performance, while a sound external verifier raised it.
- Kamoi et al. (2024) surveyed the field. They found no work that shows successful self-correction with feedback from prompted models, "except for studies in tasks that are exceptionally suited for self-correction". Self-correction worked well when reliable external feedback was available.

Read together, these results place the move in a narrow class: decomposable, closed-book factual claims, where a short question is easier than the long-form generation. They do not license it as a check on reasoning, and they say that the blind answers are not an external verifier. Where an external source or tool exists, it outranks the blind answers.

**The human line is C.** No study found by the research record tests a person who checks claims while blind to their own draft. The nearest human evidence is weak or null, and none of it is negative.

- *Independent double checking in medication safety.* Koyama et al. (2020) reviewed 13 hospital studies, three of them high quality, and found insufficient evidence that double checking beats single checking. Westbrook et al. (2021) observed 298 nurses giving 5,140 doses. Checks were rarely independent and primed checks were common, and mandated double checking was not significantly associated with fewer errors. This is a second person checking, not self-blinding, so the null does not test the move. It does show that independence is hard to achieve in practice. Both papers come from one research program and count as one group's work.
- *Instructions to disregard.* Steblay, Hosch, Culhane and McWethy (2006) pooled 175 hypothesis tests from 48 studies. Inadmissible evidence shifted verdicts, and an instruction to disregard it did not fully remove that effect. This supports the claim that a person cannot blind themselves by instruction. It does not show that structural blinding improves checking.
- *Proofreading one's own text.* The premise that seeing your own draft hides its errors is unsettled: Burgoyne et al. (2022) found no reliable self-generation effect in two eye-tracking experiments, and the older Daneman and Stainton (1993) finding was seen only as reported by later papers.
- *Independent second estimates.* Averaging two of one's own estimates helps more when the second comes after a delay (Vul and Pashler 2008; van Dolder and van den Assem 2018, carried from the dialectical-bootstrapping dossier). That concerns numeric estimates, not claim verification, so it is transferred and does not raise the grade. No source gives a length for a useful delay.

**What the research does NOT show.** It does not show that blinding adds knowledge the model lacks. It does not test current frontier models. It does not test the move on arithmetic, logic, planning or opinion. It does not test people. No claim of the form "blind verification cuts errors by N percent" appears anywhere in the skill, because the figures above belong to specific models and tasks and are quoted only with those caveats.

**A mechanism note carries no weight in the grade.** Panickssery, Bowman and Feng (2024) found that models recognize their own text and that self-recognition correlated linearly with self-preference when the models evaluated summaries. That is a plausible reason a checker that sees its own draft goes easy on it. It measures evaluation, not verification, so it does not move the grade.

## 4. Transferred-evidence flag (required honesty)

The evidence runs the opposite way from most of the library. It is native to language models, comes from Llama 65B, GPT-3, GPT-3.5 and GPT-4 on narrow tasks, and none of it is validated on people. None of it tests current frontier models. For people, the skill is a transfer of an agent-native result to a human setting where no study exists, which is why the governing grade is C. The skill presents itself as an M-narrow agent technique inside a C-graded method.

What the skill adds beyond the papers is a structure that is cheap to enforce: a ledger that records every question so a reader can check for a leak, a variant label so a joint run is never passed off as a blind one, and a rule that the blind answers rank below any source.

## 5. When it works / when it fails (drives the eval negative cases and "When NOT to Use")

**Works best when:** a draft makes many discrete, checkable factual claims (names, dates, counts, attributions, list members, widely published figures), the agent that wrote the draft is also the one checking it, and no source is to hand. The evidence is strongest for closed-book factual recall such as list questions and short biographies.

**Fails or misleads when (these become the "When NOT to Use" walls):**

- **Blinding adds no knowledge the model lacks.** A belief the model holds consistently comes back the same way in the blind pass, and the ledger shows a false agreement. The move catches inconsistent errors, not confident ones. An agreement therefore means "not contradicted", never "confirmed". A claim newer than the model's training, or about a private or obscure fact, comes back as cannot answer or as a false conflict. (The last point is inferred from this wall, not measured.)
- **The claims are not factual recall.** Self-critique without new information can make reasoning worse, and the move is not shown for arithmetic, logic, planning or opinion (Huang et al. 2024; Stechly et al. 2025; Kamoi et al. 2024).
- **No fresh context is available.** Answered in the draft's own context, the move becomes the weaker joint variant. That variant still beat the baseline in Chain-of-Verification, but it loses the ingredient that makes this method distinct, so the output must say which variant ran.
- **A source or tool is available.** A sound external verifier helped where self-critique hurt (Stechly et al. 2025), so checking against the source outranks the blind answers.
- **The questions leak the draft.** A question that contains the claimed value, offers it among options, asks for confirmation, asserts as a given an event or fact from the draft or from an earlier answer, or supplies another question's answer carries the draft into the blind pass.
- **A person runs it alone.** An instruction to ignore what you have seen did not fully remove its influence (Steblay et al. 2006). Without a second reader or a delay, a solo human check is a re-read, which this method is not.
- **The draft is short or the stakes are low.** The ledger costs more than the check is worth.
- **The task is a neighbour's.** Attacking a thesis is `think-red-team-light`, labelling claim types is `think-evidence-vs-inference-sort`, and sharpening one numeric estimate is `think-dialectical-bootstrapping`.

## 6. Output artifact

A **claim verification ledger**, with these parts:

1. The variant that ran: blind (a fresh context), second reader, delay, or joint (draft-visible fallback), and what each answer rested on (recall or a named source).
2. The claim table: each checkable factual claim, its verification question (recorded verbatim so a leak is visible, with both questions for a re-asked row), the answer (called independent only for a blind or second-reader run), a verdict of agree, conflict or cannot answer, or source match or source conflict for a claim checked against a source, and the action taken.
3. The source-required list: factual claims that cannot be answered from general knowledge (private or internal figures), routed to a named source and never sent to the blind pass.
4. The out-of-scope list: judgments, forecasts, reasoning steps and plans in the draft, which are not verified.
5. The draft's changes: only the conflict rows are edited or flagged, and nothing else is touched.
6. The evidence caveat.

## 7. Sources

1. Dhuliawala et al. (2024), "Chain-of-Verification Reduces Hallucination in Large Language Models", Findings of ACL 2024. The only direct test: variants whose answering steps do not see the draft beat the joint variant that does, on Wikidata lists and biographies, on Llama 65B. One paper and one lab. (M, narrow, agent)
2. Manakul, Liusie and Gales (2023), "SelfCheckGPT: Zero-Resource Black-Box Hallucination Detection for Generative Large Language Models", EMNLP 2023. An independent group: draft sentences compared with independently sampled answers detect hallucinations. Detection only. (M, narrow, agent)
3. Weston and Sukhbaatar (2023), "System 2 Attention (is something you might need too)", arXiv preprint 2311.11829. A separate rewrite pass beat an instruction to ignore, on input context. (Transferred, agent)
4. Wilf, Lee, Liang and Morency (2024), "Think Twice: Perspective-Taking Improves Large Language Models' Theory-of-Mind Capabilities", ACL 2024. A separate perspective-filter pass beat a single combined prompt, on input context. (Transferred, agent)
5. Huang et al. (2024), "Large Language Models Cannot Self-Correct Reasoning Yet", ICLR 2024. Intrinsic self-correction can lower reasoning accuracy. (Bound, agent)
6. Stechly, Valmeekam and Kambhampati (2025), "On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks", ICLR 2025. Self-critique lowered and a sound external verifier raised GPT-4's performance. (Bound, agent)
7. Kamoi et al. (2024), "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs", Transactions of the ACL 12: 1417-1440. Prompted self-correction is shown only on tasks exceptionally suited to it. (Bound, review)
8. Panickssery, Bowman and Feng (2024), "LLM Evaluators Recognize and Favor Their Own Generations", NeurIPS 2024. A mechanism note that measures evaluation, not verification, and carries no weight in the grade.
9. Koyama et al. (2020), "Effectiveness of double checking to reduce medication administration errors: a systematic review", BMJ Quality and Safety 29(7): 595-603. Insufficient evidence that double checking beats single checking. (Nearest human analog; null)
10. Westbrook et al. (2021), "Associations between double-checking and medication administration errors: a direct observational study of paediatric inpatients", BMJ Quality and Safety 30(4): 320-330. Checks were rarely independent, and mandated double checking was not significantly associated with fewer errors. (Nearest human analog; null)
11. Steblay, Hosch, Culhane and McWethy (2006), "The Impact on Juror Verdicts of Judicial Instruction to Disregard Inadmissible Evidence: A Meta-Analysis", Law and Human Behavior 30(4): 469-492. An instruction to disregard does not fully remove evidence's influence. (Human evidence that self-blinding by instruction fails)
12. Burgoyne et al. (2022), Psychological Research, on the self-generation effect in proofreading, and Daneman and Stainton (1993), Reading and Writing 5: 297-313. The human premise is unsettled. (Null; the second seen only as reported by later papers)
13. Vul and Pashler (2008), Psychological Science 19(7); van Dolder and van den Assem (2018), Nature Human Behaviour 2. A delayed second estimate adds more to an average. Carried from the dialectical-bootstrapping dossier. (Transferred human analog)

> **Verification status:** the Chain-of-Verification, System 2 Attention, SimToM and Huang et al. figures were checked first-hand against the papers' tables on 2026-10-19, as recorded in the wave-4 synthesis. The 0.17 and 0.36 Wikidata figures and the "consistently outperforming" phrase were re-seen quoted from the Chain-of-Verification text on 2026-10-20. Every other source was seen at abstract level on 2026-10-20. This build (2026-11-30) copies the figures from the research record at `frameworks/draft-blind-verification/dossier.md`. In the review fix on 2026-11-30, SimToM's Table 2 (arXiv 2311.10227) was re-read first-hand, which showed that 67.25, 81.0 and 58.75 are false-belief-subset scores and gave the all-question scores of 68.6, 72.8 and 67.5. System 2 Attention's text (arXiv 2311.11829) was re-read the same day, which confirmed that 62.8% is LLaMA-2-70B-chat's baseline on the original distractor prompt. No tier changed.
