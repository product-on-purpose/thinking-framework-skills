---
title: Robust Decision Making
slug: robust-decision-making
generated_status: true
---

<!-- STATUS:GENERATED (gen-site.mjs from frameworks/registry.mjs) - do not edit between these markers -->
<!-- /STATUS:GENERATED -->

## What it is

Robust Decision Making (RDM) is a decision-support method from the RAND Corporation, developed by Robert Lempert, Steven Popper, Steven Bankes, David Groves and colleagues. It is built for deep uncertainty, where the parties cannot agree on a model of the system or on probabilities for the futures. The method does not ask which future is most likely. It asks which strategy holds up across many plausible futures, and under which conditions a favored strategy fails.

Lempert, Groves, Popper and Bankes (2006, *Management Science* 52(4): 514-528) set out the method as an iterative loop. Their abstract describes three moves: propose candidate robust strategies, identify the clusters of futures in which those strategies are vulnerable, and weigh the trade-offs of hedging against those vulnerabilities. The clusters can then be read as narrative scenarios. Lempert's 2019 chapter in *Decision Making under Deep Uncertainty* (Marchau, Walker, Bloemen and Popper, eds., Springer, open access) lists five steps, which this run read through the fetch tool:

1. **Frame the decision.** Stakeholders define the objectives, the actions, the uncertainties and the relationships among them, often in a matrix the chapter calls XLRM. The verifier read the open-access chapter whole and found that step 1 expands the letters as exogenous uncertainties, policy levers, relationships and measures of performance; the engine's fetch summary had not shown this.
2. **Evaluate strategies across many futures.** A simulation model is run over a large set of plausible futures for each candidate strategy, which produces a database of runs.
3. **Find the vulnerabilities.** Visualization and "scenario discovery" algorithms find the conditions that separate the futures where a strategy succeeds from those where it fails.
4. **Compare trade-offs.** Strategies are compared with absolute measures and with relative measures such as regret.
5. **Craft more robust strategies.** These are often adaptive, with near-term actions, signposts and contingent actions. The loop then repeats, often back to framing.

The durable move inverts the usual order between scenarios and strategy. Lempert (2013, *Climatic Change* 117(4): 627-646) describes scenarios as concise summaries of the futures in which a proposed policy would fail to meet its goals. In his account the scenarios emerge from a process that begins with a proposed policy and seeks the conditions under which it fails. In scenario planning the worlds are built first and the strategy is tested against them afterward. In RDM the strategy comes first, and the decision-relevant scenario is the region of the futures that breaks it. RAND's 2013 research brief "Making Good Decisions Without Predictions" (RB9701) describes this as running the analysis "backward", from the plans under consideration to the futures that decide their success.

The method is computational as practised. The RAND brief says RDM runs models many hundreds to thousands of times. The 2019 chapter, as summarized by the fetch tool, does not describe any form of RDM without simulation. It says the cost of building system models puts RDM out of reach for many decision makers, and it calls for research on an "RDM-lite" built on expert elicitation and participatory modeling. That is a research need, not an existing practice.

## When it helps / when it misleads

It helps in four situations.

- **One strategy is already favored and the planner needs a harder screen than a test against a few pre-built worlds.** Starting from the strategy points the search at the conditions that matter for this choice, not at the uncertainties that make the most striking stories.
- **The parties disagree about probabilities.** RDM does not need agreement on how likely each future is before the analysis starts. The 2019 chapter, as summarized, says the method allows several views on likelihood.
- **A simulation model of the system exists or can be built.** Then the vulnerability search is systematic: thousands of runs and a statistical description of the failure region, not a judgment about which futures might be bad.
- **The answer needs to be adaptive.** The output is a strategy with signposts and contingent actions, not a one-time pick.

It misleads or wastes effort in five cases.

- **No model exists and none will be built.** The inversion depends on a space of futures to search. A single reasoner who imagines the failure conditions without a model is running a premortem or a scenario test, not RDM's vulnerability analysis, and calling it RDM borrows the authority of the computational method.
- **The futures are not enumerable.** Like `think-minimax-regret`, the method needs the uncertain factors and their ranges stated. If the factors cannot be named, the search has no space to run over.
- **Robustness is treated as free.** Bartholomew and Kwakkel (2020, *Environmental Modelling and Software* 127: 104699) compared variants of the method on a standard test problem. In search-result text, the more robustness the search phase considered, the lower the performance in any single reference future. This run did not read that paper, so the finding carries no weight in the grade, but the trade-off it describes is the method's own step 4.
- **The analysis settings are treated as neutral.** Hall et al. (2012) ran RDM and info-gap analysis, two robustness methods, on the same climate-policy problem. They reached similar but not identical recommendations, and differed in how they order the analysis and treat losses and gains. The choice of method and its settings is part of the answer and should be stated.
- **The planner wants a forecast.** RDM, like scenario planning, does not say which future will arrive.

## What the evidence says

**Governing tier: C (conceptually plausible, under-tested) for the single-reasoner move.** RDM as a computational method has a substantial applied literature, which could support P for that form at most. No study compares decisions made with and without RDM's vulnerability search on an independent measure of decision quality. The single-reasoner form an agent would run, a vulnerability search with no model, was not found by this run as a documented practice. One model-less application exists, Popper (2019), an RDM application to a portfolio planning problem, but it is by a method co-developer, has no outcome measure and was read at abstract level only, so it does not clear P (see the sources list). The maintainer kept C on 2026-12-04.

**The two controlled studies this run read test components, not the move.** Both share an author with the method, Robert Lempert.

- Gong et al. (2017, *Environmental Modelling and Software* 91: 135-155) asked participants to recommend a fisheries-management strategy with several objectives under significant uncertainty. A decision-support tool presented uncertainty either as scenarios or as a forecast. The abstract, read first-hand on RAND's publication page, says the two groups explored the options similarly but chose differently. Participants in the Scenario Condition chose robust strategies, those that performed well across the full range of uncertainties, significantly more often. The authors attribute the difference largely to more attention to worst-case futures. The manipulated factor is how uncertainty was presented, not whether the participant searched for a strategy's failure conditions. The outcome is robust-strategy choice, which is RDM's own success criterion, not an independent measure of decision quality. The abstract gives no sample size, and the full text was not read.
- Parker, Srinivasan, Lempert and Berry (2015, *Technological Forecasting and Social Change* 91: 64-77) evaluated the output of scenario discovery with two behavioral experiments and structured interviews of decision makers. The abstract, read on RAND's publication page through the fetch tool, reports a user preference for more accurate scenarios, and for simpler ones mainly when the rotated input parameters were conceptually similar. Experts found qualitative scenarios easier to understand and most useful for scoping, and found quantitative scenarios more informative for trade-offs and choice. The outcomes are preferences and perceived usefulness, not decision quality.
- Lempert's 2019 chapter, as summarized by the fetch tool, cites both studies as laboratory evaluations, together with Budescu et al. (2013) and a field item (Groves et al. 2008), and says much more evaluation work is needed (verifier, from the open-access chapter).

**The rest of the literature is method development, demonstration and comparison.** Lempert et al. (2006) demonstrate the method on near-term pollution-control strategies. Groves and Lempert (2007, *Global Environmental Change* 17(1): 73-85) introduce scenario discovery; this run confirmed its record and did not read its abstract. Hall et al. (2012, *Risk Analysis* 32(10): 1657-1672) compare RDM with info-gap analysis on one problem; the abstract, read through CrossRef, reports similar but not identical recommendations. These show that the method is coherent and that its outputs depend on its settings. They do not show that it improves decisions.

**Reviews favor it without measuring it.** Dittrich, Wreford and Moran (2016, *Ecological Economics* 122: 79-89) surveyed decision methods for climate adaptation. The abstract, read on RePEc through the fetch tool, concludes that RDM offers the most potential for adaptation appraisal because it can be applied with various degrees of complexity. That is the one consideration in this run that points toward P, since it suggests lighter forms exist. The abstract does not name a form without a model, and Lempert's own 2019 chapter treats a light form as a research need. The survey judges potential, not measured outcomes, so it does not raise the grade.

**No agent evidence was found.** A search for language-model work on RDM or scenario discovery found frameworks that simulate stakeholder discourse or use "scenario discovery" to mean finding a model's own failure cases. None tests an agent running RDM's vulnerability search.

**Split and transfer.** The honest read is "P at most for computational RDM as practised, C for the single-reasoner move". Under the conservative rule the governing tier is the lower half, C. The controlled evidence is on human subjects, is co-authored by the method's originator, measures components on the method's own criterion, and is transferred to any agent use. This is the closest call in the row: the computational form's applied record is real, and Dittrich et al. point to lighter applications. The grade would move to P if an independent, published application of the vulnerability search without a simulation model, with an outcome measure, were found, or if a controlled study tested the move itself. One model-less application exists, Popper (2019), but it is by a method co-developer, has no outcome measure and was read at abstract level only, so it does not clear P. The maintainer kept C on 2026-12-04.

## Why it is or is not a skill here

**Verdict: Fold into `think-scenario-planning`. The preliminary row is reproduced.**

**The fold is already applied.** The scenario-planning skill carries step 8 of its Instructions, an optional strategy-first vulnerability scan. It starts from one candidate strategy, searches each world for the conditions under which it fails, adapts the strategy and checks it again. Its dossier lists Gong et al. (2017) as a second controlled study and credits RDM for step 8. Both landed on 2026-10-20 in PR #207 (scenario planning gains an optional vulnerability-scan step), under wave-4 decision D7 (the fold-enrichment queue), as `CHANGELOG.md` and `docs/internal/backlog.md` record. The preliminary row still calls both of them candidates, which is stale.

The test maps each working part of RDM to the shipped skill text that already carries it.

| Working part | Where the library already carries it | Overlap |
|---|---|---|
| Many plausible futures, no single forecast, no probabilities required | `think-scenario-planning`: a set of divergent worlds, framed as structured speculation and never ranked by likelihood | High |
| Start from a candidate strategy and search for the conditions under which it fails | `think-scenario-planning` step 8 | High, but searched inside pre-built worlds (see below) |
| Robust moves across all futures | `think-scenario-planning` step 7: robust moves, one-world bets and uncovered gaps | High |
| Signposts and contingent actions for an adaptive strategy | `think-scenario-planning` step 9: signal watch-list and options to keep open; `think-premortem` step 5: tripwires, mitigations and kill criteria | High |
| Regret as a robustness measure in the trade-off step | `think-minimax-regret`: a regret matrix over un-probabilized states, whose dossier already cites Lempert et al. (2006) as RDM's use of the criterion | High on this item |
| Load-bearing assumptions and how they could break (from Assumption-Based Planning, which RDM draws on) | `think-what-would-have-to-be-true`: conditions, load-bearing marks, tests and killer conditions | Medium |
| Thousands of simulation runs and statistical scenario discovery over the failure region | No shipped skill | None, and it is not a single-reasoner thinking move |

Every part a single reasoner can run is already carried, and the shared mechanism with `think-scenario-planning` alone is far above the 20 percent ceiling. The one residue no skill carries is the computational search, which is exploratory modeling, not a thinking method an agent can run in one context. The method is not a Build.

**What step 8 does not carry.** Step 8 searches inside four worlds that were built first, on two axes chosen for the strategic question in general. RDM's inversion lets the failure search define the scenario: the decision-relevant scenario is the combination of uncertain factors that breaks this strategy. With no model, an agent cannot search the factor space systematically, so the gap is real but small, and it does not justify a separate skill.

**Why scenario planning is the home, despite its premortem wall.** Scenario planning's "When NOT to Use" says it is "not failure-anchored" and routes an imagined single failure to `think-premortem`. RDM's vulnerability search is failure-anchored, so the wall needs an answer. The answer is that RDM searches for failure conditions in the external futures the planner does not control, across a set of futures, and returns a strategy that is robust across them. A premortem imagines one failure of one plan and generates causes of every kind, internal ones included. Step 8 sits after the scenario set exists and keeps the external, multi-future frame, so it does not cross the wall.

**The runner-up homes, and why each loses.**

- **`think-premortem`** carries the failure anchor and the conversion into tripwires and kill criteria. It lacks the set of external futures and the robustness test across them, which are the parts RDM shares with scenario planning.
- **`think-what-would-have-to-be-true`** carries Assumption-Based Planning's load-bearing conditions, which the 2019 chapter names as one of RDM's sources. It works on one option's conditions and has no space of futures to search.
- **`think-minimax-regret`** carries one of RDM's robustness measures. It is a choice rule over a fixed matrix, not a vulnerability search, and its own "When NOT to Use" excludes futures that cannot be enumerated.

**What a fold would still add to `think-scenario-planning`.** Step 8 could say that, when the favored strategy fails in a combination of factor values that none of the four worlds captures, that combination is named as an extra vulnerability scenario. The scenario-planning template could also give the scan's result a slot, since `references/TEMPLATE.md` has none today.

## Lineage and who to read

- **Lempert, Popper and Bankes (2003), *Shaping the Next One Hundred Years* (RAND MR-1626-RPC).** The book-length origin of the method. This run did not read it.
- **Lempert, Groves, Popper and Bankes (2006), *Management Science* 52(4): 514-528.** The general statement of the method and its iterative loop.
- **Groves and Lempert (2007), *Global Environmental Change* 17(1): 73-85.** The introduction of scenario discovery, the statistical search for the failure region.
- **Lempert (2013), *Climatic Change* 117(4): 627-646.** Read this for the inversion: scenarios as summaries of the futures in which a proposed policy fails.
- **Lempert (2019), "Robust Decision Making (RDM)", chapter 2 of Marchau, Walker, Bloemen and Popper (eds.), *Decision Making under Deep Uncertainty: From Theory to Practice*, Springer, pp. 23-51, open access.** The current statement of the five steps, the sources RDM draws on, and the call for more evaluation.
- **Popper (2019), "Robust decision making and scenario discovery in the absence of formal models", *Futures & Foresight Science* 1(3-4): e22, doi 10.1002/ffo2.22.** Found by the verifier, not by this run. Popper is one of the method's four developers. The CrossRef abstract describes a model-less RDM application to a portfolio planning problem, which tests candidate actions against different explicit statements of causal relationships. It was read at abstract level only, and it reports no measure of decision quality.
- **James A. Dewar (2002), *Assumption-Based Planning: A Tool for Reducing Avoidable Surprises*, Cambridge University Press.** The earlier RAND method of load-bearing assumptions, signposts, hedging and shaping actions, which RDM draws on. This run saw it only through search-result text and Cambridge's catalogue.
- **Gong et al. (2017) and Parker et al. (2015).** The two laboratory evaluations, read at abstract level.

Robust Decision Making is one method in the wider field of decision making under deep uncertainty (DMDU). The 2019 volume and Hall et al. (2012) treat info-gap analysis, dynamic adaptive policy pathways and others as separate methods in that field. The field's name is therefore not an alias of this method.

## Sources and how each was read

Every page this run marks as read first-hand was read through the fetch tool, which returns a model summary of the page rather than its raw text. No sentence in this dossier is quoted from a source. Quotation marks around single terms ("backward", "RDM-lite", "scenario discovery") mark the sources' own terms as the fetch-tool summaries reported them. The phrase "not failure-anchored" is quoted from the shipped scenario-planning skill, read directly.

| # | Source | What it measured or states | How this run read it | Grade of the line |
|---|---|---|---|---|
| 1 | Lempert, Groves, Popper and Bankes (2006), *Management Science* 52(4): 514-528, doi 10.1287/mnsc.1050.0472 | The method: candidate strategies, vulnerable clusters of futures, hedging trade-offs; a pollution-control demonstration | CrossRef record and abstract, through the fetch tool | Foundational, demonstration (P for the computational form) |
| 2 | Lempert (2013), *Climatic Change* 117(4): 627-646, doi 10.1007/s10584-012-0574-6 | Scenarios as summaries of the futures in which a proposed policy fails; the process begins with a policy | Abstract on RePEc, through the fetch tool | Conceptual |
| 3 | Lempert (2019), chapter 2 of *Decision Making under Deep Uncertainty*, Springer, pp. 23-51, doi 10.1007/978-3-030-05252-2_2 | Five steps; draws on Assumption-Based Planning and scenario analysis; no form without simulation; evaluation needed; cites Gong et al. and Parker et al. | The whole Springer page, through the fetch tool in two parts; the second part was endnotes, references and rights metadata, which give the page range | Review by the originator |
| 4 | RAND (2013), research brief RB9701, "Making Good Decisions Without Predictions" | The analysis runs "backward" from plans; models are run hundreds to thousands of times | Page through the fetch tool | Practitioner brief |
| 5 | Gong, Lempert, Parker, Mayer, Fischbach, Sisco, Mao, Krantz and Kunreuther (2017), *Environmental Modelling and Software* 91: 135-155, doi 10.1016/j.envsoft.2017.02.002 | Scenario against Forecast presentation; more robust-strategy choices in the Scenario Condition, attributed to attention to worst cases | CrossRef record (no retraction or correction); abstract on RAND's page, through the fetch tool; full text not read | Controlled study of a component, on the method's own criterion; co-authored by the originator |
| 6 | Parker, Srinivasan, Lempert and Berry (2015), *Technological Forecasting and Social Change* 91: 64-77, doi 10.1016/j.techfore.2014.01.010 | Two experiments and interviews on scenario-discovery output; preference and perceived usefulness | CrossRef record (no retraction or correction); abstract on RAND's page, through the fetch tool | Controlled study of an output's acceptability, not of decisions |
| 7 | Groves and Lempert (2007), *Global Environmental Change* 17(1): 73-85, doi 10.1016/j.gloenvcha.2006.11.006 | Introduces scenario discovery | CrossRef record only; no abstract | Foundational; not used for the grade |
| 8 | Hall, Lempert, Keller, Hackbarth, Mijere and McInerney (2012), *Risk Analysis* 32(10): 1657-1672, doi 10.1111/j.1539-6924.2012.01802.x | RDM and info-gap on one climate-policy problem; similar but not identical recommendations | CrossRef abstract, through the fetch tool | Method comparison |
| 9 | Dittrich, Wreford and Moran (2016), *Ecological Economics* 122: 79-89, doi 10.1016/j.ecolecon.2015.12.006 | Survey of adaptation methods; RDM has the most potential because it scales in complexity | Abstract on RePEc, through the fetch tool; CrossRef record | Review of potential, not of outcomes |
| 10 | Dewar (2002), *Assumption-Based Planning*, Cambridge University Press | Load-bearing assumptions, signposts, hedging and shaping actions | Search-result text and catalogue entries only | Lineage; not used for the grade |
| 11 | Bartholomew and Kwakkel (2020), *Environmental Modelling and Software* 127: 104699 | Robustness considered in the search phase lowers performance in single reference futures | Search-result text only | Not used for the grade |

## Numeric claims self-check

- Volume, issue and page numbers for sources 1, 2, 3, 5, 6, 7, 8 and 9: CrossRef records or publisher pages, read through the fetch tool.
- "Hundreds to thousands" of model runs: RAND brief RB9701 (2013), read through the fetch tool.
- Five steps: Lempert (2019), section 2.3, read through the fetch tool.
- Two experiments: Parker et al. (2015), abstract.
- Pages 23-51 for source 3: the chapter's rights metadata on the Springer page, read through the fetch tool. The editors' names came from search-result text.
- 104699 (article number): Bartholomew and Kwakkel (2020), search-result text only, flagged.
- MR-1626-RPC and 2003: Lempert, Popper and Bankes, *Shaping the Next One Hundred Years*, a lineage reference this run did not check; flagged, no weight in the grade.
- PR #207 and the date 2026-10-20: `CHANGELOG.md` and `docs/internal/backlog.md` in this repository.
- 20 percent overlap ceiling: the library's own selection bar, "about a fifth" in `docs/contributing.md` and "roughly 20 percent" in `agents/think-research-framework.md`, not a research figure.

No effect size, sample size or percentage from any study appears in this dossier, because none was read first-hand. Gong et al.'s sample size in particular is unknown to this run.

## What this run could not reach

- The full texts of Gong et al. (2017) and Parker et al. (2015), so their sample sizes, tasks in detail and effect sizes are unknown here. A Columbia University project page that may describe the Gong study refused the connection on a certificate error.
- Nothing more in Lempert's 2019 chapter: the second half of the page was endnotes and references. Its early-application endnotes, as summarized, are all computational. The references list Kwakkel et al. (2016), a comparison of RDM with dynamic adaptive policy pathways, which this run did not read.
- Kalra, Hallegatte, Lempert et al. (2014), *Agreeing on Robust Decisions* (World Bank WPS 6906). The copy on PreventionWeb returned HTTP 403.
- Lempert, Popper and Bankes (2003), Dewar (2002) and Bartholomew and Kwakkel (2020) beyond search-result text.
- Any controlled test of the vulnerability search as a single-reasoner procedure, in people or in agents. None was found.
- Any documented application of RDM without a simulation model. This run found none. The verifier found Popper (2019), a model-less application by a method co-developer, read at abstract level only, with no outcome measure.
