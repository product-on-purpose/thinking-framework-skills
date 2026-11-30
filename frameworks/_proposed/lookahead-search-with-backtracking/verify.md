# Verification report: lookahead-search-with-backtracking (Tree of Thoughts)

Verifier run date: 2026-11-29. Read-only adversarial check of `dossier.md` and `proposed-entry.json`. The only file written is this one.

## Bottom line

The verdict (Reject, document only, status cand) and the tier (C) both hold. I recommend keeping tier C and the reject verdict. Confidence: high that the tier is right, medium-high that the verdict is right.

The figures from Yao et al. (2023), Chen et al. (2024) and Wang et al. (2024) are almost all accurate, and the one quotation I could test in each paper is verbatim. The problems are not fabricated numbers. They are one wrong venue label that appears in the proposed entry, one conclusion that the sources contradict, and one undisclosed scope limit on the paper that carries the most weight. Three findings are Major and six are Minor. None changes the tier. The first two Major findings weaken decisive reason 1 (the scorer dependence). Reasons 2 and 3 are untouched by them.

## Findings

### Major

**1. Wang et al. (2024) is not a preprint. It was published at EMNLP 2024 (main conference).**
- Evidence: CrossRef record for DOI 10.18653/v1/2024.emnlp-main.1112 gives the same title and the same six authors, container "Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing", pages 19916-19939, year 2024. OpenAlex lists the same DOI and venue. The arXiv page itself shows no venue, which is probably what misled the engine run.
- Where the error appears: dossier line 49 ("Its venue was not confirmed"), line 71 and source 3 on line 104 ("preprint"), and the proposed entry in two places (the source title "arXiv preprint 2406.06461" and the reasoning text "Wang et al. 2024, preprint"). The entry is the part a human pastes into the registry, so the wrong label would ship.
- Correction: cite Wang et al. as EMNLP 2024 (pp. 19916-19939, DOI above), drop every "preprint" qualifier, and keep the arXiv URL as a secondary pointer. This slightly strengthens the evidence-quality note on the replication and does not move the tier, because the agent line is already capped by the human line.

**2. "So both the proposer and the evaluator must be strong" contradicts the two papers it cites.**
- Evidence, Wang et al. Section 5.2, quoted in part: a weaker evaluator "can maintain most of the performance". Their numbers are 72% at $33.53 with a GPT-3.5 evaluator against 76% at $159.87 with a GPT-4 evaluator. The same section says the proposer "plays a significant role". Only a random evaluator collapses tree search.
- Evidence, Yao et al. Appendix B.2: GPT-4 generation with GPT-3.5 evaluation scored 64%, GPT-3.5 generation with GPT-4 evaluation scored 31%, and the authors conclude that "the game's bottleneck is thought generation".
- Why it matters: the dossier's decisive reason 1 says the benefit "depends on a scorer" that the user may not have. On Game of 24 the evidence says a modest scorer retains most of the gain and the generator is the bottleneck. The scorer still has to beat random, and Chen et al. still show a real dependence on discriminator accuracy for code and math. The claim as written is too strong.
- Correction: replace the sentence with "the proposer is the bottleneck on Game of 24, a modest evaluator keeps most of the gain, and a random evaluator destroys it". Reword reason 1 in the dossier and in the entry reasoning to say the dependence is on the scorer beating chance and on the task having checkable partial states, not on a strong scorer.

**3. Chen et al.'s "tree search" is not Tree of Thoughts scoring partial states, and the dossier does not say so.**
- Evidence, Chen et al. Section 3.3: their tree search is "a kind of MCTS" with a Monte-Carlo simulation step in which the generator completes each partial plan and the discriminator scores the completed program. Section 5.2 attributes the 10 to 20 times slowdown mainly to "frequent generation of Monte-Carlo simulations". The same section says that removing simulations to evaluate partial plans was tried in a "preliminary study" and "LLMs would struggle in this setting". The generator is CodeLlama-13B-Instruct in every run, and the tasks are text-to-SQL and grade-school math.
- Why it matters: the dossier calls this "the independent test of the mechanism" and lists it as an "Independent bound". It tests a related search method on a different object (complete programs), so the 10 to 20 times figure and the 90% threshold are not direct measures of ToT's partial-state evaluation. The dossier does disclose the weak generator and the different tasks, but not this.
- Correction: add one sentence to the Chen paragraph and to the entry reasoning saying that Chen et al. test an MCTS-style tree search that scores simulated completions, so it bounds the scorer dependence of search generally and does not replicate ToT's partial-state scoring. This narrows reason 1 further. The Reject still stands on reasons 2 (multi-call controller, in-context form tested once by its proposers) and 3 (puzzle-shaped wins).

### Minor

**4. The Wang numbers 72%, 76% and 0.38 come from the "Best out of all" column, not the top-1 column.**
- Evidence: Wang Table 3 (Appendix E). ToT b=5 GPT-4/GPT-4 has top-1 0.74 and best-of-all 0.76. GPT-4 proposer with GPT-3.5 evaluator has top-1 0.68 and best-of-all 0.72. GPT-3.5 proposer with GPT-4 evaluator has top-1 0.30 and best-of-all 0.38. The paper's body text quotes the best-of-all values, so the dossier quotes the paper faithfully. But Yao's 74% is a top-1 figure, so a reader will compare unlike metrics.
- Also, the phrase "reproduced ... at matched budget" is looser than the source. Wang says ToT beats the other strategies "even when we account for the budget" because those strategies plateau, and adds that ToT "requires a significant budget commitment".
- Correction: name the metric column when quoting 72, 76 and 0.38, and say "budget-aware" instead of "matched budget".

**5. Chen's GSM8K tree search ran on 100 of the 500 examples, and the oracle-row significance claim is only implied.**
- Evidence: Table 5 caption: tree search "is evaluated on 100 randomly selected examples from the 500 evaluation examples due to slow inference speed". The dossier says "math (500 GSM8K examples)". The caption also says McNemar's "does not find difference between methods on GSM8K", which supports the dossier's "even with the oracle" claim only by reading the caption as covering the oracle row (64.1, 66.0, 73.0). That reading is plausible and not explicit.
- Correction: state that tree search was run on 100 examples, and soften "even with the oracle" to "McNemar's found no difference between methods on GSM8K".

**6. Language Agent Tree Search has a venue the dossier says it could not find.**
- Evidence: PMLR volume 235 (ICML 2024), pages 62138-62160, same five authors. The 92.7% HumanEval pass@1 figure with GPT-4 appears in both the arXiv v3 abstract and the PMLR abstract, so the figure is confirmed.
- Correction: cite ICML 2024 and remove "venue not shown".

**7. The "about a fifth" overlap with morphological analysis is an assertion, and two neighbors were not examined.**
- Evidence: `skills/think-morphological-analysis/SKILL.md` describes cross-consistency pruning as one of the method's "two halves", so from that skill's side the shared part is closer to half. From ToT's side, pruning is one of three working parts, so a third would be as defensible as a fifth. The dossier gives no derivation. It also does not mention `think-reflective-equilibrium` (a revision ledger recording which commitment gave way) or `think-process-tracing` (eliminating rivals by a failed hoop test).
- Distinctness still holds: I read the descriptions and When NOT to Use sections of morphological analysis, expected value decision tree, issue tree, decision option review, backcasting and five whys, and a grep of all skills for backtrack, dead end, lookahead and beam search found nothing. None of the six scores partial reasoning states and backs up, and the dossier's wall statements for the four it names match the skill text.
- Correction: say the overlap is a judgment and give the range, and add one sentence on why reflective equilibrium and process tracing are not the move. The 20 percent ceiling is not clearly crossed on either reading, so the verdict does not depend on this.

**8. The human-evidence search missed a directly relevant descriptive study.**
- Evidence (search-result level only, not a primary read): Johnson and Raab (2003), "Take the first", with 85 handball players, found that option quality fell with each additional option generated, which bears on the branching step. Later work reports the effect depends on time pressure and expertise. This is observational on experts, not a test of an instruction to branch.
- Effect: none on the grade, because it is still descriptive and C holds. It is a lead for the "what would reopen it" section, to be confirmed first-hand before use.

**9. Sources I could not read first-hand.**
- The Nature page redirected to a login, and the PubMed page asked for cookies, so van Opheusden et al. is confirmed only through a search summary of the abstract, which matches the dossier (experts plan deeper, heuristic-search model, choices, response times, eye movements, no instruction manipulation mentioned). One press summary says "modest practice" raised planning depth, which is practice, not instruction, so it does not conflict. I could not read de Groot (1965), Charness (1981) or Newell and Simon (1956) at all; secondary summaries of Charness agree with the dossier's cautious wording and the dossier uses no figure from them.

## What I confirmed first-hand

I read the Yao and Chen full texts locally (PDF converted to text, and page 7 of Chen viewed as an image to read the significance marks), and Wang's full text including Section 5.2, Appendix E and Table 3.

- Yao et al. 2023, NeurIPS 2023, arXiv 2305.10601, seven authors correct: Game of 24 on 100 hard games (indices 901-1000): IO 7.3%, CoT 4.0%, CoT-SC 9.0%, ToT 45% (b=1), 74% (b=5), CoT best of 100 49%. Cost table: CoT best of 100 6.7k generated tokens and $0.47, ToT 5.5k and $0.74. Crosswords on 20 games: ToT 20%, IO 0%, CoT 1%, minus-backtrack 5%. GSM8K 86 to 90 and StrategyQA 82 to 83 on 100 questions each. GPT-3.5 ToT 19% on Game of 24. Creative writing 7.56 against 6.93 (and 6.19 for IO), human pairwise 41 to 21 with 38 similar, judged by "a subset of the authors". The cost range "5-100 times more generated tokens" and the fragment "might not be necessary" are verbatim. Three value samples, b=5, and the 100-step limit are correct. The A* relation (ref. Hart, Nilsson and Raphael 1968) is in the paper.
- Chen et al. 2024, ACL 2024, CrossRef pp. 13659-13678: "at least 90% accuracy", "at least 10-20 times slower", "negligible performance gains" appear in the abstract. Tree search underperforms at threshold 0.8 or below and rises sharply at 0.9. Table 3: Spider 67.5 against 70.3 and Bird 21.7 against 23.7 for tree search against re-ranking with the strongest enhanced discriminator. Oracle Spider 76.2 against 71.0 is marked significant, Bird 29.3 against 27.0 is not. GPT-4-Turbo 93.8 on GSM8K is the pairwise accuracy in Table 1. Evaluation sets of 400 (Spider) and 300 (Bird) are correct. Newell and Simon 1956 is cited in the paper.
- Wang et al.: "by a considerable margin" is verbatim. $33.53 at 72% against $159.87 at 76%, 0.38, and "very steep performance drop" for the random evaluator are correct as quoted, subject to Finding 4.
- Zhou et al. (92.7%), Besta et al. ("62% over ToT", "reducing costs by >31%", AAAI 2024), Zhang et al. ("98% accuracy", TMLR), Sel et al. (ICML 2024, "outperforms ... even more recent multi-query strategies ... while using significantly fewer tokens"), Long (v1 on 15 May 2023, Sudoku claim), van Opheusden et al. (Nature 618(7967): 1000-1005, 2023) and Huys et al. (PLoS Comput Biol 8(3): e1002410, 2012, pruning after large losses persisting when counterproductive, 46 volunteers): titles, authors, years, venues and the cited claims all match.
- Retractions: no retraction, correction or update-to relation found for the Chen, Wang, van Opheusden or Huys records in CrossRef. The other sources showed no sign of one on their pages.
- Quotations: every quotation I tested is a verbatim fragment. No number I tested lacks a nameable source.
- `node scripts/check-proposed-entry.mjs` on the proposed entry passes. No em-dashes or en-dashes in either file. The family slug exists in `frameworks/registry.mjs`, the dossier has the five required headings, and the draft-blind-verification comparison matches that registry row.

## Tier test against agents/think-research-framework.md

The rule says a split or transferred read takes the lower grade. The dossier reads the agent line as M (narrow, conditional) and the human line as C, and emits C. That follows the rule. The agent evidence is one lab's puzzle results plus one budget-aware partial replication, all on 2023-era models, and the human form is untested, so M would be the optimistic half of a split. X would need poor or contradictory evidence, and the sources show conditional dependence rather than contradiction. I agree with C. Verdict agrees with Reject: no fold target exists (nothing backtracks), no recipe produces the move, and reasons 2 and 3 are sound on the sources.

## What I could not confirm

- Nature and PubMed pages for van Opheusden et al. (login and cookie walls), so only a search-summary of the abstract.
- de Groot (1965), Charness (1981) primary text, Newell and Simon (1956), Johnson and Raab (2003) primary text.
- Whether Chen's Table 5 McNemar's test included the oracle row, beyond the caption wording.
