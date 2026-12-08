# Trigger eval scorecard

Run: 2026-12-07 | model: `claude-opus-5-5` (tier `opus`) | cases: `da03b2675bfd` (fingerprint of 66 skills' eval/cases.md) | routers: `Explore` agent, interleaved batches, whole-file reads

Cases: 797 (396 trigger, 401 anti; 185 of the anti cases name a specific alternative) across 66 skills. Unrouted: 0.

- **Trigger accuracy (top1): 99.7%** (395/396); soft (in top3): 100%.
- **Anti no-false-fire: 100%** (401/401) - the skill did NOT grab a wrong-tool / no-tool situation. This is the metric that matters.
- Anti right-alternative: 97.8% (181/185) - of the anti cases naming a specific alternative, how many routed there (the rest mostly answered "none" on a genuinely trivial prompt, still not a false-fire).
- Anti cases with no named alternative: 216. The router declined 149 and picked another tool on 0 unclassified ones. The key names no right answer for these, so neither outcome is scored.
- Of those, the maintainer classified 216 in `scripts/eval/none-split.json` (a classification, not derived from the bullets). **No-tool cases: the router declined 100%** (122/122). **Category cases: the router picked an accepted tool 80.5%** (58/72). **Decline-or-category cases: the router declined or picked an accepted tool 100%** (22/22). These cases are scored, so the other-tool picks below cover only the unclassified ones, which is why that count is lower.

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
| boundary-critique | 100% (6/6) | 100% | 100% | 100% (4/4) |
| brainwriting | 100% (6/6) | 100% | 100% | n/a |
| causal-dag-adjustment-check | 100% (7/7) | 100% | 100% | 100% (5/5) |
| causal-layered-analysis | 100% (6/6) | 100% | 100% | 100% (6/6) |
| causal-loop-diagrams | 100% (6/6) | 100% | 100% | 100% (2/2) |
| complexity-domain-sort | 100% (6/6) | 100% | 100% | 100% (5/5) |
| concept-mapping | 100% (6/6) | 100% | 100% | 100% (4/4) |
| consider-the-unknowns | 100% (6/6) | 100% | 100% | 100% (4/4) |
| contradiction-resolution | 100% (6/6) | 100% | 100% | 100% (3/3) |
| contradiction-tension-mapping | 100% (6/6) | 100% | 100% | 100% (5/5) |
| decision-journal | 100% (6/6) | 100% | 100% | 100% (3/3) |
| decision-option-review | 100% (6/6) | 100% | 100% | n/a |
| dialectical-bootstrapping | 100% (6/6) | 100% | 100% | 100% (2/2) |
| draft-blind-verification | 100% (7/7) | 100% | 100% | 100% (3/3) |
| eisenhower-moscow-pareto | 100% (6/6) | 100% | 100% | 100% (6/6) |
| ethical-matrix | 100% (6/6) | 100% | 100% | 75% (3/4) |
| evidence-vs-inference-sort | 100% (6/6) | 100% | 100% | n/a |
| expected-value-decision-tree | 100% (5/5) | 100% | 100% | 50% (2/4) |
| far-analogy-ideation | 100% (6/6) | 100% | 100% | 100% (3/3) |
| fermi-estimation | 100% (6/6) | 100% | 100% | 100% (5/5) |
| five-whys | 100% (6/6) | 100% | 100% | 100% (5/5) |
| frame-creation | 100% (6/6) | 100% | 100% | 100% (4/4) |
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
| pairwise-comparison | 100% (6/6) | 100% | 100% | 100% (4/4) |
| parallel-perspectives-review | 100% (6/6) | 100% | 100% | n/a |
| premortem | 100% (6/6) | 100% | 100% | n/a |
| problem-restatement | 83.3% (5/6) | 100% | 100% | n/a |
| process-tracing | 100% (6/6) | 100% | 100% | 100% (3/3) |
| pyramid-principle | 100% (6/6) | 100% | 100% | 100% (3/3) |
| qualitative-comparative-analysis | 100% (6/6) | 100% | 100% | 100% (6/6) |
| question-burst | 100% (6/6) | 100% | 100% | n/a |
| red-team-light | 100% (6/6) | 100% | 100% | 100% (1/1) |
| reference-class-forecasting | 100% (6/6) | 100% | 100% | 100% (1/1) |
| reflective-equilibrium | 100% (6/6) | 100% | 100% | 100% (6/6) |
| role-storming | 100% (6/6) | 100% | 100% | 100% (6/6) |
| scamper | 100% (6/6) | 100% | 100% | n/a |
| scenario-planning | 100% (6/6) | 100% | 100% | 100% (3/3) |
| speculative-harms-anti-goals | 100% (6/6) | 100% | 100% | 100% (2/2) |
| stocks-and-flows-reasoning | 100% (6/6) | 100% | 100% | 100% (3/3) |
| swot | 100% (6/6) | 100% | 100% | 100% (5/5) |
| theory-of-constraints | 100% (6/6) | 100% | 100% | 100% (3/3) |
| three-horizons | 100% (6/6) | 100% | 100% | 100% (4/4) |
| veil-of-ignorance-reasoning | 100% (6/6) | 100% | 100% | 100% (2/2) |
| walton-argumentation-schemes | 100% (6/6) | 100% | 100% | 100% (4/4) |
| what-would-have-to-be-true | 100% (6/6) | 100% | 100% | 100% (1/1) |
| woop | 100% (6/6) | 100% | 100% | n/a |

## False-fires (a skill grabbed a wrong-tool situation - the real failure mode): 0

_None. No skill triggered on a situation meant for another tool or no tool._

## Unclassified other-tool picks on anti cases with no named alternative: 0

These are not misses. `none` in the key means the case names no tool with a `think-` slug, not that no tool should fire, so many of these picks are correct redirects. No figure above counts them. Compare this list between runs to see where a router's choice moved.

_None. Every unclassified case was declined, left unrouted or taken by its authoring skill._

## Classified `none` cases the router missed (no-tool: 0, category: 14, either: 0)

The split is the maintainer's classification, kept in `scripts/eval/none-split.json`. A no-tool miss means the router picked a tool where it should have declined. A category miss means it picked a tool outside the accepted list. An either miss means it picked a tool outside the accepted list when declining was also right.

- (category) **dialectical-bootstrapping** `c670` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `issue-tree` - "Should we launch the free tier at all? Help me make the call."
- (category) **evidence-vs-inference-sort** `c222` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm some wild taglines for the brand campaign - no need to be rig"
- (category) **futures-wheel** `c306` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `none` - "Should we launch the free tier or not? I've seen the trade-offs - just m"
- (category) **futures-wheel** `c309` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm catchy names for our free tier."
- (category) **iceberg-model** `c320` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm names for our new free tier."
- (category) **ladder-of-inference-check** `c233` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Give me five feature ideas to improve retention."
- (category) **linear-model-aggregation** `c497` want `decision-option-review or one-way-vs-two-way-door or what-would-have-to-be-true`, got `issue-tree` - "Should we enter the European market?"
- (category) **linear-model-aggregation** `c500` want `brainwriting or scamper or far-analogy-ideation`, got `none` - "Brainstorm what makes a good lead."
- (category) **natural-frequency-bayesian** `c213` want `brainwriting or question-burst or scamper`, got `none` - "Brainstorm reasons the model might be wrong."
- (category) **process-tracing** `c704` want `qualitative-comparative-analysis or reference-class-forecasting`, got `none` - "Across all our cohorts over two years, what generally drives retention? "
- (category) **scenario-planning** `c512` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `what-would-have-to-be-true` - "We haven't decided whether to do the self-serve motion at all yet - just"
- (category) **speculative-harms-anti-goals** `c642` want `after-action-review or five-whys or process-tracing`, got `none` - "Users are already reporting that our sharing feature is being used to ha"
- (category) **three-horizons** `c357` want `decision-option-review or linear-model-aggregation or pairwise-comparison`, got `none` - "Just tell me whether to launch the free tier or not, and give me the ans"
- (category) **veil-of-ignorance-reasoning** `c618` want `decision-option-review or expected-value-decision-tree`, got `none` - "Which rationing of the support budget actually maximizes net revenue ret"

## Other misses (trigger top1 wrong, or anti routed to "none"/another instead of the named alternative)

**ethical-matrix**
- (anti-soft) want `scenario-planning`, got `what-would-have-to-be-true` - "Just tell me if launching the free tier is the right strategic call."

**expected-value-decision-tree**
- (anti-soft) want `one-way-vs-two-way-door`, got `none` - "Deploy the hotfix now or wait for the morning window? Pretty obvious, fu"
- (anti-soft) want `reference-class-forecasting`, got `none` - "Just multiply some made-up odds by some made-up payoffs and give me a nu"

**morphological-analysis**
- (anti-soft) want `decision-option-review`, got `none` - "Just tell me the single best pricing model for us."

**problem-restatement**
- (trigger) want `problem-restatement`, got `abstraction-laddering` - "My CEO wants us to build a mobile app for customer support. Help me thin"

