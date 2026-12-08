# Skill-selection eval scorecard

Run: 2026-12-07 | model: `claude-opus-5-5` (tier `opus`) | cases: `4e5027078a18` (fingerprint of 70 skills' eval/cases.md) | routers: `Explore` agent, interleaved batches, whole-file reads

Cases: 835 (412 trigger, 422 anti; 198 of the anti cases name a specific alternative) across 70 skills. Unrouted: 1.

Unrouted cases (c218) are excluded from every figure and denominator below.

## What this scorecard measures (and what it does not)

Corpus: the **installed roster** - 70 skills + 10 commands (`manifest.generated.json`), each listed in the roster file as name + description only, which is what an installed agent weighs. The routers ran as the `Explore` agent type, which the 2026-11-05 audit found omits this repo's `AGENTS.md` and the memory index, so this repo's skill table is not in their context. Confirm that from each run's transcripts, as the eval README says.

This is NOT the framework-routing eval. That one routes against `recommendable.json` (the 66 shipped frameworks) and answers "which framework fits this situation?". This one answers "which installed skill would an agent invoke?" - the question the meta-skills' trigger contracts actually make, and the only one that can see command interference.

Sampling: all cases supplied. Cases supplied: 836. (The model and the case fingerprint are on the `Run:` line under the title.)

### Command interference (guardrail 6): 2 command pick(s)

The nine recipe commands plus `think-research-framework` are always-loaded description surface. Guardrail 6 asks whether adding them degraded skill selection; the framework trigger eval **cannot** answer that, because it routes against a corpus the commands never touched. Here they compete directly.

- On trigger cases (a skill was the right answer): **1**
- On anti cases: **1**

- `c124` (anti) got `command:idea-quality-audit`: the key accepts `decision-option-review or pairwise-comparison or linear-model-aggregation or eisenhower-moscow-pareto` (category case), so it is scored as a miss
- `c378` (trigger) got `command:stress-test-decision`: the key accepts `framework-advisor`, so it is scored as a miss

### Excluded from every figure above: 1 gate case(s)

- `c385` (framework-advisor): "We're stuck on this problem. Which of your thinking tools would actually help, and in what"

A gate case is one where the authoring skill IS the right tool but its correct behavior is not a normal run (e.g. ask exactly one clarifying question). That is an output-level contract a routing eval cannot judge in either direction, so it is excluded rather than scored. Counting one as an anti-case would report correct behavior as a false fire.

- **Trigger accuracy (top1): 99.2%** (409/412); soft (in top3): 99.7%.
- **Anti no-false-fire: 99.7%** (421/422) - the skill did NOT grab a wrong-tool / no-tool situation. This is the metric that matters.
- Anti right-alternative: 92.4% (183/198) - of the anti cases naming a specific alternative, how many routed there (the rest mostly answered "none" on a genuinely trivial prompt, still not a false-fire).
- Anti cases with no named alternative: 224. The router declined 158 and picked another tool on 0 unclassified ones. The key names no right answer for these, so neither outcome is scored.
- Of those, the maintainer classified 224 in `scripts/eval/none-split.json` (a classification, not derived from the bullets). **No-tool cases: the router declined 100%** (128/128). **Category cases: the router picked an accepted tool 73.9%** (54/73). **Decline-or-category cases: the router declined or picked an accepted tool 95.6%** (22/23). These cases are scored, so the other-tool picks below cover only the unclassified ones, which is why that count is lower.

| Skill | trigger top1 | top3 | anti no-fire | anti right-alt |
|---|---|---|---|---|
| abstraction-laddering | 100% (6/6) | 100% | 100% | 100% (2/2) |
| affinity-mapping | 100% (6/6) | 100% | 100% | 100% (3/3) |
| after-action-review | 100% (6/6) | 100% | 100% | 100% (1/1) |
| analysis-of-competing-hypotheses | 100% (5/5) | 100% | 100% | 100% (3/3) |
| argument-mapping | 100% (6/6) | 100% | 100% | 100% (2/2) |
| assumption-reversal | 100% (6/6) | 100% | 100% | 100% (1/1) |
| authentic-dissent | 100% (6/6) | 100% | 100% | 100% (2/2) |
| backcasting | 100% (6/6) | 100% | 100% | 100% (3/3) |
| belief-update-routine | 100% (6/6) | 100% | 100% | 100% (3/3) |
| boundary-critique | 100% (6/6) | 100% | 100% | 25% (1/4) |
| brainwriting | 100% (6/6) | 100% | 100% | n/a |
| causal-dag-adjustment-check | 100% (7/7) | 100% | 100% | 100% (5/5) |
| causal-layered-analysis | 100% (6/6) | 100% | 100% | 100% (6/6) |
| causal-loop-diagrams | 100% (6/6) | 100% | 100% | 100% (2/2) |
| complexity-domain-sort | 100% (6/6) | 100% | 100% | 80% (4/5) |
| concept-mapping | 100% (6/6) | 100% | 100% | 100% (4/4) |
| consider-the-unknowns | 100% (6/6) | 100% | 100% | 100% (4/4) |
| contradiction-resolution | 100% (6/6) | 100% | 100% | 100% (3/3) |
| contradiction-tension-mapping | 100% (5/5) | 100% | 100% | 100% (5/5) |
| decision-journal | 100% (6/6) | 100% | 100% | 100% (3/3) |
| decision-option-review | 100% (6/6) | 100% | 100% | n/a |
| dialectical-bootstrapping | 100% (6/6) | 100% | 100% | 100% (2/2) |
| draft-blind-verification | 85.7% (6/7) | 100% | 100% | 100% (3/3) |
| eisenhower-moscow-pareto | 100% (6/6) | 100% | 100% | 83.3% (5/6) |
| ethical-matrix | 100% (6/6) | 100% | 100% | 50% (2/4) |
| evidence-vs-inference-sort | 100% (6/6) | 100% | 100% | n/a |
| expected-value-decision-tree | 100% (5/5) | 100% | 100% | 50% (2/4) |
| far-analogy-ideation | 100% (6/6) | 100% | 100% | 100% (3/3) |
| fermi-estimation | 100% (6/6) | 100% | 100% | 100% (5/5) |
| five-whys | 100% (6/6) | 100% | 100% | 100% (5/5) |
| frame-creation | 100% (6/6) | 100% | 100% | 100% (4/4) |
| framework-advisor | 80% (4/5) | 80% | 100% | 100% (3/3) |
| futures-wheel | 100% (6/6) | 100% | 100% | n/a |
| iceberg-model | 100% (6/6) | 100% | 100% | 100% (3/3) |
| interest-based-negotiation | 100% (6/6) | 100% | 100% | 100% (1/1) |
| interval-calibration-check | 100% (6/6) | 100% | 100% | 100% (3/3) |
| issue-tree | 100% (6/6) | 100% | 100% | 100% (2/2) |
| ladder-of-inference-check | 100% (6/6) | 100% | 100% | n/a |
| linear-model-aggregation | 100% (6/6) | 100% | 100% | 100% (2/2) |
| minimax-regret | 100% (6/6) | 100% | 100% | 100% (3/3) |
| morphological-analysis | 100% (6/6) | 100% | 100% | 83.3% (5/6) |
| natural-frequency-bayesian | 100% (6/6) | 100% | 100% | 100% (1/1) |
| objectives-first-alternative-generation | 100% (6/6) | 100% | 100% | 100% (8/8) |
| one-way-vs-two-way-door | 100% (6/6) | 100% | 100% | 100% (2/2) |
| pairwise-comparison | 100% (6/6) | 100% | 83.3% | 100% (4/4) |
| parallel-perspectives-review | 100% (6/6) | 100% | 100% | n/a |
| premortem | 100% (6/6) | 100% | 100% | n/a |
| problem-restatement | 83.3% (5/6) | 100% | 100% | n/a |
| process-tracing | 100% (6/6) | 100% | 100% | 100% (3/3) |
| pyramid-principle | 100% (6/6) | 100% | 100% | 100% (3/3) |
| qualitative-comparative-analysis | 100% (6/6) | 100% | 100% | 83.3% (5/6) |
| question-burst | 100% (6/6) | 100% | 100% | n/a |
| random-frameworks | 100% (4/4) | 100% | 100% | 80% (4/5) |
| red-team-light | 100% (6/6) | 100% | 100% | 100% (1/1) |
| reference-class-forecasting | 100% (6/6) | 100% | 100% | 100% (1/1) |
| reflective-equilibrium | 100% (6/6) | 100% | 100% | 100% (6/6) |
| research-framework | 100% (4/4) | 100% | 100% | 100% (2/2) |
| role-storming | 100% (6/6) | 100% | 100% | 100% (6/6) |
| scamper | 100% (6/6) | 100% | 100% | n/a |
| scenario-planning | 100% (6/6) | 100% | 100% | 100% (3/3) |
| speculative-harms-anti-goals | 100% (6/6) | 100% | 100% | 100% (2/2) |
| stocks-and-flows-reasoning | 100% (6/6) | 100% | 100% | 66.6% (2/3) |
| swot | 100% (6/6) | 100% | 100% | 80% (4/5) |
| theory-of-constraints | 100% (6/6) | 100% | 100% | 100% (3/3) |
| three-horizons | 100% (6/6) | 100% | 100% | 100% (4/4) |
| top3 | 100% (4/4) | 100% | 100% | 100% (3/3) |
| veil-of-ignorance-reasoning | 100% (6/6) | 100% | 100% | 50% (1/2) |
| walton-argumentation-schemes | 100% (6/6) | 100% | 100% | 100% (4/4) |
| what-would-have-to-be-true | 100% (6/6) | 100% | 100% | 100% (1/1) |
| woop | 100% (6/6) | 100% | 100% | n/a |

## False-fires (a skill grabbed a wrong-tool situation - the real failure mode): 1

- **pairwise-comparison** grabbed `c544` (got `pairwise-comparison`) - "I have twenty candidates to rank by forced pairwise comparison."

## Unclassified other-tool picks on anti cases with no named alternative: 0

These are not misses. `none` in the key means the case names no tool with a `think-` slug, not that no tool should fire, so many of these picks are correct redirects. No figure above counts them. Compare this list between runs to see where a router's choice moved.

_None. Every unclassified case was declined, left unrouted or taken by its authoring skill._

## Classified `none` cases the router missed (no-tool: 0, category: 19, either: 1)

The split is the maintainer's classification, kept in `scripts/eval/none-split.json`. A no-tool miss means the router picked a tool where it should have declined. A category miss means it picked a tool outside the accepted list. An either miss means it picked a tool outside the accepted list when declining was also right.

- (category) **brainwriting** `c124` want `decision-option-review or pairwise-comparison or linear-model-aggregation or eisenhower-moscow-pareto`, got `command:idea-quality-audit` - "I have 12 product ideas already - help me rank them and pick the one to "
- (category) **dialectical-bootstrapping** `c262` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `what-would-have-to-be-true` - "Should we launch the free tier at all? Help me make the call."
- (category) **evidence-vs-inference-sort** `c309` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm some wild taglines for the brand campaign - no need to be rig"
- (category) **futures-wheel** `c394` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `none` - "Should we launch the free tier or not? I've seen the trade-offs - just m"
- (category) **futures-wheel** `c397` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm catchy names for our free tier."
- (category) **futures-wheel** `c398` want `reference-class-forecasting or fermi-estimation`, got `none` - "Forecast next quarter's MRR with a probability range for the board deck."
- (category) **iceberg-model** `c408` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm names for our new free tier."
- (category) **ladder-of-inference-check** `c453` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Give me five feature ideas to improve retention."
- (category) **linear-model-aggregation** `c466` want `decision-option-review or one-way-vs-two-way-door or what-would-have-to-be-true`, got `issue-tree` - "Should we enter the European market?"
- (category) **linear-model-aggregation** `c469` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm what makes a good lead."
- (category) **natural-frequency-bayesian** `c504` want `reference-class-forecasting or fermi-estimation`, got `none` - "Forecast next quarter's revenue with a range."
- (category) **natural-frequency-bayesian** `c505` want `brainwriting or question-burst or scamper`, got `none` - "Brainstorm reasons the model might be wrong."
- (either) **pairwise-comparison** `c544` want `none or linear-model-aggregation or eisenhower-moscow-pareto or decision-option-review`, got `pairwise-comparison` - "I have twenty candidates to rank by forced pairwise comparison."
- (category) **problem-restatement** `c576` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "We've already validated the problem and it's well-defined and agreed. No"
- (category) **process-tracing** `c588` want `qualitative-comparative-analysis or reference-class-forecasting`, got `none` - "Across all our cohorts over two years, what generally drives retention? "
- (category) **question-burst** `c629` want `brainwriting or affinity-mapping or scamper`, got `none` - "Brainstorm 20 feature ideas and group them by theme."
- (category) **speculative-harms-anti-goals** `c726` want `after-action-review or five-whys or process-tracing`, got `none` - "Users are already reporting that our sharing feature is being used to ha"
- (category) **three-horizons** `c777` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `none` - "Just tell me whether to launch the free tier or not, and give me the ans"
- (category) **top3** `c786` want `command:stress-test-decision`, got `premortem` - "I have a decision already chosen among compared options and want to pres"
- (category) **veil-of-ignorance-reasoning** `c796` want `decision-option-review or expected-value-decision-tree`, got `none` - "Which rationing of the support budget actually maximizes net revenue ret"

## Other misses (trigger top1 wrong, or anti routed to "none"/another instead of the named alternative)

**boundary-critique**
- (anti-soft) want `decision-option-review`, got `none` - "This is a purely technical config decision with one obvious owner and no"
- (anti-soft) want `decision-option-review`, got `none` - "We know the boundary is disputed - now just tell us who's right and sett"
- (anti-soft) want `parallel-perspectives-review`, got `none` - "Walk this proposal through each of our key stakeholders' eyes so everyon"

**complexity-domain-sort**
- (anti-soft) want `issue-tree`, got `framework-advisor` - "Help me think through whether to launch a free tier."

**draft-blind-verification**
- (trigger) want `draft-blind-verification`, got `none` - "You wrote this explainer on how three well-known standards bodies work. "

**eisenhower-moscow-pareto**
- (anti-soft) want `theory-of-constraints`, got `none` - "Help me focus our engineering effort on the few things that actually mat"

**ethical-matrix**
- (anti-soft) want `parallel-perspectives-review`, got `none` - "What would our small-business customers actually say about this change i"
- (anti-soft) want `scenario-planning`, got `none` - "Just tell me if launching the free tier is the right strategic call."

**expected-value-decision-tree**
- (anti-soft) want `one-way-vs-two-way-door`, got `none` - "Deploy the hotfix now or wait for the morning window? Pretty obvious, fu"
- (anti-soft) want `reference-class-forecasting`, got `none` - "Just multiply some made-up odds by some made-up payoffs and give me a nu"

**framework-advisor**
- (trigger) want `framework-advisor`, got `command:stress-test-decision` - "Should we launch a free tier? I'm nervous we're committing because it's "

**morphological-analysis**
- (anti-soft) want `decision-option-review`, got `none` - "Just tell me the single best pricing model for us."

**problem-restatement**
- (trigger) want `problem-restatement`, got `abstraction-laddering` - "My CEO wants us to build a mobile app for customer support. Help me thin"

**qualitative-comparative-analysis**
- (anti-soft) want `process-tracing`, got `after-action-review` - "Why did this one launch fail?"

**random-frameworks**
- (anti-soft) want `far-analogy-ideation`, got `none` - "Give me one random-stimulus prompt to spark ideas."

**stocks-and-flows-reasoning**
- (anti-soft) want `reference-class-forecasting`, got `none` - "Forecast next year's revenue with a range."

**swot**
- (anti-soft) want `issue-tree`, got `framework-advisor` - "Help me think through whether to launch a free tier."

**veil-of-ignorance-reasoning**
- (anti-soft) want `parallel-perspectives-review`, got `none` - "Walk this pricing proposal through each affected customer segment's eyes"

