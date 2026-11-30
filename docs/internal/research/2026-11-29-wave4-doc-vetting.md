# Wave-4 vetting: the two documentation candidates (2026-11-29)

> **Status: vetted and admitted on 2026-11-29.** The two documentation candidates that wave 4 admitted on 2026-10-19 were each vetted with the `think-research-framework` engine and then adversarially verified, by the same method as [the build-candidate vetting](2026-10-20-wave4-vetting.md). Both preliminary rows were reproduced. The maintainer approved both decisions below on 2026-11-29, so the vetted entries replaced the preliminary rows in `frameworks/registry.mjs`.

## Outcome at a glance

**Both candidates stay document only, at the tier the preliminary row gave.** Each verifier agreed with its engine's verdict and its tier. Both verifiers found factual errors in the reasoning, and none of them moves a grade.

| Candidate | Row on 2026-10-19 | Engine verdict and tier | Verifier on the verdict | Verifier on the tier |
|---|---|---|---|---|
| `lookahead-search-with-backtracking` (Tree of Thoughts) | cand, reject, C | Reject, C (the agent line is M, narrow and conditional) | Agrees | Agrees |
| `hidden-competing-commitments-map` (Immunity to Change) | cand, reject, A | Reject, A | Agrees | Agrees |

In the registry, verdict `reject` with status `cand` is the "document only" pattern: the dossier is the product, and no skill is built.

Each candidate was staged with three files, which moved on admission:

- `dossier.md`, the engine's dossier with the verifier's factual corrections applied, is now at `frameworks/<slug>/dossier.md`;
- `proposed-entry.json`, the replacement registry row, passed `check-proposed-entry.mjs` and is now the registry row, with `dossierPath` added;
- `verify.md`, the verifier's report, unedited, is now at [`2026-11-29-wave4-verify/<slug>.md`](2026-11-29-wave4-verify/). Its findings refer to the files as they were before the corrections.

## How the vetting ran

1. **One engine run per candidate, on Opus.** Each run followed `agents/think-research-framework.md` in Name mode, given to a general-purpose agent, as on 2026-10-20. Each run was told to reproduce or overturn the preliminary row with a sourced reason.
2. **One adversarial verifier per candidate, on Sonnet.** Each verifier re-checked the load-bearing sources first-hand through CrossRef, OpenAlex, arXiv and publisher pages, read the nearest shipped skills to test distinctness, and wrote only its own `verify.md`.
3. **Corrections applied here are factual only.** A correction was applied when its verifier confirmed it against a source. No verdict or tier was changed.

The two engine-verifier pairs ran as one Workflow, `wf_f351e471-660`, with 4 agents, 929,052 subagent tokens and about 24 minutes of wall time.

**One difference from 2026-10-20: the engines had a page-fetch tool.** The brief said to use page fetches "where available", and the general-purpose agent had WebFetch, which the engine's own grant does not list. Both engines also ran a few read-only `grep` and `sed` commands before switching to the one permitted command. Neither wrote outside its staging folder. The brief caused both deviations, and a future brief should either grant page fetches in `agents/think-research-framework.md` or forbid them. Page fetches let the engines read most figures first-hand, which the 2026-10-20 engines could not do.

## Per candidate

### `lookahead-search-with-backtracking` (Tree of Thoughts): Reject, C

The move is to explore several partial lines of reasoning, score each one, and back up from dead ends instead of committing to the first chain. No shipped skill scores partial reasoning states or backtracks. A grep of every skill's `SKILL.md` for "backtrack", "dead end", "lookahead" and "beam search" found nothing. The closest skill, `think-morphological-analysis`, shares pruning by an infeasibility judgment. That is about a third of this method's working parts and about half of morphological analysis's, so the shared part is above the 20 percent ceiling and independently argues against a Build. It is not a fold, because the scoring of partial states and the backing up are the move, and morphological analysis has neither. The verdict rests on evidence and form, and the overlap adds a reason not to build.

- **Why document only.** The gains depend on a scorer that beats chance and on partial states that can be checked. The tested object is a multi-call search controller, not a procedure that runs in one context. The wins are on puzzles such as the Game of 24, crosswords and Sudoku, not on the judgment-shaped problems this library serves.
- **Why C.** No study tests the human form, an instruction to search and back up. The human evidence is descriptive: experts plan deeper, and people prune their mental search. The agent line is M, narrow and conditional, and under the split rule it cannot raise the governing grade.
- **What changed from the 2026-10-19 row.** The row cited Chen et al. (2024) as an independent test that bounds the Game of 24 result, and the wave-4 synthesis said the result "did not survive" it. Chen et al. (2024) is a test of an MCTS-style search that scores simulated completions, not a replication of Tree of Thoughts' partial-state scoring. Wang et al. (EMNLP 2024) reproduced the GPT-4 Game of 24 gain under budget-aware evaluation.
- **The verifier's three Major findings.** Wang et al. is an EMNLP 2024 paper, not a preprint. The engine's first dossier claimed that "both the proposer and the evaluator must be strong", which is contradicted by Wang et al. and by Yao et al.'s own appendix: the proposer is the bottleneck, a modest evaluator keeps most of the gain, and only a random evaluator collapses it. Chen et al. bounds scorer dependence for search in general, not for Tree of Thoughts in particular.

### `hidden-competing-commitments-map` (Immunity to Change): Reject, A

The move, in the map's third column, asks what a self-undermining behavior protects the person from. No shipped skill elicits a competing commitment. The closest skill, `think-woop`, shares two of the map's first steps, which puts the shared-step overlap above the 20 percent ceiling, and its if-then posture conflicts with the map's instruction not to devise fixes early.

- **Why document only.** Only a facilitated, multi-week package has been compared with anything. The third and fourth columns are introspective and cannot be checked, so an agent could write a fluent but false account of a user's motives.
- **Why A.** The only comparison-group study, Markus (online 2013, print 2016), compared 45 coached supervisors with 25 others. Assignment is not stated as random, there is no baseline, and progress was self-reported. It tests a coached package, not the solo map. Its single author's affiliation with the originators' institution leaves its independence unconfirmed.
- **What changed from the 2026-10-19 row.** The 30 to 40 percent miss rate is the originators' own figure, relayed by Reams (2009), not a field account by Reams. Markus is dated 2013 online and 2016 in print. The vetting adds Philipsen et al. (2024), an uncontrolled survey evaluation with a Minds at Work co-author. The trademark line now cites US Reg. No. 4195109, seen only in search-result text, with its current status unconfirmed.
- **The verifier's three Major findings.** The dossier overstated Philipsen et al.'s departmental data: most respondents chose at least "somewhat agree", and fewer than half chose agree or strongly agree. The 30 to 40 percent figure belongs to the exercise before 2009, and the originators claim, unaudited, a much lower failure rate after revising it. The decisional-balance caution from Miller and Rose (2015) has two halves: weighing reasons lowered commitment for people still deliberating and raised it for people who had decided.

## Decisions for the maintainer (both approved 2026-11-29)

1. **Replace each preliminary registry row with its vetted entry: yes or no, for each.** The recommendation was yes for both, and the maintainer approved it. Each entry clears the preliminary marker, keeps its verdict and tier, and corrects the facts listed above. Admission would move each dossier to `frameworks/<slug>/dossier.md`, add `dossierPath`, and move each `verify.md` to `2026-11-29-wave4-verify/`, as on 2026-11-03.
2. **Grant or forbid page fetches in the engine's tool list.** The recommendation was to grant WebFetch for reading only, and the maintainer approved it. The 2026-10-20 dossiers had to rely on search-result text, and these two read most of their figures first-hand.

## What this vetting does not establish

- No skill was built or measured, and neither verdict proposes one.
- Several sources stayed out of reach: the Markus full text, the 2001 *Harvard Business Review* article, the USPTO record for the trademark, the Nenkov and Gollwitzer (2012) paper itself, and the full texts behind van Opheusden et al. (2023), de Groot (1965) and Charness (1981).
- The Kjellström (2009) critique in *Integral Review* has no DOI. Before admission, its source link pointed to the journal's home page. It now points to the article PDF that the DOAJ record lists, which resolved on 2026-11-29. The critique itself was still seen only in search-result text.
- Whether explicit tree search helps current reasoning models was not measured. No study was found, and the question carries no weight in the grade.
