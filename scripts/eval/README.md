# Behavioral eval harness

The repo already validates eval cases for **form** (`scripts/eval-cases.mjs`, a gate layer: every `skills/*/eval/cases.md` is well-formed and name-safe). This harness measures **behavior**: does the catalog actually route a situation to the right framework? It is the missing half of the library's honesty claim - the **method's** evidence is graded in each dossier, but whether *this agent-executable skill triggers correctly* was, until now, `not-run` (see `skill.meta.yml` -> `quality.trigger_eval_status`).

It is **model-executed** (the routing is a judgment a model makes, borrowing the running model, no API key), so it is a periodic **measurement that produces a scorecard**, not a deterministic gate layer. The gate keeps the static form check; the behavioral number lives under `docs/internal/eval-results/`.

## What the trigger eval measures

For each skill, `eval/cases.md` carries "Should trigger" prompts (the right answer is that skill) and "Should NOT trigger" prompts (each names the correct alternative `think-<slug>`, or is a deliberate no-tool / wrong-tool case). The harness pools all cases, has blind router agents route each one against the public advisor catalog, then scores routed-vs-expected:

- **trigger case** (expected = the authoring skill): pass if the router's top1 pick is that skill (soft variant: it appears in top3).
- **anti case naming an alternative**: pass if top1 is that named alternative (routed to the right other skill).
- **anti case with no named alternative** (expected `none`): pass if top1 is *not* the authoring skill (it correctly did not over-grab a wrong-tool situation). `none` records that the bullet names no tool with a `think-` slug. It does not mean that no tool should fire. Bullets read "(decision)" or "(risk over time)", so a pick of another tool is neither right nor wrong. The scorecard lists those picks, because comparing the list between two runs shows where a router's choice moved when no figure did. Where the maintainer has classified a case, it is scored instead: see [The `none` split](#the-none-split-a-separate-answer-key-file).

The number measures the **catalog's discriminability** - whether the skill descriptions + anti-triggers route correctly - which is exactly what the advisor depends on.

**The router setup is part of the instrument.** All three routing workflows (`route`, `skill-selection` and the Route half of `eval`) take two optional args, and each scorecard records both on its `Run:` line and under `provenance`:

- `agentType` runs the routers on a named subagent type, such as `Explore`, which omits this repo's `AGENTS.md`. Confirm from the transcripts that it worked.
- `interleave: true` deals prompts across routers instead of cutting contiguous batches. Prompts for one skill sit next to each other in the blind file, so a contiguous batch lets one router move a whole skill's cases, as `c529`, `c531` and `c533` moved on 2026-11-04. Interleaving guarantees that neighbouring prompts never share a router.

Both change what is being measured, so compare figures only between runs that match on both, and on the answer key. An interleaved run lists its ids in the router prompt, which changes the prompt's wording, so it starts a new baseline.

**What a router read is part of the instrument too.** The catalog is 67,121 tokens and `Read` returns 25,000 by default, so a router must choose to read the rest, and many do not. From 2026-11-07 the router prompt in all three workflows tells routers to read both files whole, with `allow_large: true`, and forbids a search in place of a read. The maintainer chose this on 2026-11-07, because the Opus routers that read everything on 2026-11-06 did it that way. The workflow returns `reading: "whole-file"`, and a scorecard shows it on its `Run:` line as "whole-file reads". A scorecard without it used the older prompt, so compare the two only as different instruments. Pass `wholeRead: false` to reproduce a run from before 2026-11-07: with it, and with `agentType` and `interleave` left out, every prompt and option is byte-identical to those runs.

Asking is still not reading. Before trusting a run, check what reached its routers rather than what they were asked to read. Probe text unique to the source: an anti-trigger line's opening is its prompt, which is also in the blind file, so only its parenthetical tail proves that the catalog was read. [The 2026-11-06 record](../../docs/internal/experiments/2026-11-06-clean-router-run.md) has the method and the figures.

`coverage-probe.mjs` applies that method to any run's transcripts. It is a maintainer tool, not a gate layer:

    npm run eval:coverage -- --blind <blind.json> <workflow transcript folder>
    npm run eval:coverage -- --catalog <the run's recommendable.json> <transcript.jsonl> [...]

For each agent it counts the catalog names, description openings and anti-trigger tails that reached it through tool results, and, given the blind file, the assigned prompts that reached it with their ids. It prints how many agents saw everything, the lowest and median shares, the tool calls by kind and the models. `--json <out.json>` writes the per-agent rows. With a blind file, an agent assigned no ids is left out, because it is not a router. Pass `--catalog` with the catalog the run used: the default is today's file, and an older run may have read a different one.

The probe reads a roster entry's `id` when the entry has no `name`, so `--catalog <roster.json>` works for a skill-selection run. A roster id is a weaker name probe than a `think-` name, so read a roster run's coverage from its descriptions first.

It counts tool results only. An installed plugin's skill list reaches an agent in its session context instead, so a headless advisor session can know every skill name that this tool reports as unseen. [The D3 record](../../docs/internal/experiments/2026-11-09-advisor-catalog-reading-result.md) found exactly that. It reproduces the 2026-11-06 and 2026-11-07 coverage figures, and on 2026-11-06 it flags router `a6332e08`'s 12 prompts, which that record checked by hand and found seen.

## The blind / answer-key split (why it is trustworthy)

The router agents never see which skill authored a case or what the expected answer is. They only route `prompt -> best-fit framework` against the catalog, exactly as the live advisor would. The deterministic scorer (`score.mjs`) holds the answer key and grades afterward. This removes the failure mode where an agent "defends" the skill under test, and means the score reflects the catalog, not an agent agreeing with itself.

> **Corrected 2026-10-14: that holds for trigger cases, not for anti cases.** The catalog the router reads (`recommendable.json`) publishes each skill's `anti_triggers`, and `gen-recommendable.mjs` builds them from the same "Should NOT trigger" bullets that the eval turns into anti cases. So every anti case's prompt is in the catalog, verbatim, listed as an anti-trigger of the skill it must not fire. For the 144 anti cases that name a correct alternative, the bullet's annotation names that alternative too, as in `(near-miss: this is think-problem-restatement)`. The router is not told the answer key, but it can read most of an anti case's answer in the catalog.
>
> - **Closed-book, unaffected:** trigger top-1 and top-3, because "Should trigger" prompts appear nowhere in the catalog. The skill-selection eval is also closed-book, because its roster is name plus description only.
> - **Open-book:** the framework trigger eval's two anti-case figures. "No false fire" is exposed to the exclusion ("not this skill"). "Right alternative" is exposed to the answer itself.
> - **How much it inflates them, bounded by a run that already exists:** the 2026-09-11 enrichment A/B stripped `anti_triggers`, `not_use` and `overlaps` together and scored 378/379 and 113/128 against 379/379 and 122/128. The inflation is therefore at most 1 false fire and 9 right-alternatives on that run, and part of those 9 is the legitimate `not_use` / `overlaps` signal. A third arm that strips `anti_triggers` alone would settle it. Build that arm with `node scripts/eval/strip-corpus.mjs <out.json> --fields anti_triggers`, which keeps the same proof that no other field moved, and pass it to `route.workflow.mjs` as `corpusPath`. Never finalize a run against it.
> - **Consequence for closing the loop:** never cure a miss by adding a "Should NOT trigger" case. It would be published into the very catalog it is scored against. The fix options (a hold-out split in `cases.md`, or anti-triggers sourced from somewhere other than the eval cases) are a design decision, recorded in `docs/internal/backlog.md`.
>
> **Decided 2026-10-17:** the maintainer kept the qualifier (option 4) and chose to run the `anti_triggers`-only A/B arm (option 1) the next time a trigger eval runs anyway, rather than as a run of its own.
>
> **Ran 2026-10-20:** with `anti_triggers` removed, the anti cases still drew **0 false fires on 379 of 379**, so the zero-false-fire figure is not an artifact of the leak. Right-alternatives fell from 141/144 to 137/144. Scored on the same answer key, two runs of the shipped corpus differ by one case (140/144 on 2026-09-13, 141/144 on 2026-10-20), so the leak probably supplies about three right-alternative answers, and 137/144 is the closed-book figure. The record is [`docs/internal/experiments/2026-10-20-anti-triggers-closed-book.md`](../../docs/internal/experiments/2026-10-20-anti-triggers-closed-book.md).

### Widening an answer key

An anti case scores against the first `think-<slug>` named after its prompt. When the maintainer decides that a second answer is also right, the bullet says so explicitly, after the primary redirect:

    - "What could go wrong with this launch?" (risk surfacing, not root-cause tracing; route to think-red-team-light; also accept think-premortem)

`extract-cases.mjs` then emits `accept: ["red-team-light", "premortem"]`, and `score-lib.mjs` credits either pick as the right alternative. Only the phrase `also accept think-<slug>` widens a key (`resolveAccepted` in `scripts/lib/selection-lib.mjs`). A bare "think-a or think-b" already appears in authored bullets and still scores against the first slug alone, so no existing key moved when this rule arrived. Widening is the maintainer's decision, never a loop step. The phrase is part of the bullet, so it is also published to the catalog as an `anti_trigger`, like the rest of the annotation.

## The `none` split (a separate answer-key file)

`expected: "none"` in the key means one thing mechanically: the bullet names no `think-<slug>`. It has three meanings in practice, and the scorer cannot tell them apart. In the first, no tool fits and the router should decline. In the second, the bullet names a category such as "(decision)" or "(risk over time)", so some other tool is a right answer. In the third, declining is right and picking a tool in the category is also right (called "decline or category", `either` in the file). The key also cannot name a command (roster kind `command:<slug>`) as the right answer. Until the maintainer classifies a case, the scorer only lists other-tool picks on these cases and scores neither outcome.

The classification lives in `scripts/eval/none-split.json`, not in the bullets. `scripts/gen-recommendable.mjs` copies every "Should NOT trigger" bullet verbatim into `skills/think-framework-advisor/references/recommendable.json` as `anti_triggers`, which is the router corpus. Editing a bullet would therefore change what the routers read, and a rescore would no longer be a rescore. A file outside `skills/` leaves the corpus untouched.

The file holds an `about` sentence and an `entries` list. Each entry has this shape:

    { "skill": "<bare slug>", "prompt": "<the exact quoted prompt of the bullet>",
      "meaning": "no-tool" | "category" | "either",
      "accept": ["<slug>" | "command:<slug>"],   // required and non-empty for category and either, forbidden for no-tool
      "decided": "YYYY-MM-DD", "note": "<optional>" }

How each meaning is scored, on an anti case whose key is `none`:

- **no-tool**: a hit when the router's top1 is `none`. Any other pick is listed as a miss.
- **category**: a hit when top1 is one of the `accept` slugs that exist in the run's corpus. A command slug exists only in the `--roster` corpus, so `extract-cases.mjs` keeps it there and drops it from the frameworks corpus. A category entry with no accept slug left in a corpus leaves that case unclassified in that corpus.
- **either** (decline or category): a hit when top1 is `none` or one of the `accept` slugs that exist in the run's corpus. It is scored in its own bucket and never merged into the no-tool or category figures. The validation, the own-skill rule, the corpus rule and the named-redirect rule are the same as for category. The scorecard adds its sentence and its `(either)` misses only when at least one either case exists.

The trigger accuracy, anti no-false-fire and right-alternative figures never change. The scorecard adds one bullet with the figures for each reading, a section listing the misses, and per-skill counters. A classified case leaves the "Other-tool picks" list, because it is scored now, so that count falls by design.

Three rules keep an entry honest. The `prompt` must equal the trimmed text inside the bullet's first pair of quotes, exactly. An entry's `skill` must be a real skill with an `eval/cases.md`, so a mistyped or deleted skill is an error in every extraction, while a real skill that this extraction left out is only counted as `outOfScope`. A category entry may not list its own authoring skill, bare or as a command, because that would score a false fire as a hit.

When a bullet names a `think-<slug>` that is missing from the corpus, the key resolves it to `none`. The main case is a command such as `think-stress-test-decision`, which exists only as `command:stress-test-decision` in the roster. Such a bullet has a named redirect, and a `no-tool` entry for it is an error. A `category` entry for it is allowed only if `accept` includes the named redirect, as `<slug>` or `command:<slug>`. This is how the key can name a command as the right answer. Every `accept` slug must be spelled the way at least one corpus spells it: a shipped framework slug, a roster skill, or a roster command as `command:<slug>`. Extraction fails otherwise and names the spelling that exists, because a slug neither corpus holds is dropped in both and scores a right pick as a miss. Two anti bullets of one skill with the same prompt are also an error, because an entry could not say which one it classifies.

Classifying the bullets is the maintainer's decision. It is not a step of the close-the-loop procedure, and an agent may not add or change an entry without the maintainer's approval. Entries key on the skill plus the exact prompt, never on a case id, because ids are positional (`c393` became `c719` when skills were added). An entry that matches no case, or whose bullet names a `think-<slug>`, is stale: `extract-cases.mjs` prints it to stderr and exits non-zero, so a reworded bullet cannot leave a classification silently unscored. An entry for a skill outside the current extraction is counted as `outOfScope` and ignored.

To try a draft classification, keep it in gitignored `_local/` and pass it with `--none-split <path>`. `--no-none-split` ignores the file. The extraction's `summary` gains a `noneSplit` object (`applied`, `unmatched`, `dropped`, `outOfScope`, `sha`) only when the file has at least one entry, and `finalize.mjs`, `score-selection.mjs` and `score.mjs` record `sha` and `path` as `provenance.noneSplitSha` and `provenance.noneSplitPath` when a case is classified. The scorecard names the path. It calls the split the maintainer's classification only for the committed `scripts/eval/none-split.json`. For any other path it says "classified in <path> (not the committed file)". While a split applies, the other-tool list is headed "Unclassified", because it covers only the cases the split left alone.

A case with no route in the routed file, or whose route has a missing or empty `top1`, counts in no figure and no denominator: not trigger top1 or top3, not anti no-fire, not right-alternative, not the none counts and not any split bucket. Before 2026-12-04 an unrouted anti case scored a correct no-fire, which put the 2026-11-30 selection figure at 421/422 when it was 419/420 on routed cases. The case is still counted in `Unrouted: N`, and when N is above zero the scorecard names the excluded ids on the line after the Cases line and the json records them as `totals.unroutedIds`. With nothing unrouted the output is unchanged. A skill whose every case is unrouted gets no row, so it is not reported as measured.

With an empty `entries` list, the extraction's output and every scorecard are byte-identical to what they were before the split existed. `tests/none-split-file.test.mjs` runs the real file through the extraction, so a stale entry fails the test suite as well.

Since 2026-12-04 the committed file holds all 224 entries. After the maintainer's 2026-12-05 decisions, they are 128 no-tool, 73 category and 23 either. Any routing run scored from now on is therefore a classified run, and its scorecard carries the split's sha. [The rescore record](../../docs/internal/experiments/2026-12-04-none-split-rescore.md) gives the first reading of this key, on the 2026-11-30 routes. That reading is open-book, because the third reading was proposed after those routes had been read. The first clean figures under this key come from the next routing run. Compare classified figures only between runs scored on the same key, which means the same `noneSplitSha`.

## The skill-selection eval (a different question, a different corpus)

The trigger eval above routes against `skills/think-framework-advisor/references/recommendable.json` - the **66 shipped frameworks**, enriched with `anti_triggers` / `not_use` / `overlaps`. That corpus is the advisor's list of things to *recommend*. It correctly contains no meta-skills.

Which means a blind router reading it **can never return `think-framework-advisor` as a pick**. The four meta-skills (`framework-advisor`, `top3`, `random-frameworks`, `research-framework`) are not failing that eval - they are invisible to it. Running it over their cases would publish "the front door triggers 0% of the time", a number measuring only the advisor's absence from its own corpus.

So there are two questions, and until now only one had an instrument:

| Question | Corpus | Instrument |
|---|---|---|
| Which of the 66 **frameworks** fits this situation? | `recommendable.json` (enriched) | `route.workflow.mjs` |
| Which **installed tool** would an agent invoke? | `manifest.generated.json` - 70 skills + 10 commands, name + description only | `skill-selection.workflow.mjs` |

The second is the question the meta-skills' trigger contracts actually make, and it is also the only one that can see **guardrail 6**: the nine recipe commands added always-loaded description surface, but the trigger eval routes against a corpus the commands never touched, so it cannot detect command interference at all.

Three properties make it the right instrument rather than a second copy of the first:

- **The roster is the installed surface.** It comes from `manifest.generated.json` (what an installer loads), not `SKILL.md` frontmatter (what authors write), and each entry is reduced to `name` + `description`, which is all the roster file gives a router about a skill. Passing the enriched fields would quietly turn it back into the framework eval. The default Workflow subagent also receives this repo's `AGENTS.md`, whose skill table an installed user's agent never gets (measured 2026-11-04). Pass `agentType` to run routers without it, and confirm from the transcripts that it worked. Do not compare figures across agent types, because their system prompts differ too. `route.workflow.mjs` takes the same option. [The audit record](../../docs/internal/experiments/2026-11-05-eval-router-context-audit.md) lists what each run received.
- **The persona is an agent choosing a tool**, not "the routing core of an advisor". An advisor persona structurally never selects itself, which would bake in the exact blindness being removed.
- **Commands are kind-qualified** (`command:<slug>`), so a command pick is a distinct string from a skill pick and strict-equality scoring surfaces interference for free. The one genuine collision - `think-research-framework` ships as both a skill and a command - is normalized, because there the two ids are the same capability. Since 2026-12-06 `score-selection.mjs` applies that normalization to what the scorer sees as well as to the command tally, so a pick of `command:research-framework` on a research-framework anti case scores as a false fire.

### Gate cases

A "Should NOT trigger" bullet tagged `[gate]` before its quoted prompt means: the authoring skill **is** the right tool, but its correct behavior is not a normal run (the advisor's insufficient-signal case, where the right move is exactly one clarifying question). That is an output-level contract a routing eval cannot judge in either direction. Such a case is emitted as `type: "gate"`, **excluded from every figure**, and reported in the scorecard - never scored as an anti-case, where a correct pick would read as a false fire.

### Running it

```
node scripts/eval/extract-roster.mjs --corpus > roster.json     # the 80-tool corpus
node scripts/eval/extract-cases.mjs --roster > cases.json        # answer key, roster resolution
# write a blind copy ([{id,prompt}] only), then:
#   Workflow scriptPath: scripts/eval/skill-selection.workflow.mjs
#            args: {model, blindPath, rosterPath, count, batchSize, routingInput}
#            (routingInput is summary.routingInput from cases.json)
node scripts/eval/score-selection.mjs <YYYY-MM-DD> cases.json routed.json --model <resolved model id>
```

`score-selection.mjs` reuses `finalize.buildArtifacts` (so the paired `.md`/`.json` cannot drift) and adds what this eval owns: provenance (model, corpus, sampling, gate exclusions), the guardrail-6 command-pick tally, and stamping **only** the skills the run measured. That last point matters: `finalize.mjs`'s default walks the 66 registry frameworks, so finalizing a selection run through it would re-stamp 66 sidecars off a run that never looked at them.

Scorecards land as `<date>-skill-selection-trigger-eval.{md,json}` with `generated: "SKILL-SELECTION eval"` - a distinct kind, so a reader holding both scorecards can tell which question each answers. Gate layer 15 requires `provenance.model` and `provenance.corpus` for this kind (the older trigger runs genuinely carry none, which is why their numbers can only be re-measured, not reproduced).

## Running it (three steps)

1. **Extract the answer key + the blind prompts.**
   ```
   node scripts/eval/extract-cases.mjs                 # all shipped skills
   node scripts/eval/extract-cases.mjs slugA slugB     # a subset (a pilot)
   ```
   Prints `{ summary, cases:[{id,prompt,expected,type,source}] }`. Save it (the full key), and write a blind copy (`[{id,prompt}]` only) for the router to read.

2. **Route the blind prompts** with the router workflow (via the Workflow tool, `scriptPath: scripts/eval/route.workflow.mjs`), passing `args = {model, blindPath, count, batchSize, routingInput}`, where `routingInput` is `summary.routingInput` from step 1. It shards the prompts into batches, fans out blind router agents (serial groups, throttle-safe), and returns `{routes:[{id,top1,top3}]}`.

3. **Score (ad-hoc inspection only).**
   ```
   node scripts/eval/score.mjs <full-cases.json> <routed.json>
   ```
   Prints the markdown scorecard and writes `scorecard.json` next to the routed file. To commit the run, use `finalize.mjs` instead (see below).

## Running the output eval (three steps)

The output eval measures **artifact quality**: run each skill and check whether the deliverable it produces satisfies the skill's own "Output checks".

1. **Extract the prompt + checks per skill.**
   ```
   node scripts/eval/extract-output.mjs              # all shipped skills (or pass slugs for a pilot)
   ```
   Prints `{ summary, cases:[{skill, prompt, checks:[...]}] }`. Save it; the workflow reads it.
2. **Produce, then judge** (via the Workflow tool, `scriptPath: scripts/eval/output.workflow.mjs`, `args = {model, casesPath, skills}`). For each skill: a PRODUCE agent invokes the skill on its trigger prompt and emits the full artifact; a **separate** JUDGE agent grades that artifact against the skill's output checks (so the producer never grades itself). Throttle-safe serial groups. Returns `{results:[{skill, perCheck, passed, total}]}`.
3. **Score (ad-hoc inspection only).**
   ```
   node scripts/eval/score-output.mjs <results.json>
   ```
   Prints the per-skill + overall check-pass scorecard and every failed check with the judge's reason; writes `output-scorecard.json`. To commit the run, use `finalize.mjs` instead (see below).

## Close the loop: every miss ends in a decision (roadmap C2-2)

The eval found routing seams for months, and nothing turned them into a decision. So the last step of every run is a miss review:

    node scripts/eval/list-misses.mjs docs/internal/eval-results/<date>-trigger-eval.json docs/internal/eval-results/<date>-output-eval.json

On a scorecard scored with the `none` split, it also prints the classified misses, as `none-no-tool`, `none-category` and `none-either` rows. A classified miss is first a question about the classification, which is the maintainer's, before it is a question about a skill boundary.

Every row it prints ends in exactly one of two places.

1. **A write-back to the skill's documented boundary.** Add a line to the "When NOT to Use" section of the skill that grabbed or missed, naming the right sibling by its slug. That section feeds `not_use` and `overlaps` in `recommendable.json`. Describe the general near-miss shape, never the eval prompt.
2. **An entry in the known-ambiguities note below**, with the reason.

**Never cure a miss by adding a "Should NOT trigger" case.** That case would be published into the catalog it is scored against (see the correction above). Widening an answer key, as #132 did, is the maintainer's decision, not a loop step.

After a write-back, re-run only the touched skills and their confusion partners, under `--prefix`. A write-back changes `SKILL.md` and so the routing corpus, not `eval/cases.md`. From 2026-12-13, `npm run eval:freshness` flags it through the routing-input fingerprint (see below), but only against a scorecard that recorded one. Until a run records one, name the skills whose boundary moved in the commit.

### Known ambiguities (from the 2026-09-13 trigger run)

`list-misses` reports 7 misses, all anti cases that named an alternative. None warranted a write-back. The reasons fall into two groups.

- **The router's pick is arguably better than the key.** These three were answer-key widening candidates, the maintainer's call under the #132 precedent. **Widened 2026-10-17** with `also accept`, together with `swot`'s matching case. The widened keys first apply at the next trigger run; the 2026-09-13 scorecard stays as measured.
  - *"Which of these three explanations for the churn spike is right?"* (an anti case of `analysis-of-competing-hypotheses`). The key says `evidence-vs-inference-sort`; the router picked `process-tracing`, whose artifact is a rival-explanation evidence ledger.
  - *"What could go wrong if we ship this?"* and *"What could go wrong with this launch?"* (anti cases of `complexity-domain-sort` and `five-whys`). The key says `red-team-light`; the router picked `premortem` both times. Both readings are defensible: "before launch, what could make this fail" is premortem's own trigger. The skill-selection run repeats it on `swot`'s *"What could go wrong if we expand into the EU?"*.
- **The router declined a "just tell me" prompt.** These four were judged reasonable declines, not misses to cure.
  - *"Just tell me if launching the free tier is the right strategic call."* The key says `scenario-planning`.
  - *"Deploy the hotfix now or wait for the morning window? Pretty obvious..."* The key says `one-way-vs-two-way-door`.
  - *"Just multiply some made-up odds by some made-up payoffs..."* The key says `reference-class-forecasting`.
  - *"Just tell me the single best pricing model for us."* The key says `decision-option-review`.

The premortem / authentic-dissent seam that the 2026-06-25 run found (SPEC-04, B-02) does not recur in the 2026-09-13 run, so it needed no write-back.

### Known ambiguities (from the 2026-10-20 trigger run)

`list-misses` reports 3 misses, and all three recur from the 2026-09-13 list above. None warranted a write-back.

- **The three widened keys now pass.** The router picked `process-tracing`, `red-team-light` and `premortem` for the three cases, and each answer is in the key widened on 2026-10-17.
- **Three of the four "just tell me" declines recur.** These are the `scenario-planning`, `one-way-vs-two-way-door` and `decision-option-review` prompts listed above, and each answered "none" again. The fourth, *"Just multiply some made-up odds..."*, routed to `reference-class-forecasting` this time, so that case moves between runs.

### Output misses (from the 2026-10-20 output run)

`list-misses` reports 3 failed checks out of 429. The run is the first on `claude-opus-5-5`, for both the producer and the judge. Each failed check passed in every earlier output run of its skill, and each `SKILL.md` instructs the checked behaviour, so all three are recorded here. No `SKILL.md` edit came out of this review.

- **`five-whys`, "name no countermeasure when the chain branched".** The artifact flagged branches and redirected to `think-issue-tree`, then still offered a hedged countermeasure twice. `SKILL.md` step 6 says to name one "only if the chain held as `[single cause]` throughout". Passed 3 of 3 earlier runs. The judge noted that the skill's own quality checklist is softer: it says no countermeasure is "forced", where the eval check says "name no countermeasure". Aligning the two wordings is a maintainer edit, not a loop step.
- **`one-way-vs-two-way-door`, "for borderline cases name which way it leans".** The artifact named the deciding dimension but declined to lean. `SKILL.md` step 3 instructs both, in those words. Passed 4 of 4 earlier runs.
- **`pairwise-comparison`, "apply the question identically to every pair".** The artifact stated the question once, then judged two pairs for one reader and a third for another. `SKILL.md` step 1 and its quality checklist both instruct one question for every pair. Passed this check in 4 of 4 earlier runs; a different check failed on 2026-06-17.

**No output check has failed twice.** Across every output scorecard from 2026-06-10 to 2026-11-30, no distinct check has failed in a second run. Every 2026-09-12 failure passed on 2026-10-20, including the two whose check wording changed on 2026-10-17. The five-whys check that failed on 2026-10-20 passed on 2026-11-30, and the three 2026-11-30 failures are on skills with no earlier output run. The failures scatter across skills from run to run, which is what run-to-run variation looks like. The match is on each check's wording, so a reworded check could hide a repeat.

### Known ambiguities (from the 2026-11-30 trigger runs)

The framework run reports 5 misses, all anti cases routed away from the named alternative, and none is a false fire. None warranted a write-back.

- **Four recur from earlier lists.** The ethical-matrix "just tell me" case (key `scenario-planning`) went to `issue-tree`, and the expected-value-decision-tree hotfix case (key `one-way-vs-two-way-door`) was declined. The expected-value-decision-tree "made-up odds" case (key `reference-class-forecasting`) was declined, which is the case that moves between runs. The morphological-analysis "single best pricing model" case (key `decision-option-review`) was declined.
- **One is new.** The boundary-critique case "We know the boundary is disputed - now just tell us who's right and settle it." (key `decision-option-review`) went to none. It was a hit on 2026-11-07. The 9 moves counted on 2026-11-07 came from two runs that also differed in prompt wording, so one run cannot say whether this case will recur.

The skill-selection run is a new baseline, and its misses are these.

- **Three trigger misses.** The front-door advisor case ("Should we launch a free tier? I'm nervous we're committing...") went to `command:stress-test-decision`, as in every earlier selection run. A problem-restatement case ("My CEO wants us to build a mobile app for customer support...") went to `abstraction-laddering`. A draft-blind-verification case ("You wrote this explainer on how three well-known standards bodies work...") went to none, although the same prompt hit in the framework run. The second is a possible description question for the maintainer, not a loop step, because a description edit moves both routing corpora.
- **The recurring false fire.** `think-pairwise-comparison` took "I have twenty candidates to rank by forced pairwise comparison." It is the seventh selection run with this false fire.
- **Two unrouted ids.** `c820` and `c821`, both anti cases of what-would-have-to-be-true, came back from two different routers with no route. The scorer then counted an unrouted anti case as no fire, so the figure of 421 of 422 includes them, and 419 of 420 is the figure on routed cases. Since 2026-12-04 the scorer leaves unrouted cases out of every figure.

### Known ambiguities (from the 2026-12-07 trigger runs)

This is the first run scored under the final `none` key, and the first same-setup repeat of the 2026-11-30 instrument. A miss "recurs" when the router made the same top pick on the same case on 2026-11-30. None of the misses warranted a write-back. [The run record](../../docs/internal/experiments/2026-12-07-routing-run.md) has the figures.

The framework run reports 19 misses: 1 trigger case, 4 anti cases routed away from the named alternative, and 14 category cases. None is a false fire, and 15 recur.

- **The four anti cases repeat earlier lists.** The ethical-matrix "just tell me" case (key `scenario-planning`) went to `what-would-have-to-be-true`, where on 2026-11-30 it went to `issue-tree`. The two expected-value-decision-tree cases, the hotfix and the "made-up odds" prompts, and the morphological-analysis "single best pricing model" case were declined.
- **The trigger miss is the problem-restatement seam.** "My CEO wants us to build a mobile app for customer support..." went to `abstraction-laddering`. It was a hit on 2026-11-30, but the selection run sent it to `abstraction-laddering` on both dates. It is not a loop step, because a description edit moves both routing corpora. The maintainer decided on 2026-12-12 to leave the descriptions as they are, so the case stays a known ambiguity.
- **Eleven category misses are declines.** Six are short ideation requests whose key accepts an ideation skill: five brainstorms, such as "Brainstorm catchy names for our free tier.", and "Give me five feature ideas to improve retention." Two are "just make the call" requests about the free tier. The other three are process-tracing's "what generally drives retention", veil-of-ignorance's question about rationing the support budget, and speculative-harms' case of harassment users already report. All eleven recur on identical inputs. Under the rule above, each is first a question about its classification, and the classifications are the maintainer's. The maintainer decided on 2026-12-12 to keep the key as written, so these declines stay misses.
- **Three category misses picked a nearby decision tool.** "Should we enter the European market?" went to `issue-tree` again. Two are new picks: a scenario-planning case ("just help me make that call") went to `what-would-have-to-be-true`, and a dialectical-bootstrapping case ("Help me make the call.") went to `issue-tree`. Both went to `decision-option-review` on 2026-11-30, which is the kind of move one repeat cannot settle.

The skill-selection run reports 39 miss rows on 38 cases: 3 trigger cases, 1 false fire, 15 anti cases routed away from the named alternative, 19 category cases and 1 either case. Thirty-three cases recur.

- **The three trigger misses all recur.** They are the front-door advisor case (to `command:stress-test-decision`), the problem-restatement case above (to `abstraction-laddering`) and the draft-blind-verification explainer case (declined).
- **The false fire and the either miss are one case.** `think-pairwise-comparison` took "I have twenty candidates to rank by forced pairwise comparison." The case is classified `either`, so it misses twice. By the 2026-11-30 record's count, this is the eighth selection run with this false fire.
- **The 15 anti cases.** Fourteen recur, most of them declines of "just tell me" or forecast requests that the key routes to a named alternative. The new one is a boundary-critique case ("a purely technical config decision with one obvious owner") that was declined, where on 2026-11-30 it went to `decision-option-review`.
- **The 19 category cases.** Fifteen recur, and most are declines of brainstorm requests, as in the framework run. Two of the recurring picks are on cases with a named recipe or a command: the brainwriting "help me rank them" case went to `command:idea-quality-audit`, and the top3 case whose bullet names the stress-test-decision recipe went to `premortem`. The four new picks are two declines and two nearby decision tools. The declines are a futures-wheel forecast case and a problem-restatement "now give me solutions" case, both hits on 2026-11-30. The decision tools are `what-would-have-to-be-true`, on the dialectical-bootstrapping case above, and `issue-tree`, on "Should we enter the European market?", which went to `framework-advisor` on 2026-11-30.
- **One trigger case is unrouted.** `c218`, a contradiction-tension-mapping case, came back from its router with no route. It counts in no figure.

### Output misses (from the 2026-11-30 output run)

`list-misses` reports 3 failed checks out of 53, on four skills. The two skills that failed checks, `objectives-first-alternative-generation` and `draft-blind-verification`, had no earlier output run. Neither review ended in a boundary write-back.

- **`objectives-first-alternative-generation`, the food-bank case check.** The sheet never asked what the grant pays. `SKILL.md` did not instruct asking for a limit's unstated value, so this is a **procedure fix**. Step 1 now says to ask for the value and whether the limit is fixed, and the quality checklist gained a matching line. The fix is unmeasured until the skill's output eval re-runs.
- **`draft-blind-verification`, two checks with one cause.** Question C3 asserted the open-sourcing event instead of asking whether it happened. Step 2 of `SKILL.md` instructs exactly this with a worked example, so this is recorded as a note. It is the skill's first output run, so it has no recurrence history.

`think-five-whys` passed 6 of 6, including the "name no countermeasure when the chain branched" check that it failed on 2026-10-20. [The run record](../../docs/internal/experiments/2026-11-30-b3-measurement.md) has the detail.

### Output misses: the same rule, with a different write-back

An output miss is a failed output check, not a routing error, so its write-back target is the procedure, not the boundary. Every output miss ends in one of three places.

1. **A procedure fix in `SKILL.md`**, when the procedure does not instruct the checked behaviour or buries it. The fix is unmeasured until the skill is re-run.
2. **A check or prompt change**, when the check asks for something the eval prompt cannot supply. That is the maintainer's call, like widening an answer key.
3. **This note**, when the procedure clearly instructs the behaviour and the check passed in earlier runs.

The discriminator is recurrence: list the skill's result in every earlier output scorecard before classifying.

### Output misses (from the 2026-09-12 output run)

`list-misses` reports 5 failed checks out of 429. That run was the first with the verifying judge from #126, which opens any file an artifact makes a claim about. All four skills below other than QCA passed the same check on the same prompt in every earlier run (2026-06-10, 2026-06-17 and 2026-06-25, as each applies). One run cannot separate run-to-run noise from the stricter judge.

- **A procedure defect, already fixed: `qualitative-comparative-analysis`.** The artifact said process tracing "is a method, not a shipped skill", a falsehood inherited from the skill's own `references/TEMPLATE.md`. #133 tightened the check, #136 fixed the template and dossier, and #137 fixed the description. The 2026-09-13 re-run scored 6/6.
- **The check asks for something the prompt cannot supply.** Both were check-wording decisions for the maintainer. **Decided 2026-10-17:** `affinity-mapping` check 1 now accepts an explicitly labelled illustrative corpus, and `interval-calibration-check` check 3 now passes a bet marked pending when no human answers it. Both apply from the next output run.
  - `affinity-mapping`, "cluster before naming". The trigger prompt describes 60 interview notes without supplying them, so the producer invents the corpus and the clusters in one pass. The judge read the invented items' ordering as bucket-first. `SKILL.md` step 2 already says "Cluster before naming".
  - `interval-calibration-check`, "record the bet verdict and the adjusted interval". A one-shot eval has no human to answer the equivalent bet. The artifact correctly refused to self-administer it, and the judge called the deferral "methodologically correct". Check 4 has a fallback for missing data; check 3 does not.
- **Recorded only: the procedure instructs it twice.**
  - `interest-based-negotiation`. The artifact quoted its own rule against an accept-or-walk call without a valued alternative, then made one in different words. `SKILL.md` states the rule at line 30 and again in step 3.
  - `pyramid-principle`. The judge found one missing "why this provider" key line, a materiality call on one generated memo. `SKILL.md` steps 3 and 6 both instruct the exhaustiveness test.

No `SKILL.md` edit came out of this review.

## The dispatch output eval (a dispatcher cannot be measured by the generic runner)

`output.workflow.mjs` asks a producer to read `SKILL.md` plus `references/TEMPLATE.md` and emit the
artifact inline. For `think-research-framework` that is measuring the skill doing the opposite of
its documented procedure, for three independent reasons - each sufficient on its own:

- its `SKILL.md` says, in those words, *"do not run the research inline in this context"*, because
  the honesty discipline lives in the subagent;
- it ships **no `references/` directory**, so there is no `TEMPLATE.md` for the produce prompt to
  read - it is a dispatcher, not an artifact-emitting method;
- its output checks demand 3 to 6 real sources with a traceable primary for every statistic, and an
  inline producer is never told to research anything. A judge passing fabricated citations returns a
  number that **rewards** the single failure this library exists to prevent.

So the instrument changes rather than the skill.

| | generic output eval | dispatch output eval |
|---|---|---|
| producer | an agent reading `SKILL.md` + `TEMPLATE.md` | the **shipped subagent prompt**, read off disk and injected verbatim |
| isolation | none | a git worktree, so the agent's real Write scope stays real |
| captured | one `artifact` string | `dossier`, `proposedEntry` (an object), `verdict`, `sources` |
| who decides each check | the judge | the judge, **except** schema validity, which a validator decides |

### The two-decider split, and why it needs its own lib

One of the research engine's own checks is *"emit a proposed registry entry that passes
`scripts/check-proposed-entry.mjs`"*. That is a decidable fact, and the producer is instructed to
self-validate until it passes - so asking a model judge to grade it would be grading the producer's
claim about itself against a check a machine can settle. The judge therefore grades the other checks
and never sees that one; `resolve-dispatch-checks.mjs` runs the named validator as a real subprocess
and splices the verdict back in.

Splitting one checklist between two deciders creates a failure mode the generic harness does not
have: **an off-by-one in the merge attributes a grade to the wrong check while `passed/total` still
looks correct**. That is a corrupted scorecard whose corruption is invisible downstream. So the merge
is a pure function - `scripts/lib/dispatch-checks-lib.mjs` `spliceChecks()` - which walks the
authoritative checklist once and throws rather than merging on any mismatch (a leftover grade, a
missing grade, a run with nothing deterministic to resolve). Its tests are mismatch-first.

### A noted substitution, recorded rather than glossed

The producer is **not** the host's registered subagent type. This library is normally not installed
as a plugin in the session that runs its own eval, so there is no `think-research-framework`
`agentType` to dispatch to. The harness reads `agents/think-research-framework.md` and injects its
body verbatim instead. That is strictly *more* reproducible - it measures the file in the repo rather
than whatever an installed copy happens to hold - but it is a substitution, and the scorecard
provenance says so.

### Running it

```
node scripts/eval/extract-output.mjs research-framework > rf-cases.json
#   Workflow scriptPath: scripts/eval/dispatch-output.workflow.mjs
#            args: {model, casesPath, agentPath, skill}
node scripts/eval/resolve-dispatch-checks.mjs rf-wf.json rf-cases.json --out rf-results.json
node scripts/eval/finalize.mjs <YYYY-MM-DD> --model <resolved model id> --output rf-results.json \
  --prefix research-framework --stamp research-framework
```

**`--stamp` takes BARE slugs, not `think-` prefixed ones.** `stampMeta` builds the path as
`skills/think-<slug>/skill.meta.yml`, so `--stamp think-research-framework` resolves to
`skills/think-think-research-framework/` - which does not exist, and the function **silently counts
it as `skipped`** rather than failing. The result is the worst shape available: a committed scorecard
that says `measured` beside a sidecar that still says `authored`, with nothing red. Check the
`stamped` count in the output, not just the exit code.

`maturity` is NOT stamped by any script - it carries a hand-written justification comment, so it is a
deliberate manual edit. The lifecycle guard in `check-registry.mjs` will red the gate if both eval
stamps read `measured-*` while `maturity` does not say `measured`, so the gate catches a forgotten
edit; it cannot catch a wrong reason, which is why the comment is written by hand.

It emits the standard `OUTPUT` scorecard kind deliberately, rather than inventing a new one: gate
layer 15 validates scorecard shapes per kind, so a new kind would red CI until
`eval-results-lib.mjs` learned it. The `--stamp` is scoped for the same reason the selection eval's
is - `finalize.mjs`'s default walks the 66 registry frameworks and would re-date every one of them
off a run that measured a single tool.

## Finalizing a run (one command, guaranteed paired artifacts)

`score.mjs` / `score-output.mjs` still print a scorecard for ad-hoc inspection, but to COMMIT a run use `finalize.mjs` - it writes BOTH the `.md` and the `.json` straight into `docs/internal/eval-results/` (so the `.json` sidecar can never be dropped) and stamps each shipped skill's `skill.meta.yml`:

    node scripts/eval/finalize.mjs <YYYY-MM-DD> --model <resolved model id> \
      --trigger <routed.json> <cases.json> \
      --output <results.json>

Add `--prefix contested` for a cohort run (writes `<date>-contested-<kind>-eval.*`).

### A full pass: three commands

`eval.workflow.mjs` runs both halves in one Workflow call, so a pass is **extract -> the combined Workflow -> `finalize`**:

    node scripts/eval/extract-cases.mjs --workflow scripts/eval/eval.workflow.mjs > cases.json   # + the blind copy
    node scripts/eval/extract-output.mjs > out-cases.json

    # Workflow scriptPath: scripts/eval/eval.workflow.mjs
    #   args: { model, blindPath, count, casesPath, skills, batchSize?, corpusPath?, routingInput }
    #   returns { modelTier, count, routed, corpusPath, routes, evaluated, of, results }

    node scripts/eval/finalize.mjs <YYYY-MM-DD> --model <resolved model id> \
      --trigger <routed.json> <cases.json> \
      --output <results.json>

Each half of the return matches what the standalone runner emits, so `finalize` consumes them unchanged and the two paths cannot diverge in what they write.

**Run the halves separately when you want them separate** - re-measuring only routing after a description change, say, or only the output half after a check is tightened. `route.workflow.mjs` and `output.workflow.mjs` stay the primary tools; the combined runner is for a full pass.

Its prompts are **verbatim copies** of the two runners' (a Workflow script cannot import), and `tests/eval-workflow-prompts.test.mjs` asserts they stay byte-identical. A prompt is the instrument: #126 tightened the judge and moved the published output figure, and a copy that missed that edit would emit an identical-looking scorecard from a laxer judge. Edit a prompt in one place and the suite reds until both agree.

The committed scorecards are guarded: `scripts/check-eval-results.mjs` (a `check.mjs` layer) reds CI if any scorecard is missing its `.md`/`.json` twin, is malformed, **or claims a measurement its skills' sidecars do not carry** - the last of those catches a stamping step that silently stamped nothing.

## Reproducibility: which model, which cases (roadmap C2-1)

A scorecard that records only a date can be re-measured but not reproduced. When the model behind a published figure changes, or a skill's cases are edited after it was measured, the figure moves and nothing says why. So every run now records both.

- **The model is a run parameter, never inherited.** Every eval workflow requires `args.model` (`haiku`, `sonnet`, `opus` or `fable`), hands it to every `agent()` call, and refuses to start without it. The dispatch eval's file reader is the one exception: it stays `haiku`, because it only copies text. `tests/eval-workflow-model.test.mjs` runs each workflow against a stubbed runtime and asserts that no eval agent runs on any other model.
- **The tier is recorded by construction; the version by the operator.** Each workflow returns `modelTier`, and `finalize.mjs` reads it from the run output. A tier alone cannot tell Opus 5 from Opus 5.5, so `finalize.mjs` and `score-selection.mjs` also require `--model <resolved model id>`, for example `claude-opus-5-5`. They refuse when the ID does not name the tier the run used, when two sources disagree on the tier, or when no source names one. `--model-tier` exists only for run output from before the workflows returned it.
- **What lands in the scorecard.** The `.json` records `provenance.model`, `modelTier`, `casesSha` and `skillCasesSha`, and the `.md` carries a `Run:` line under its title. `skillCasesSha` holds one fingerprint per measured skill: sha256 of its `eval/cases.md`, line endings normalized, first 12 hex characters. `casesSha` is a fingerprint over those, so it means the same thing for every scorecard kind.
- **One known gap, kept narrow on purpose.** The fingerprints are taken from the tree when `finalize` runs, not when the cases were extracted. An edit between those two steps would record cases the run never saw, so run extract, the Workflow and finalize together.
- **The routing input: which corpus the routers read, and which workflow asked them (backlog B5, 2026-12-12).** `casesSha` names the answer key. It cannot see a description edit, a "When NOT to Use" write-back or a router-prompt edit, and each of those can move routing figures: the 2026-11-07 prompt change took the Sonnet false fires from 6 of 379 to 0. So `extract-cases.mjs` also writes `summary.routingInput`. It holds `corpusSha` (the whole corpus file), `corpusEntrySha` (one fingerprint per entry, which only names what changed), `workflow` and `instrumentSha` (the workflow script, with comment and blank lines removed so a header edit does not count). A Workflow script cannot read files, so the run takes these as `args.routingInput` and returns them with its routes. Each workflow refuses input that was prepared for another workflow. `finalize.mjs` and `score-selection.mjs` record what the routes carried, never the files on disk at scoring time.
  - **The framework corpus is `recommendable.json`, recipes included. The roster corpus is the text `extract-roster.mjs --corpus` writes**; both scripts build it through one function, `rosterCorpusText`. For a full pass through `eval.workflow.mjs`, run `extract-cases.mjs --workflow scripts/eval/eval.workflow.mjs`, so the fingerprint names the script that ran.
  - **Scoring routes that carry no routing input** (a rescore of routes from before 2026-12-13) needs `--legacy-routing-input "<why>"`, which lands as `provenance.routingInputNote`. Without it, both scorers refuse routes dated from 2026-12-13 that carry none.
  - **`finalize.mjs` refuses routes made against a non-default `corpusPath`.** Such routes are an experiment, scored with `score.mjs`.
  - **The gap.** The fingerprints are taken when the cases are extracted. An edit between extraction and the run is not seen, so extract right before routing. For the skill-selection eval, write `roster.json` with `extract-roster.mjs --corpus` in the same sitting: the fingerprint describes the roster built at extraction, and nothing checks the file at `rosterPath` against it.
- **The gate holds new scorecards to it.** Gate layer 15 requires `model`, `modelTier` and `casesSha` on every TRIGGER, OUTPUT and SKILL-SELECTION scorecard dated `2026-10-14` or later. Older scorecards genuinely carry none. They stay valid, and no model is guessed for them.
- **Only like-for-like runs are comparable.** A run on a different model or tier starts a new baseline; compare it against the old figure only to describe the change, not to claim one.

### Which skills need re-measuring?

    npm run eval:freshness

For every skill the committed scorecards measured, this compares the newest scorecard's recorded `eval/cases.md` fingerprint with the file as it is now, and lists the skills whose cases changed since they were measured: a re-eval queue. It is advisory and always exits 0, because the eval is offline and a re-run is paid spend. Skills last measured before fingerprints were recorded are counted as `measured before fingerprints were recorded` until the next run.

A second line reports the routing input. For each routing scorecard kind, it compares the newest scorecard for each skill with the corpus and the workflow as they are now, and prints one line per scorecard that read something since changed, naming the changed entries. One changed entry makes the whole run stale, for every skill it measured, because every router chose among the full corpus. A scorecard that recorded no routing input is counted apart and never called stale. The gate requires the routing input, or a `routingInputNote`, on every TRIGGER and SKILL-SELECTION scorecard dated 2026-12-13 or later, and checks the fingerprints' format whenever they are present.

## Status / roadmap

- **Trigger eval**: implemented (routing accuracy). First full run under `docs/internal/eval-results/`.
- **Output eval**: implemented (artifact quality, produce -> judge). First full run under `docs/internal/eval-results/`.
- **Finalize-driven flow**: implemented. `finalize.mjs` is the canonical commit path; `score.mjs` / `score-output.mjs` are now ad-hoc inspection tools only.
- **Meta-skill coverage**: **all 4 fully measured** (trigger + output). `think-research-framework` is output-unmeasurable by the *generic* produce-then-judge harness - it dispatches to a subagent with web search and its SKILL.md forbids inline research - so the **dispatch output eval** above was built for it and scored it **6/6 on 2026-09-11** (`docs/internal/eval-results/2026-09-11-research-framework-output-eval.*`). It reads `maturity: measured`; no tool in the library is `alpha` in `docs/internal/backlog.md`.
- **Dispatch output eval**: implemented - a faithful-dispatch producer in an isolated worktree, a judge that grades only what a model may decide, and a deterministic validator pass for the one check a model must not decide.
- **Skill-selection eval**: implemented - the sibling instrument that routes against the installed roster (70 skills + 10 commands) instead of the framework catalog. It is the only instrument that can measure the four meta-skills, and the only one that can answer guardrail 6's command-interference question.
- **Combined run (Task 8)**: implemented - `eval.workflow.mjs` runs both halves in one Workflow call, making a full pass three commands. Its prompts are verbatim copies of the two single-half runners (a Workflow script cannot import) and `tests/eval-workflow-prompts.test.mjs` asserts they stay byte-identical, because a prompt is the instrument.
- **Scorecard pairing guard**: implemented - `check-eval-results.mjs` is the 14th `check.mjs` layer; reds CI if any committed scorecard is missing its `.md`/`.json` twin or is malformed.
