# B3 measurement: the three new skills, a routing pair, and a four-skill output eval

**Date:** 2026-11-30.
**Instrument:** the whole-read routing workflows with `agentType: "Explore"` and `interleave: true`, as on 2026-11-07, and the default-agent output workflow. Every agent ran on `claude-opus-5-5`.
**Status:** recorded. The scorecards are [`2026-11-30-trigger-eval`](../eval-results/2026-11-30-trigger-eval.md), [`2026-11-30-skill-selection-trigger-eval`](../eval-results/2026-11-30-skill-selection-trigger-eval.md) and [`2026-11-30-four-skills-output-eval`](../eval-results/2026-11-30-four-skills-output-eval.md).

B3 (measure the three new skills) ran one framework trigger eval, one skill-selection eval and one output eval. The framework trigger eval scored 396 of 396 top-1 and 0 false fires on 401 anti cases. The three new skills scored 20 of 20, 22 of 22 and 16 of 16 in it. The output eval passed 50 of 53 checks on four skills, and no miss needed a boundary write-back. The skill-selection eval starts a new baseline, because it is the first selection run on this setup.

## What ran

| Run | Model | Agents | Cases | Workflow tokens |
|---|---|---|---|---|
| `wf_b2de455e-f39`, framework trigger eval | `claude-opus-5-5` | 32 routers | 797 | 6,255,729 |
| `wf_48e5f813-fd3`, skill-selection eval | `claude-opus-5-5` | 34 routers | 836 (835 scored) | 4,591,345 |
| `wf_124026dd-551`, output eval | `claude-opus-5-5` | producers and judges, 9 transcripts | 4 skills, 53 checks | 816,053 |

The three runs used 11,663,127 workflow tokens in total. The maintainer approved about 10M. The library at the time of the runs held 66 shipped frameworks (59 core and 7 contested) plus 4 meta-skills, which is 70 skills, and 10 commands. The files `recommendable.json`, `manifest.generated.json` and the roster were hashed before the runs and were unchanged after them.

## What the routers read

The coverage probe (`npm run eval:coverage`) found that all 32 framework routers saw every catalog name, every description and every assigned prompt. They also saw every anti-trigger line the probe can test: 371 of the 401 lines have a usable probe, and the other 30 are too short or too alike to test, so their coverage is not measured. All 34 selection routers saw every roster name, every description and every assigned prompt. The roster has no anti-trigger lines, so that measure does not apply to the selection run.

No framework router received `AGENTS.md` text: 0 of 33 transcripts contain it. In the selection run, 0 of 35 transcripts contain it. The output run used default Workflow agents, and 8 of its 9 transcripts contain `AGENTS.md` text, as in earlier output runs.

## Framework routing

The framework trigger eval covered 797 cases across 66 skills: 396 trigger cases and 401 anti cases. Of the anti cases, 185 name an alternative and 216 name none. No case was unrouted.

| Measure | 2026-11-30 |
|---|---|
| Top-1 on trigger cases | 396/396 |
| Top-3 on trigger cases | 396/396 |
| No false fire on anti cases | 401/401, 0 false fires |
| Right-alternative | 180/185 |
| No named alternative: declined | 150 of 216 |
| No named alternative: another tool picked | 66 of 216 |

**The 63-skill comparison with 2026-11-07.** All 755 cases of the 63 skills measured on 2026-11-07 matched that run's answer key by skill and exact prompt, and no key changed. On those cases the figures were 376/376 top-1, 379/379 no false fire and 164/169 right-alternative. The 2026-11-07 figures were 376/376, 379/379 and 165/169. The top-1 picks agreed on 751 of 755 cases (99.5%).

The 2026-11-07 record counted 9 moves between two Opus runs a day apart that also differed in prompt wording, so that figure mixes noise with the wording's effect. No same-setup repeat exists, so the four moves are small, but whether the lost right-alternative will recur is not known. Neither comparison shows a regression or an improvement. The four moves were these.

- `c95` (assumption-reversal anti case, no named alternative): decision-option-review became none.
- `c151` (boundary-critique anti case, key decision-option-review): decision-option-review became none. This is the one right-alternative lost.
- `c345` (causal-loop-diagrams anti case, no named alternative): none became iceberg-model.
- `c633` (ethical-matrix anti case, key scenario-planning): none became issue-tree. It was a miss both times.

**The three new skills.** They scored 20/20 on trigger cases, 22/22 on anti cases and 16/16 on right-alternative.

| Skill | Trigger | Anti no false fire | Right-alternative |
|---|---|---|---|
| causal-dag-adjustment-check | 7/7 | 7/7 | 5/5 |
| objectives-first-alternative-generation | 6/6 | 9/9 | 8/8 |
| draft-blind-verification | 7/7 | 6/6 | 3/3 |

## Skill selection

The skill-selection eval routed against a roster of 80 entries (70 skills and 10 commands), each reduced to its name and description. It ran 836 cases. One gate case was excluded, so 835 were scored: 413 trigger cases and 422 anti cases, of which 198 name an alternative.

| Measure | 2026-11-30 |
|---|---|
| Top-1 on trigger cases | 410/413 (99.2%) |
| Top-3 on trigger cases | 412/413 |
| No false fire on anti cases, as scored | 421/422 |
| No false fire, on the 420 routed anti cases | 419/420 |
| False fires | 1 |
| Right-alternative | 183/198 (92.4%) |

**Two ids were unrouted.** Cases `c820` and `c821` are both anti cases of what-would-have-to-be-true, and they came from two different routers. The scorer counts an unrouted anti case as no fire. So 421 of 422 as scored includes two cases that no router answered, and 419 of 420 is the figure on routed cases.

**The recurring false fire.** `think-pairwise-comparison` took `c544`, "I have twenty candidates to rank by forced pairwise comparison." The same case was the false fire in all six earlier selection runs, so this is the seventh.

**The front door.** The four meta-skills' own cases scored 16/17 on trigger and 21/21 on anti cases. The miss is the same advisor case as before: "Should we launch a free tier? I'm nervous we're committing because it's the obvious move" went to `command:stress-test-decision`.

**Commands.** Commands took the top pick on 4 cases. One was a trigger case, the front-door miss above. Three were anti cases: `c124` (brainwriting) went to `command:idea-quality-audit`, `c248` (decision-option-review) went to `command:stress-test-decision`, and `c694` (role-storming) went to `command:idea-quality-audit`. Commands appeared in the top 3 on 185 cases.

**The new skills in selection.** They scored 19/20 on trigger cases, 22/22 on anti cases and 16/16 on right-alternative. The miss is a draft-blind-verification trigger case that begins "You wrote this explainer on how three well-known standards bodies work...". It went to none. In the framework eval the same prompt hit. The other trigger miss was a problem-restatement case, "My CEO wants us to build a mobile app for customer support...", which went to abstraction-laddering.

**Why this is a new baseline.** The 2026-10-20 scorecard (392/393 and 399/400) used default Workflow subagents, contiguous batches and the older prompt, on 67 skills. The 2026-11-04 Explore control (387/393) used contiguous batches and the older prompt. This run is the first selection run on Explore, interleaved prompts and whole-file reads. Its figures are therefore not a change from either earlier scorecard.

## Output

The output eval ran four skills and passed 50 of 53 checks. It is not added to the 2026-10-20 figure of 426 of 429, because it is a separate run on four skills.

| Skill | Checks passed |
|---|---|
| causal-dag-adjustment-check | 16/16 |
| objectives-first-alternative-generation | 12/13 |
| draft-blind-verification | 16/18 |
| five-whys | 6/6 |

**Five-whys.** On 2026-10-20 it failed the check "name no countermeasure when the chain branched". Its checklist line was aligned with that check on 2026-11-29. On 2026-11-30 it passed 6 of 6.

**The two misses.**

- `objectives-first-alternative-generation` failed the food-bank case check. The sheet never asked what the grant pays. The `SKILL.md` did not instruct asking for a limit's unstated value.
- `draft-blind-verification` failed two checks with one cause. Question C3, "In what year was Kubernetes first released as open-source software?", asserted the open-sourcing event instead of asking whether it happened.

## Miss review

Every miss ends in a write-back, a procedure fix, or a note.

- **The five framework misses end in the known-ambiguities note, with no write-back.** All five are anti cases routed away from the named alternative, and none is a false fire. Four recur from earlier lists: ethical-matrix (scenario-planning), the two expected-value-decision-tree cases and morphological-analysis (decision-option-review). The fifth, boundary-critique, is `c151`, a hit on 2026-11-07. One run cannot say whether it will recur, so it is recorded rather than cured.
- **The objectives-first miss is a procedure fix.** Step 1 of `SKILL.md` now says to ask for the value of a limit and whether the limit is fixed, and the quality checklist gained a matching line. The generators were re-run, and `recommendable.json`, the manifest and the catalog files did not change. The fix is unmeasured until the skill's output eval re-runs.
- **The draft-blind-verification misses are a note.** Step 2 of `SKILL.md` instructs exactly this behavior, with a worked example. This is the skill's first output run, so there is no recurrence history to weigh.
- **The selection trigger misses and the recurring false fire** go in the known-ambiguities note of `scripts/eval/README.md`. The draft-blind-verification trigger miss is also a backlog item, because a description edit would move both routing corpora.

## Tooling fixes

- **`scripts/eval/score-selection.mjs`.** The `--note` label read "Corrected scorecard", which mislabelled a fresh run's caveat. It now reads "Note". The corpus sentence claimed that routers received `AGENTS.md` even on Explore runs. It now depends on the run's `agentType`. The framework count is read from the catalog instead of a typed "63".
- **`scripts/eval/coverage-probe.mjs`.** Roster entries carry `id`, not `name`, so the probe saw zero names on a roster. It now reads `name`, or the `id` in its JSON quotes, so a command id such as `command:research-framework` does not credit the skill id `research-framework`. Two tests cover it.
- **The `none` answer-key split** ships in its own PR with an empty entries file. Classifying those cases is the maintainer's decision.

## What this does not show

- **Each instrument ran once.** The framework eval, the selection eval and the output eval each have one run on this setup. The 9 moves counted on 2026-11-07 came from two runs that also differed in prompt wording, so no pure same-setup noise figure exists for this instrument.
- **Selection is not comparable with earlier scorecards.** The instrument changed in agent type, batching and prompt, and the roster grew from 67 to 70 skills. A difference from 392/393 would measure all of those together.
- **Output is not summed with 2026-10-20.** The four-skill run has no earlier output score for three of its skills, and five-whys is the only repeat.
- **The objectives-first fix is unmeasured.** The skill has not been re-run since step 1 changed.
- **The scorer counts an unrouted anti case as no fire.** An omitted id raises the no-fire figure without any router answering it. This run had 2 such ids.
- **The scorecard `.md` and `.json` round differently.** The `.md` floors the framework right-alternative percentage to 97.2, and the `.json` rounds it to 97.3. The count, 180 of 185, is the same in both.
- **The probes show what reached a router, not what it weighed.** The three new skills' anti-trigger lines are in the catalog the framework routers read, so their anti-case figures are open-book in the same way as the older skills'.
