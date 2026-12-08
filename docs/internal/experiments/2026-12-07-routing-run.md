# The first fresh routing run under the final `none` key

**Date:** 2026-12-07.
**Instrument:** the whole-read routing workflows with `agentType: "Explore"` and `interleave: true`, the same instrument as on 2026-11-30. Every router ran on `claude-opus-5-5`.
**Status:** recorded. The scorecards are [`2026-12-07-trigger-eval`](../eval-results/2026-12-07-trigger-eval.md) and [`2026-12-07-skill-selection-trigger-eval`](../eval-results/2026-12-07-skill-selection-trigger-eval.md).

This run is the one [the rescore record](2026-12-04-none-split-rescore.md) named as the clean measurement: "the next routing run, scored under this key as committed". The framework trigger eval scored 395 of 396 top-1, 0 false fires on 401 anti cases and 181 of 185 right-alternatives. The skill-selection eval scored 409 of 412 top-1, 421 of 422 anti cases with no false fire, and 183 of 198 right-alternatives. On the 2026-11-30 routes, rescored under the same key, top-1, no-fire and right-alternative are each within two cases of these figures, and the classified figures below are within three. No miss needed a boundary write-back.

## What ran

| Run | Model | Agents | Cases | Workflow tokens |
|---|---|---|---|---|
| Pilot, both halves, the first 50 cases of each | `claude-opus-5-5` | 4 routers | 100 | 683,331 |
| `wf_0d789c7e-845`, framework trigger eval | `claude-opus-5-5` | 32 routers | 797 | 6,433,079 |
| `wf_3750d069-853`, skill-selection eval | `claude-opus-5-5` | 34 routers | 836 (834 scored) | 4,777,133 |

The runs used 11,893,543 workflow tokens in total. The maintainer approved a ceiling of 13M, including the pilot. The pilot checked that the result fields, the coverage and the agent context matched 2026-11-30 before the full runs started.

The router inputs were byte-identical to the 2026-11-30 run: the two blind prompt files, the roster and `recommendable.json`. Neither workflow script has changed since #236. The answer key was `scripts/eval/none-split.json` at sha `427d3021ecd4`, the key the v0.24.0 rescore used. The files `recommendable.json`, `manifest.generated.json`, `none-split.json` and the roster were hashed before the runs and were unchanged after them. One part of the context did change: the Claude Code harness was version 2.1.331 on 2026-11-30 and 2.1.335 on 2026-12-07.

## What the routers read

The coverage probe (`npm run eval:coverage`) found that all 32 framework routers saw every catalog name, every description and every assigned prompt. They also saw every anti-trigger line the probe can test, which is 371 of the 401 lines. The other 30 are too short or too alike to probe, so their coverage is not measured. All 34 selection routers saw every roster name, every description and every assigned prompt.

No router received `AGENTS.md` text: 0 of 32 framework transcripts and 0 of 34 selection transcripts contain it. Every router had the advisor tool listed, as on 2026-11-30, and none called it. The routers called only Read and the structured-output tool.

## Framework routing

The framework trigger eval covered 797 cases across 66 skills: 396 trigger cases and 401 anti cases. Of the anti cases, 185 name an alternative and 216 name none. No case was unrouted.

The final `none` key, `scripts/eval/none-split.json`, classifies each anti case that names no alternative in one of three ways. A `no-tool` case fits no tool, so the router should decline it. A `category` case names a kind of tool, so a pick from the key's accepted list is right. An `either` case accepts a decline or a pick from that list. All 216 framework cases are classified: 122 no-tool, 72 category and 22 either. A "right-alternative" is an anti case that names a better tool, where the router picked that tool.

| Measure | 2026-11-30 routes, rescored | 2026-12-07 |
|---|---|---|
| Top-1 on trigger cases | 396/396 | 395/396 |
| Top-3 on trigger cases | 396/396 | 396/396 |
| No false fire on anti cases | 401/401 | 401/401 |
| Right-alternative | 180/185 | 181/185 |
| No-tool: declined | 122/122 | 122/122 |
| Category: accepted tool picked | 60/72 | 58/72 |
| Either: declined or accepted tool picked | 22/22 | 22/22 |

The middle column is the rescore that v0.24.0 published, recomputed for this record by `score.mjs` from the saved 2026-11-30 routes.

The trigger miss is a problem-restatement case, "My CEO wants us to build a mobile app for customer support...", which went to `abstraction-laddering`. It was a hit on 2026-11-30. The one right-alternative lost on 2026-11-30, `c151` (a boundary-critique anti case whose key names decision-option-review), was declined then and went to decision-option-review today, so it did not recur.

## Skill-selection routing

The skill-selection eval routed 836 cases against the roster of 80 entries, 70 skills and 10 commands, each reduced to its name and description. One gate case, `c385`, is excluded as in every selection run. One trigger case, `c218` of contradiction-tension-mapping, is unrouted: one router returned its batch without that id. The scorer leaves an unrouted case out of every figure, so 834 cases are scored: 412 trigger cases and 422 anti cases. Of the anti cases, 198 name an alternative and 224 name none, and all 224 are classified.

| Measure | 2026-11-30 routes, rescored | 2026-12-07 |
|---|---|---|
| Top-1 on trigger cases | 410/413 | 409/412 |
| Top-3 on trigger cases | 412/413 | 411/412 |
| No false fire on anti cases | 419/420 | 421/422 |
| Right-alternative | 183/198 | 183/198 |
| No-tool: declined | 128/128 | 128/128 |
| Category: accepted tool picked | 51/71 | 54/73 |
| Either: declined or accepted tool picked | 22/23 | 22/23 |

The denominators differ because 2026-11-30 left two anti cases, `c820` and `c821`, unrouted, and today left one trigger case unrouted.

- **The front door.** The four meta-skills' own cases scored 16 of 17 on trigger and 21 of 21 on anti cases. The miss is the same advisor case as in every earlier selection run: "Should we launch a free tier? I'm nervous we're committing because it's the obvious move" went to `command:stress-test-decision`.
- **The false fire.** `think-pairwise-comparison` took "I have twenty candidates to rank by forced pairwise comparison." It is the same case as in every earlier selection run. The 2026-11-30 record counted seven selection runs with this false fire, so this is the eighth, by that count rather than a recount. The case is classified `either`, so it is also the one either miss.
- **The commands.** A command took the top pick on 2 of 834 scored cases, down from 4 on 2026-11-30. Both are repeats: the front-door advisor case above, and a brainwriting anti case, "I have 12 product ideas already - help me rank them...", which went to `command:idea-quality-audit`. A command appeared in the top 3 on 194 cases, against 185 on 2026-11-30.

## Run-to-run variation

This is the first same-setup repeat of this instrument. The inputs, the key, the scripts and the model were identical to 2026-11-30. Only the Claude Code harness version differed, so the differences below are most likely variation in the router, though that change is not ruled out.

- **Framework:** the top-1 picks agreed on 791 of 797 cases. The six moves are `c109`, `c151`, `c428`, `c512`, `c633` and `c670`. The 2026-11-07 record counted 9 moves between two runs that also differed in prompt wording, and the 63 older skills moved 4 on 2026-11-30. Six is inside that range.
- **Skill selection:** the top-1 picks agreed on 821 of the 833 cases routed in both runs, so 12 moved. This instrument has no earlier repeat, so there is no earlier range to compare.

## What the classified figures show, and what they do not

**The key was fixed before this run.** The final key was committed on 2026-12-05 and was not edited after the run. So the figures in the tables above are not a key written to fit the routes it scores, which was the rescore record's objection to the v0.24.0 figures.

**They do not show that the key fits routers in general.** The key was written after its author read the 2026-11-30 routes, and this run used the same prompts on the same instrument. Today's picks repeat those routes on 791 of 797 and 821 of 833 cases. So these figures show that the key's reading holds when the same router reads the same prompts again. They cannot show whether the key was shaped around how this router reads these prompts. A run on another model, or on new prompts, would test that. Compare these classified figures only with later runs on the same key.

**The false-fire figure is still open-book in the other sense.** The catalog the framework routers read lists every anti-trigger line, filed under the skill that must not pick it, and this run did not change that. The closed-book arm remains the 2026-10-20 run, which scored 0 false fires on 379 anti cases with those lines removed. The skill-selection roster carries no anti-trigger lines, so this does not apply to it.

## Miss review

The miss review is in the known-ambiguities note of [`scripts/eval/README.md`](../../../scripts/eval/README.md), under "from the 2026-12-07 trigger runs". The framework run has 19 misses and the selection run has 38 missed cases. Of these, 15 and 33 repeat the 2026-11-30 pick on the same case. None ended in a write-back.

- **The largest group is category cases that the router declined:** 11 of the 19 framework misses and 15 of the 38 selection cases. Most are short requests that the key reads as naming a category, often a brainstorm such as "Brainstorm catchy names for our free tier." Nearly all of them recur on identical inputs, so they are stable router behavior, not noise. Under the README's rule, a classified miss is first a question about the classification, and the classification is the maintainer's.
- **One trigger miss now appears in both corpora.** The problem-restatement case above went to `abstraction-laddering` in the framework run today and in the selection run on both dates. The 2026-11-30 review called it a possible description question for the maintainer. A description edit would move both routing corpora, so it is not a loop step.

## What this does not show

- **Each half ran once on 2026-12-07.** The comparison with 2026-11-30 is one pair of runs per half.
- **The harness version changed** from 2.1.331 to 2.1.335 between the two runs. Nothing in the transcripts shows an effect, but it is a difference in context.
- **The selection scorecard's case line mixes two counts.** It reads "Cases: 835 (412 trigger, 422 anti)". The 835 counts every non-gate case, including the unrouted `c218`, and the breakdown leaves `c218` out, so the parts sum to 834.
- **The scorecard `.md` and `.json` round differently.** The `.md` floors the selection top-1 percentage to 99.2, and the `.json` rounds it to 99.3. The count, 409 of 412, is the same in both.
- **The probes show what reached a router, not what it weighed.**

## Reproducing this

The saved routes, case files and roster are in gitignored `_local/eval-rerun/2026-12-07/`. Rescore a saved routes file with `node scripts/eval/score.mjs <cases.json> <routed.json>` for the framework half, and with `score-selection.mjs` for the selection half. The scorecards were written by `finalize.mjs` and `score-selection.mjs` with `--model claude-opus-5-5`.
