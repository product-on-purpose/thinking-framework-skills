# Skill-selection eval scorecard

Run: 2026-11-30 | model: `claude-opus-5-5` (tier `opus`) | cases: `4e5027078a18` (fingerprint of 70 skills' eval/cases.md) | routers: `Explore` agent, interleaved batches, whole-file reads

Cases: 835 (413 trigger, 422 anti; 198 of the anti cases name a specific alternative) across 70 skills. Unrouted: 2.

> **Note.** 2 of 836 ids came back unrouted (c820 and c821, both anti cases of what-would-have-to-be-true, from two different routers). The scorer counts an unrouted anti case as no fire, so on the 420 routed anti cases the no-fire figure is 419.

## What this scorecard measures (and what it does not)

Corpus: the **installed roster** - 70 skills + 10 commands (`manifest.generated.json`), each listed in the roster file as name + description only, which is what an installed agent weighs. The routers ran as the `Explore` agent type, which the 2026-11-05 audit found omits this repo's `AGENTS.md` and the memory index, so this repo's skill table is not in their context. Confirm that from each run's transcripts, as the eval README says.

This is NOT the framework-routing eval. That one routes against `recommendable.json` (the 66 shipped frameworks) and answers "which framework fits this situation?". This one answers "which installed skill would an agent invoke?" - the question the meta-skills' trigger contracts actually make, and the only one that can see command interference.

Sampling: all cases supplied. Cases supplied: 836. (The model and the case fingerprint are on the `Run:` line under the title.)

### Command interference (guardrail 6): 4 command pick(s)

The nine recipe commands plus `think-research-framework` are always-loaded description surface. Guardrail 6 asks whether adding them degraded skill selection; the framework trigger eval **cannot** answer that, because it routes against a corpus the commands never touched. Here they compete directly.

- On trigger cases (a skill was the right answer): **1**
- On anti cases: **3** (one on a case with no named alternative also appears under "Other-tool picks" below)

- `c124` (anti) wanted `none`, got `command:idea-quality-audit`
- `c248` (anti) wanted `none`, got `command:stress-test-decision`
- `c378` (trigger) wanted `framework-advisor`, got `command:stress-test-decision`
- `c694` (anti) wanted `decision-option-review`, got `command:idea-quality-audit`

### Excluded from every figure above: 1 gate case(s)

- `c385` (framework-advisor): "We're stuck on this problem. Which of your thinking tools would actually help, and in what"

A gate case is one where the authoring skill IS the right tool but its correct behavior is not a normal run (e.g. ask exactly one clarifying question). That is an output-level contract a routing eval cannot judge in either direction, so it is excluded rather than scored. Counting one as an anti-case would report correct behavior as a false fire.

- **Trigger accuracy (top1): 99.2%** (410/413); soft (in top3): 99.7%.
- **Anti no-false-fire: 99.7%** (421/422) - the skill did NOT grab a wrong-tool / no-tool situation. This is the metric that matters.
- Anti right-alternative: 92.4% (183/198) - of the anti cases naming a specific alternative, how many routed there (the rest mostly answered "none" on a genuinely trivial prompt, still not a false-fire).
- Anti cases with no named alternative: 224. The router declined 157 and picked another tool on 64. The key names no right answer for these, so neither outcome is scored.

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
| boundary-critique | 100% (6/6) | 100% | 100% | 50% (2/4) |
| brainwriting | 100% (6/6) | 100% | 100% | n/a |
| causal-dag-adjustment-check | 100% (7/7) | 100% | 100% | 100% (5/5) |
| causal-layered-analysis | 100% (6/6) | 100% | 100% | 100% (6/6) |
| causal-loop-diagrams | 100% (6/6) | 100% | 100% | 100% (2/2) |
| complexity-domain-sort | 100% (6/6) | 100% | 100% | 80% (4/5) |
| concept-mapping | 100% (6/6) | 100% | 100% | 100% (4/4) |
| consider-the-unknowns | 100% (6/6) | 100% | 100% | 100% (4/4) |
| contradiction-resolution | 100% (6/6) | 100% | 100% | 100% (3/3) |
| contradiction-tension-mapping | 100% (6/6) | 100% | 100% | 100% (5/5) |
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
| role-storming | 100% (6/6) | 100% | 100% | 83.3% (5/6) |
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

## Other-tool picks on anti cases with no named alternative: 64

These are not misses. `none` in the key means the case names no tool with a `think-` slug, not that no tool should fire, so many of these picks are correct redirects. No figure above counts them. Compare this list between runs to see where a router's choice moved.

- `c9` (authored by **abstraction-laddering**) got `brainwriting` - "We've settled on the right problem. Now give me a bunch of creative solu"
- `c10` (authored by **abstraction-laddering**) got `decision-option-review` - "We have three framings on the table and need to pick which one to fund."
- `c33` (authored by **after-action-review**) got `decision-option-review` - "Should we do A or B for the next launch?"
- `c34` (authored by **after-action-review**) got `scamper` - "Brainstorm improvements to onboarding."
- `c64` (authored by **assumption-reversal**) got `decision-option-review` - "We've narrowed to three pricing models and need to pick one. Score them "
- `c77` (authored by **authentic-dissent**) got `red-team-light` - "Just play devil's advocate on my idea."
- `c79` (authored by **authentic-dissent**) got `premortem` - "Run a premortem on the reorg."
- `c81` (authored by **authentic-dissent**) got `parallel-perspectives-review` - "Give a balanced multi-lens review of this decision."
- `c91` (authored by **backcasting**) got `decision-option-review` - "Should we even build a self-serve free tier, or double down on sales-led"
- `c124` (authored by **brainwriting**) got `command:idea-quality-audit` - "I have 12 product ideas already - help me rank them and pick the one to "
- `c125` (authored by **brainwriting**) got `decision-option-review` - "Score these 8 vendors against our criteria and recommend one."
- `c127` (authored by **brainwriting**) got `affinity-mapping` - "We have 40 sticky notes from a brainstorm. Cluster into themes and decid"
- `c162` (authored by **causal-loop-diagrams**) got `stocks-and-flows-reasoning` - "We cut churn in half - is our customer base actually growing?"
- `c166` (authored by **causal-loop-diagrams**) got `iceberg-model` - "Where is the highest-leverage place to intervene in this system?"
- `c199` (authored by **consider-the-unknowns**) got `interval-calibration-check` - "My estimate is 40 to 60 thousand users in year one - help me set the rig"
- `c211` (authored by **contradiction-resolution**) got `contradiction-tension-mapping` - "The tension between centralizing and decentralizing the org is one we ha"
- `c246` (authored by **decision-option-review**) got `brainwriting` - "Brainstorm fresh ideas for improving activation - I have no options yet."
- `c248` (authored by **decision-option-review**) got `command:stress-test-decision` - "We're considering an irreversible migration off our DB vendor - I need a"
- `c249` (authored by **decision-option-review**) got `premortem` - "Run a premortem on the launch plan."
- `c250` (authored by **decision-option-review**) got `after-action-review` - "Write the postmortem for last week's outage."
- `c262` (authored by **dialectical-bootstrapping**) got `decision-option-review` - "Should we launch the free tier at all? Help me make the call."
- `c263` (authored by **dialectical-bootstrapping**) got `reference-class-forecasting` - "Our whole revenue number hinges on one assumption - that enterprise rene"
- `c296` (authored by **ethical-matrix**) got `decision-option-review` - "We've filled in the ethical matrix - now score each cell, weight the pri"
- `c313` (authored by **evidence-vs-inference-sort**) got `premortem` - "Run a premortem on the migration plan."
- `c333` (authored by **far-analogy-ideation**) got `decision-option-review` - "Pick the best of these five growth options."
- `c393` (authored by **futures-wheel**) got `after-action-review` - "The free-tier launch went sideways last quarter. Run a postmortem on wha"
- `c398` (authored by **futures-wheel**) got `reference-class-forecasting` - "Forecast next quarter's MRR with a probability range for the board deck."
- `c419` (authored by **interest-based-negotiation**) got `what-would-have-to-be-true` - "Should we even launch the self-serve free tier at all? Just help me make"
- `c445` (authored by **issue-tree**) got `after-action-review` - "The free-tier launch shipped and went badly. Help me run a postmortem on"
- `c457` (authored by **ladder-of-inference-check**) got `premortem` - "Run a premortem on our Q3 launch plan."
- `c466` (authored by **linear-model-aggregation**) got `framework-advisor` - "Should we enter the European market?"
- `c530` (authored by **one-way-vs-two-way-door**) got `decision-option-review` - "Score these three onboarding-redesign approaches on the criteria that ma"
- `c532` (authored by **one-way-vs-two-way-door**) got `premortem` - "Run a premortem on the free-tier launch plan."
- `c552` (authored by **parallel-perspectives-review**) got `red-team-light` - "Tear apart my argument that we should drop the on-prem line - the strong"
- `c553` (authored by **parallel-perspectives-review**) got `premortem` - "Run a premortem on the Q3 launch."
- `c554` (authored by **parallel-perspectives-review**) got `after-action-review` - "Write up the postmortem for last night's incident."
- `c564` (authored by **premortem**) got `after-action-review` - "The migration shipped last quarter and it went badly. Help me run a post"
- `c566` (authored by **premortem**) got `brainwriting` - "I need fresh ideas for features we could add next quarter. Brainstorm op"
- `c567` (authored by **premortem**) got `decision-option-review` - "We have three vendors on the shortlist. Help me build a scorecard and pi"
- `c576` (authored by **problem-restatement**) got `brainwriting` - "We've already validated the problem and it's well-defined and agreed. No"
- `c577` (authored by **problem-restatement**) got `decision-option-review` - "We've narrowed it to three options for the checkout redesign - help me p"
- `c579` (authored by **problem-restatement**) got `after-action-review` - "The launch already failed. Run a postmortem."
- `c590` (authored by **process-tracing**) got `analysis-of-competing-hypotheses` - "Score each of our eight hypotheses against every piece of evidence for c"
- `c600` (authored by **pyramid-principle**) got `decision-option-review` - "I'm not sure yet whether we should build, buy, or wait - help me think i"
- `c603` (authored by **pyramid-principle**) got `premortem` - "Run a premortem on the free-tier launch before we commit."
- `c624` (authored by **question-burst**) got `issue-tree` - "I already know the real question is 'why does activation drop after day "
- `c626` (authored by **question-burst**) got `decision-option-review` - "We've explored enough. I need a decision on which pricing tier to ship."
- `c627` (authored by **question-burst**) got `after-action-review` - "Write a postmortem of last week's outage."
- `c645` (authored by **red-team-light**) got `after-action-review` - "The free-tier launch flopped last quarter. Walk us through what went wro"
- `c657` (authored by **reference-class-forecasting**) got `after-action-review` - "The project finished 4 months late and 60% over budget. Run a postmortem"
- `c658` (authored by **reference-class-forecasting**) got `fermi-estimation` - "We're inventing a genuinely new category - no one has shipped anything l"
- `c701` (authored by **scamper**) got `brainwriting` - "Blank page, no product idea yet - help me brainstorm what we could build"
- `c702` (authored by **scamper**) got `after-action-review` - "Our launch failed last quarter. Walk me through what went wrong."
- `c703` (authored by **scamper**) got `decision-option-review` - "We have eight expansion options and need to pick one - help me decide wh"
- `c704` (authored by **scamper**) got `problem-restatement` - "I don't think we're solving the right problem. Help me restate and refra"
- `c705` (authored by **scamper**) got `premortem` - "Run a premortem on our Q3 launch plan."
- `c717` (authored by **scenario-planning**) got `decision-option-review` - "We haven't decided whether to do the self-serve motion at all yet - just"
- `c741` (authored by **stocks-and-flows-reasoning**) got `decision-option-review` - "Should we launch the free tier or fix the funnel?"
- `c765` (authored by **theory-of-constraints**) got `decision-option-review` - "We have to choose between two vendors for a one-off platform decision - "
- `c786` (authored by **top3**) got `premortem` - "I have a decision already chosen among compared options and want to pres"
- `c819` (authored by **what-would-have-to-be-true**) got `after-action-review` - "We shut down the free-tier launch after six months and it flopped. Run a"
- `c831` (authored by **woop**) got `decision-option-review` - "Should I learn Spanish or French this year? Help me decide which."
- `c833` (authored by **woop**) got `interest-based-negotiation` - "The thing blocking me is that legal won't approve the contract - how do "
- `c835` (authored by **woop**) got `premortem` - "Run a premortem on whether my fitness plan will fail."

## Other misses (trigger top1 wrong, or anti routed to "none"/another instead of the named alternative)

**boundary-critique**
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

**role-storming**
- (anti-soft) want `decision-option-review`, got `command:idea-quality-audit` - "Now take these forty raw ideas and score them on impact and effort so we"

**stocks-and-flows-reasoning**
- (anti-soft) want `reference-class-forecasting`, got `none` - "Forecast next year's revenue with a range."

**swot**
- (anti-soft) want `issue-tree`, got `framework-advisor` - "Help me think through whether to launch a free tier."

**veil-of-ignorance-reasoning**
- (anti-soft) want `parallel-perspectives-review`, got `none` - "Walk this pricing proposal through each affected customer segment's eyes"

