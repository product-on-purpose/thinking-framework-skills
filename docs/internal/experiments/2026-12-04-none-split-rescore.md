# The `none` split, committed and rescored on the 2026-11-30 routes

**Date:** 2026-12-04.
**Instrument:** no routing run. The saved router answers of the two 2026-11-30 routing runs, scored again by `scoreTrigger` under the committed `scripts/eval/none-split.json` (sha `0775c0e45023`).
**Status:** recorded. This is a rescore, not a measurement. The committed scorecards [`2026-11-30-trigger-eval`](../eval-results/2026-11-30-trigger-eval.md) and [`2026-11-30-skill-selection-trigger-eval`](../eval-results/2026-11-30-skill-selection-trigger-eval.md) are left as they were.

The maintainer decided on 2026-12-04 (decision 17 of the 2026-12-04 walk, recorded under B5 in [the backlog](../backlog.md)) to add a third reading to the split and to commit all 224 entries. This record says what was committed, how it scores on the routes that prompted it, and why those figures are not a baseline.

## What was committed

The file classifies each anti case whose key reads `expected: "none"`, keyed on the skill and the exact prompt. Each entry takes one of three readings.

| Reading | Meaning | Entries |
|---|---|---|
| `no-tool` | No tool fits, so the router should decline. | 128 |
| `category` | The bullet names a category, so a pick from `accept` is right. | 75 |
| `either` (decline or category) | Declining is right, and a pick from `accept` is also right. | 21 |

The draft came from the 2026-11-30 session and was written from the bullet text. It held 139 no-tool and 85 category entries, and it flagged 21 as ambiguous. As decided, the 21 flagged entries take `either`. Ten of them keep the accept list the draft gave them. The other 11 were no-tool in the draft, so the draft gave them no accept list, and those lists are not the maintainer's. For ten of the 11, the list is the slugs the entry's ambiguity note names. Each of the ten was checked by hand against its note: every slug is a candidate the note offers as a right answer, and none is a negated or passing mention. The eleventh, a `concept-mapping` case whose note names no slug, takes `brainwriting` from the independent review described below, because an `either` entry needs at least one slug.

The extraction applies all 224 entries in the roster corpus. In the frameworks corpus it applies 216, and 8 are out of scope because their skills are not in that corpus. No entry is unmatched and no accept slug is dropped.

## The independent review, and what was not committed

Before committing, two reviewers read all 224 entries against the bullet text and the skill roster, without seeing any router answer. They agreed with 207 entries and proposed changing 17. One proposal, on the entry whose bullet names the stress-test-decision recipe (case `c786` in the roster corpus today), would have replaced the `command:stress-test-decision` redirect with single skills. It was rejected, because the bullet names that recipe and the named-redirect rule requires the command.

Of the other 16 proposals, 5 match the committed entries exactly (n48, n75, n106, n165 and n221), so they change nothing. Eleven differ from the committed entries. Two of those only reorder an accept list, which scores the same. The other nine are proposals for the maintainer, not committed entries, because the file's rule is that an agent may not change an entry without the maintainer's approval. They are listed under B5 in the backlog.

| Entry | Skill | Committed | Proposed |
|---|---|---|---|
| n12 | analysis-of-competing-hypotheses | either: decision-option-review | add evidence-vs-inference-sort |
| n26 | authentic-dissent | category: parallel-perspectives-review, role-storming | drop role-storming |
| n45 | causal-loop-diagrams | either: theory-of-constraints | add iceberg-model |
| n173 | red-team-light | category: parallel-perspectives-review, role-storming | drop role-storming |
| n177 | reference-class-forecasting | category: fermi-estimation, scenario-planning | drop scenario-planning |
| n179 | reference-class-forecasting | either: issue-tree, fermi-estimation | drop fermi-estimation |
| n183 | scamper | category: brainwriting, question-burst, far-analogy-ideation, morphological-analysis | drop morphological-analysis |
| n189 | scenario-planning | category: reference-class-forecasting, fermi-estimation | make it either |
| n207 | veil-of-ignorance-reasoning | either: decision-option-review, reflective-equilibrium, ethical-matrix | drop reflective-equilibrium |

Two of these would change the rescore below: n45 and n189 would each turn a current miss into a hit (`c345` and `c166` for n45, `c508` and `c713` for n189).

## Maintainer decisions on the review (2026-12-05)

The maintainer accepted seven of the nine proposals: n26, n45, n173, n177, n179, n189 and n207. The proposal for n12 is rejected, and n183 is still open. For n207, the deciding fact was that `reflective-equilibrium` carries `recommendation-policy: explicit_request_only`, so it is not a right answer for a prompt that does not name it. The changed entries carry `decided: 2026-12-05`.

The file now holds 128 no-tool, 74 category and 22 either entries, with sha `6ef733bfb7a2`. Rescored on the same saved routes:

| 2026-11-30 run | No-tool: declined | Category: accepted pick | Either: declined or accepted pick |
|---|---|---|---|
| Framework trigger eval | 122/122 | 61/73 | 21/21 |
| Skill-selection eval | 128/128 | 52/72 | 21/22 |

Only n45 and n189 move a figure on these routes. Each turns one miss into a hit in each run, and n189 also moves its case from the category bucket to the either bucket. The other five changes narrow or widen an accept list without changing any outcome here; they matter for later runs. The same open-book caveat applies, and the figures in the next section are the 2026-12-04 key's.

## The second decision (2026-12-05)

The same day, the maintainer accepted the last open proposal and widened two more entries. All three carry `decided: 2026-12-05`.

- **n183** (a scamper case, "Blank page, no product idea yet - help me brainstorm what we could build"): drop `morphological-analysis`. Its description requires a problem that "genuinely is a configuration," with "parameters [that] are real and discoverable." Every one of its trigger cases names its dimensions. No other brainstorm case among the 16 in the file accepts it.
- **n159** (a process-tracing case, "what generally drives retention"): also accept `reference-class-forecasting`. The only accepted skill, `qualitative-comparative-analysis`, is `explicit_request_only`. Its own text routes an unnamed "which combination of factors drives this outcome" request to `reference-class-forecasting`.
- **n160** (a process-tracing case, "score each of our eight hypotheses against every piece of evidence"): move to `either`, keeping `analysis-of-competing-hypotheses`. That skill is also `explicit_request_only`, and declining is the library's own position on the method.

The file now holds 128 no-tool, 73 category and 23 either entries, with sha `427d3021ecd4`. Rescored on the same saved routes:

| 2026-11-30 run | No-tool: declined | Category: accepted pick | Either: declined or accepted pick |
|---|---|---|---|
| Framework trigger eval | 122/122 | 60/72 | 22/22 |
| Skill-selection eval | 128/128 | 51/71 | 22/23 |

No case changes outcome. The n160 case was a category hit and is now an either hit, which moves one hit between buckets in each run. The n159 case stays a miss in both runs, because the routers declined it.

## The scorer changes

Two scorer changes land with the entries.

- **The `either` reading is scored in its own bucket.** A hit is a decline or a pick from `accept`. The scorecard adds one sentence and an `(either)` miss list, and the json adds `noneEither` and `noneEitherHit`, only when at least one case carries the reading.
- **An unrouted case counts in no figure.** Before, an anti case with no router answer scored a correct no-fire, because an absent answer is not the authoring skill. Now it is left out of every figure and denominator, and the scorecard lists its id. A fully routed run scores byte-identically to before.

## The rescore

Both saved answer keys match today's extraction case for case: 797 cases in the frameworks corpus and 836 in the roster corpus, with no difference in id, prompt, type, source, expected or accept. The old scorer on the saved keys reproduces both committed scorecards exactly, so the saved routes are the ones those scorecards scored.

| 2026-11-30 run | Anti no-fire | False fires | No-tool: declined | Category: accepted pick | Either: declined or accepted pick |
|---|---|---|---|---|---|
| Framework trigger eval | 401/401 (unchanged) | 0 | 122/122 | 61/74 | 19/20 |
| Skill-selection eval | 419/420 (was 421/422) | 1 | 128/128 | 52/73 | 19/21 |

Trigger accuracy and the right-alternative figure do not move. The skill-selection run's anti no-fire moves from 421/422 to 419/420 because two cases, `c820` and `c821`, had no router answer and now count in no figure. With the split applied, no other-tool pick is left unclassified in either run.

### What the misses show

The no-tool reading was never missed: the routers declined all 250 such cases across both runs. Every miss is a category or either case.

- **Most category misses are declines.** In the framework run, 12 of the 13 category misses are declines, and 6 of those are short brainstorming requests such as "Brainstorm catchy names for our free tier." In the skill-selection run, 15 of the 21 are declines. A router that answers such a request directly, without a tool, is defensible, so some of these entries may belong on `either`. That is a classification question for the maintainer, not a router defect.
- **The other category misses picked a nearby tool.** Examples are `issue-tree` or `framework-advisor` for "Should we enter the European market?", and in the roster corpus a command (`command:idea-quality-audit`, `command:stress-test-decision`) where the key accepts single skills.
- **No command alias hides a false fire.** A route to `command:<the case's own skill>` would score as an ordinary miss rather than a false fire (see the backlog's scorer edge cases). The saved selection run has 4 command picks among 834 routes, and none is an own-skill pick on an anti case, so its 419/420 and its single false fire stand.
- **One either miss is the selection run's single false fire.** On `c544` the router picked the case's own skill, `pairwise-comparison`. That case was already counted as a false fire, and it now also appears in the either miss list.

## Why these figures are not a baseline

The rescore is open-book. The third reading was proposed after the 2026-11-30 routes had been read: the draft's rescore had shown that most category misses were declines on simple requests. A key written after seeing the routes it scores will flatter them. These figures therefore say how the committed key reads the 2026-11-30 routes. They do not measure a router.

The clean measurement is the next routing run, scored under this key as committed. Compare its classified figures only with later runs on the same key. If the maintainer accepts any of the nine proposals above, the key changes, and the comparison starts again.

## Reproducing this

The saved routes and answer keys are in gitignored `_local/eval-rerun/2026-11-30/` (`routed.json`, `sel-routed.json`, `cases.json`, `sel-cases.json`). Extract today's annotated keys with `node scripts/eval/extract-cases.mjs` and `node scripts/eval/extract-cases.mjs --roster`, then score each saved routes file against its key with `node scripts/eval/score.mjs <cases.json> <routed.json>`. The figures above came from `scoreTrigger` called directly, with the same options `score.mjs` passes.
