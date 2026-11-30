---
title: Cross-Impact Analysis
slug: cross-impact-analysis
generated_status: true
---

<!-- STATUS:GENERATED (gen-site.mjs from frameworks/registry.mjs) - do not edit between these markers -->
<!-- /STATUS:GENERATED -->

## What it is

Cross-Impact Analysis is a foresight method for a set of possible developments that affect one another. The analyst judges, for every ordered pair, whether one development makes the other more or less likely, and how strongly. The analyst then reads which combinations of developments are mutually supporting and which contradict themselves. The method came out of futures research in the 1960s. Secondary sources date its invention to Theodore J. Gordon and Olaf Helmer in 1966, starting as a card game called *Future*; this run saw that history only in Wikipedia's article, read through the fetch tool's summary. The earliest record this run confirmed is a journal paper. CrossRef lists T.J. Gordon and H. Hayward, "Initial experiments with the cross impact matrix method of forecasting", *Futures* 1(2): 100-116, December 1968. Weimer-Jehle (2009) credits the method to "Gordon and Hayward in 1968", which this run read on the paper's first page.

The name covers three different procedures. They share the pairwise influence judgment and differ in what they do with it.

1. **Probabilistic cross-impact (Gordon and Helmer, later Dalkey, Kane and others; SMIC by Duperrin and Godet, 1974).** Each event gets a standalone probability. Each ordered pair gets a conditional probability or an impact factor. A simulation then revises the probabilities and generates scenarios. The output is a set of revised likelihoods.
2. **Cross-Impact Balance analysis (CIB, Weimer-Jehle).** Each system variable, called a descriptor, has a small set of alternative states. Experts judge, for each state of one descriptor, how much it promotes or restricts each state of another descriptor, on an integer scale. Weimer-Jehle (2009) says a scale from -3 to +3 is frequently enough. For a candidate scenario, the judgments that act on each descriptor are summed into an impact balance. A scenario is consistent when every descriptor sits in the state that the other descriptors' combined influence favours most. Weimer-Jehle calls this the principle of consistency. In his worked example, only 2 of the 243 possible combinations pass. CIB produces no probabilities. Weimer-Jehle (2009) dates its development to 2001, and its first journal statement is Weimer-Jehle (2006).
3. **The qualitative cross-impact matrix (intelligence analysis).** Analysts mark each pair as enhancing, inhibiting or unrelated, and use the matrix to see which variables influence the most others and which are influenced most. This run saw this form only in Wikipedia's article, read through the fetch tool's summary, which cites Heuer and Pherson (2011) and Clark (2010).

The durable move common to all three is a **directed pairwise influence scan over a fixed set of developments, followed by a reading of which combinations hang together.** "Directed" matters. The influence of A on B is judged separately from the influence of B on A. In the Weimer-Jehle (2009) example, one person strongly rates another person's opinion while the reverse influence is zero.

## When it helps / when it misleads

It helps in three situations.

- **The developments interact, and a scenario built one factor at a time would contradict itself.** Schweizer and Kriegler (2012) applied CIB to the IPCC's SRES emissions scenarios. They found that the four main storylines varied widely in internal consistency, and that a highly carbon-intensive type of storyline was underrepresented. This run read that abstract and the paper's figures through the fetch tool's summary. Of 1,728 possible descriptor combinations, 11 were fully consistent, and 77 percent of the SRES scenarios had an inconsistency score of 3 or more in the baseline analysis.
- **The interactions are one-directional or uneven.** A symmetric compatible or incompatible judgment loses the information that A drives B while B barely touches A. A directed scored matrix keeps it.
- **A configuration space is already laid out and the judgments are more graded than "can coexist" or "cannot".** The CIB balance test then finds configurations that the other values actively support, not merely ones that contain no forbidden pair.

It misleads or wastes effort in five cases.

- **The revised probabilities are read as forecasts.** The probabilistic form outputs numbers that look like forecasts. This run found no study that tests their accuracy against outcomes. Koessler and Schuett (2023) reviewed the technique for risk assessment and say they found no empirical studies of its accuracy. Schweizer and Kriegler (2012) state that a scenario's accuracy cannot be known until after the fact, which is why they assess consistency instead.
- **Expert judgments are made to carry heavy arithmetic.** Weimer-Jehle (2009, read directly) records that part of the criticism of classic cross-impact analysis was that expert judgments should not be the base for complex quantitative calculations. Jackson and Lawton (1976) wrote on "some probability problems associated with cross-impact analysis" (its title). This run saw only its record, which has no abstract, so its argument is not used here. Salo et al. (2022) build a way of preserving the consistency of elicited statements into a probabilistic design (abstract, read by the verifier). The abstract of Roponen and Salo (2024) mentions no consistency checks, only a joint distribution over scenarios derived by optimization. Neither abstract measures a coherence problem.
- **The matrix is too large to judge honestly.** Every ordered pair needs a judgment. Ten descriptors with three states each already need 810 judgment cells, all filled by the same small group, so fatigue and anchoring set in. A matrix filled by one agent in one pass carries one reasoner's model, not a panel's.
- **The descriptors do not interact much.** A sparse matrix makes the balance test trivial, and plain cross-consistency pruning does the same job more cheaply.
- **Consistency is mistaken for plausibility or likelihood.** A consistent configuration agrees with the judgments in the matrix. If the judgments are wrong, the consistent set is wrong in the same way. Consistency checks the matrix's internal logic, not the world.

## What the evidence says

**Governing tier: P (practitioner).** The method has been in continuous foresight and intelligence practice since the late 1960s. This run found no study of its effect on forecast accuracy or decision quality. The evidence below is either methodological or a demonstration on one case, and none of it is an outcome test.

**No accuracy or decision-quality evidence was found.**

- Koessler and Schuett (2023, arXiv 2307.08823), a review of risk assessment techniques, say there are theoretical arguments for the method's accuracy but that they could not find empirical studies. This run read their cross-impact section through the fetch tool's summary of the arXiv HTML version. The sentence came back quoted, but this run did not see the raw text, so it is paraphrased here.
- Two searches on 2026-11-30 for accuracy or validation tests found none: one on cross-impact analysis in general, and one on SMIC and retrospective accuracy. One search for a comparison of CIB with Intuitive Logics using participants also found none. Gordon and Hayward (1968) is titled "Initial experiments", but this run saw only its record, so it cannot say what those experiments tested or found.

**CIB has a demonstration of what its consistency check finds, not of what it improves.**

- Schweizer and Kriegler (2012, *Environmental Research Letters* 7(4): 044011) is the clearest application. It shows that CIB flags inconsistent storylines in a real scenario set and finds a type of storyline the set missed. That is evidence that the procedure does what it says, namely enumerating and scoring combinations for consistency. It is not evidence that the scenarios, or the decisions built on them, are better. The paper's introduction is hedged on that point: better use of information has the potential to reduce surprise and to improve policy decisions.
- Lloyd and Schweizer (2014, *Synthese* 191(10): 2049-2088) argue on conceptual grounds that CIB is more objective than Intuitive Logics, the group-consensus approach to scenarios. This run saw that argument only in search-result text, because the PhilArchive page refused the fetch with HTTP 403. It carries no weight in the grade.
- Weimer-Jehle (2009, arXiv 0912.5352) proves formal properties of the CIB matrix, including invariance laws and Turing equivalence. These are mathematical properties of the algorithm, not evidence about judgment.

**The probabilistic form carries a coherence problem.** Classic cross-impact feeds elicited conditional probabilities into a simulation. Weimer-Jehle (2009) reports the criticism of that design. Wikipedia's article, read through the fetch tool's summary, lists the probabilistic form's mathematical problems, including impossibilities produced by negative impacts. The recent probabilistic methods of Salo et al. (2022, *Futures and Foresight Science* 4(2): e2103) and Roponen and Salo (2024, *Futures and Foresight Science* 6(1): e165) use optimization bounds, with Salo et al. also preserving the consistency of elicited statements, and each abstract illustrates the method on one case study without validating it. This run read both abstracts through the fetch tool's summary of their RePEc pages.

**Why P and not C.** The sibling fold row `robust-decision-making` is graded C for the single-reasoner move, because the practised form of RDM is computational exploratory modelling, and the form a single reasoner would run is not that practised form. Cross-impact analysis differs on that point. The move this fold carries is the practised step itself. Weimer-Jehle (2009, read directly) describes CIB practice as experts judging whether each state promotes or restricts each other state, collecting those judgments in the matrix, and checking candidate scenarios against the consistency principle. He says the consistent scenarios can be found by enumerating every combination and running that check. He lists applications in energy-sector scenario projects, innovation systems, global carbon emission scenarios and sustainability. Software helps with the search, but the judgment step is the same one a single agent would run, as with `qualitative-comparative-analysis`, which is software-assisted and graded P. This matches the precedent of `process-tracing`, `qualitative-comparative-analysis` and the target skill itself: wide practice, no outcome study, P. The honest read is not split between P and C, and confidence in P is medium-high. The probabilistic simulation form is not what this fold carries, so the RDM precedent does not reach it.

**Transfer.** Every application is by human experts and panels. None studies an agent filling the matrix. The grade is held at P in any case, because no study of any kind measures an outcome.

## Why it is or is not a skill here

**Verdict: Fold into `think-morphological-analysis`. The preliminary row is reproduced, tier and target unchanged.**

**The fold has already landed.** Wave-4 decision D7 (the smaller fold-row enrichments) added the variant in #208, before this vetting. Step 4 of `skills/think-morphological-analysis/SKILL.md` now carries an optional cross-impact variant. It rates how strongly each value raises or lowers the likelihood of each other value, reads which configurations hang together, and treats the revised likelihoods as a reading aid, not a forecast. Line 99 of that skill's dossier records the fold at P. This vetting therefore tests whether that fold is the right home, and what it should say.

The test runs per variant, because the three procedures fold differently.

| Working part | Where the library already carries it | Overlap |
|---|---|---|
| CIB: descriptors with alternative states | `think-morphological-analysis` steps 2-3: parameters with discrete values | High; the same object under another name |
| CIB: a judgment for every pair of states across descriptors | `think-morphological-analysis` step 4: cross-consistency assessment pairs every value with every value across parameters | High in kind; morphological analysis judges symmetric and binary, CIB directed and scored |
| CIB: keep a configuration only if every descriptor sits in its best-supported state (the impact balance) | `think-morphological-analysis` step 5 keeps configurations with no incompatible pair; step 4's variant says to read which configurations hang together, with no rule | Partial; the balance rule is the unshared part |
| CIB: output a small set of consistent configurations | `think-morphological-analysis` step 5 and its artifact | High |
| Probabilistic form: standalone probabilities, conditional impacts, simulated revision | No shipped skill; `think-scenario-planning` forbids ranking worlds by likelihood, and the morphological variant already says revised likelihoods are not forecasts | None, by design |
| Qualitative matrix: rank variables by how many others they drive and how many drive them | No shipped skill (a grep of every `SKILL.md` and the registry for MICMAC, influence matrix, structural analysis and driving power found nothing); `think-causal-loop-diagrams` signs links but closes loops and reads dynamics | Low |

**CIB is the form this fold carries, and it is morphological analysis with a graded, directed consistency test.** It is the non-probabilistic form, and Roponen and Salo (2024) note that most existing cross-impact methods assign no probabilities to scenarios. Of CIB's four working parts, two are shared outright with `think-morphological-analysis`: the field and the consistent-configuration output. A third, the all-pairs judgment, is shared in kind: both judge every pair across parameters, but CIB scores each direction where morphological analysis judges the pair once and in binary. The fourth, the balance rule, refines step 4's pairwise judgment rather than adding a new move. The shared part is far above the 20 percent ceiling. Search-result text from this run says Ritchey ranks CIB above morphological analysis in information content, and Johansen (2018) uses morphological analysis with a cross-consistency step to build scenarios. Neither was read, and neither carries weight, but both point the same way: the two methods are treated in the literature as members of one family.

**The probabilistic form is not a Build, and it should not be folded in as a likelihood generator.** Its distinctive part, revised probabilities, is the part with no accuracy evidence and a recorded coherence criticism. The library's scenario skill forbids exactly this output. The target's variant already carries the right warning.

**The qualitative matrix leaves one residual, and it is too thin to build.** Reading which variables drive the most others, and which are driven, is a row-and-column sum over the same matrix. It is a reading of the artifact, not a durable move with its own artifact. No evidence supports it either.

**The runner-up home is `think-scenario-planning`, and it loses on mechanism.** CIB's main published use is building internally consistent scenario sets, positioned against Intuitive Logics, the 2x2 tradition. `think-scenario-planning`'s own "When NOT to Use" warns that forcing two axes can discard the interactions that matter, which is the gap CIB fills. But that skill carries the purpose, not the mechanism: it has no parameter field, no pairwise judgment and no consistency test. A reader with more than two critical uncertainties can run `think-scenario-planning`'s force scan and then `think-morphological-analysis` with the cross-impact variant. The fold should stay where the mechanism is. `think-futures-wheel` (one change, an acyclic consequence tree) and `think-causal-loop-diagrams` (closed, signed loops read for dynamics) share only the idea of a signed influence and are low overlap.

**What a fold would add to `think-morphological-analysis`.** The cross-impact variant is already in step 4, so the fold adds no new step. The vetted move also carries two parts that step 4 does not state: influences are scored in each direction on a small signed scale, and a configuration is kept only when each chosen value is the one the other values support most, which is CIB's balance test.

## Lineage and who to read

- **T.J. Gordon and H. Hayward (1968), "Initial experiments with the cross impact matrix method of forecasting", *Futures* 1(2): 100-116.** The first journal record of the method. This run confirmed the record through CrossRef, which shows no abstract, and did not read the paper.
- **Theodore J. Gordon, "Cross-Impact Method", in the Millennium Project's *Futures Research Methodology* (1994; version 3.0, 2009).** The originator's own practitioner account, with strengths and weaknesses. This run saw it only in search-result text and in Wikipedia's citation list.
- **Wolfgang Weimer-Jehle (2006), "Cross-impact balances: A system-theoretical approach to cross-impact analysis", *Technological Forecasting and Social Change* 73(4): 334-361.** The first journal statement of CIB. Record confirmed through CrossRef, abstract not read.
- **Wolfgang Weimer-Jehle (2009), "Properties of Cross-Impact Balance Analysis", arXiv 0912.5352.** The clearest short account of the judgment scale, the impact balance and the consistency principle. Pages 1-4 were read directly.
- **Wolfgang Weimer-Jehle (2023), *Cross-Impact Balances (CIB) for Scenario Analysis: Fundamentals and Implementation*, Springer, Contributions to Management Science.** The full method book, including its limitations. Record confirmed through CrossRef; the book was not read.
- **Vanessa J. Schweizer and Elmar Kriegler (2012), *Environmental Research Letters* 7(4): 044011.** The best demonstration of what the consistency check finds in a real scenario set.
- **Vanessa J. Schweizer (2020), "Reflections on cross-impact balances, a systematic method constructing global socio-technical scenarios for climate change research", *Climatic Change* 162(4): 1705-1722.** A reflective account of the method's use in climate research. Record confirmed through CrossRef with no abstract; not read.
- **Heuer and Pherson, *Structured Analytic Techniques for Intelligence Analysis* (2011).** The intelligence form of the qualitative matrix, cited by Wikipedia and not read here.

## Sources and how each was read

Pages marked as read through the fetch tool were read through a model summary of the page, not its raw text. The only source this run read directly is Weimer-Jehle (2009), pages 1-4, as rendered page images.

| # | Source | What it measured or states | How this run read it | Grade of the line |
|---|---|---|---|---|
| 1 | Weimer-Jehle (2009), arXiv 0912.5352 | CIB developed in 2001; judgments on an integer scale, often -3 to +3; impact balance; consistency principle; 2 of 243 combinations consistent in a toy example; credits Gordon and Hayward (1968); records the criticism of quantitative calculation on expert judgments | Abstract and pages 1-4 read directly | Methodological (P) |
| 2 | Schweizer and Kriegler (2012), *Environmental Research Letters* 7(4): 044011 | SRES storylines vary widely in consistency; 11 of 1,728 combinations fully consistent; 77 percent of SRES scenarios scored 3 or more in the baseline | IOP article page, through the fetch tool's summary | Demonstration on one case; not an outcome test |
| 3 | Koessler and Schuett (2023), arXiv 2307.08823 | Found no empirical studies of the method's accuracy | Abstract page, and the cross-impact section of the arXiv HTML version, through the fetch tool's summary | Bound: absence of accuracy evidence |
| 4 | Salo, Tosoni, Roponen and Bunn (2022), *Futures and Foresight Science* 4(2): e2103 | A probabilistic cross-impact method with consistency checks and risk bounds; illustrated on one nuclear-waste example | RePEc abstract page, through the fetch tool's summary | Methodological; no validation |
| 5 | Roponen and Salo (2024), *Futures and Foresight Science* 6(1): e165, doi 10.1002/ffo2.165 | A probabilistic cross-impact method that derives scenario probabilities; illustrated on one defence case study | RePEc abstract page, through the fetch tool's summary | Methodological; no validation |
| 6 | Gordon and Hayward (1968), *Futures* 1(2): 100-116 | The first journal record of the method | CrossRef record only; no abstract | Lineage only |
| 7 | Weimer-Jehle (2006), *Technological Forecasting and Social Change* 73(4): 334-361 | The first journal statement of CIB | CrossRef record only; no abstract | Lineage only |
| 8 | Weimer-Jehle (2023), Springer book, doi 10.1007/978-3-031-27230-1 | The full CIB method | CrossRef record; catalogue descriptions in search-result text; publisher sample could not be decoded | Lineage only |
| 9 | Jackson and Lawton (1976), *Technological Forecasting and Social Change* 8(3): 263-273 | Some probability problems associated with cross-impact analysis, per its title | CrossRef record only; no abstract | Not used for the grade |
| 10 | Schweizer (2020), *Climatic Change* 162(4): 1705-1722 | Reflections on CIB in climate research | CrossRef record only; no abstract | Not used for the grade |
| 11 | Lloyd and Schweizer (2014), *Synthese* 191(10): 2049-2088 | A conceptual argument that CIB is more objective than Intuitive Logics | Search-result text only; PhilArchive refused the fetch (HTTP 403) | Not used for the grade |
| 12 | Wikipedia, "Cross impact analysis" | History (Gordon and Helmer, 1966; the *Future* card game; SMIC 1974), the intelligence form, listed limitations | Through the fetch tool's summary | Secondary; lineage only |
| 13 | CIB-Lab page, ZIRIUS, University of Stuttgart | Describes CIB and its consistency principle; reports no validation | Through the fetch tool's summary | Originator's own page; descriptive |

## Numeric claims self-check

- 2 of 243 combinations consistent; a scale of -3 to +3; developed in 2001: Weimer-Jehle (2009), read directly.
- 1,728 combinations, 11 fully consistent, 77 percent at an inconsistency score of 3 or more: Schweizer and Kriegler (2012), through the fetch tool's summary.
- 810 judgment cells for ten descriptors with three states each: this run's own arithmetic (10 times 9 ordered descriptor pairs, times 3 by 3 state cells), not a research figure.
- 1968, 2001, 2006: dates from the sources named beside them in the text. The 1966 date, the *Future* card game, the 1974 SMIC date and the names Dalkey, Kane, Duperrin and Godet come from Wikipedia only, read through the fetch tool's summary.
- Volumes, issues and pages: CrossRef records, or the RePEc and IOP pages, as listed in the table.
- 20 percent overlap ceiling: the library's own selection bar in `docs/contributing.md`, not a research figure.

The "10 to 40 events" that Wikipedia attributes to Gordon is not used. No other numeric claim appears in this dossier.

## What this run could not reach

- The full text or abstract of Gordon and Hayward (1968), Weimer-Jehle (2006), Jackson and Lawton (1976) and Schweizer (2020). CrossRef records show none of their abstracts.
- Gordon's Millennium Project chapter, which holds the originator's own list of strengths and weaknesses.
- Weimer-Jehle's 2023 book. The publisher's sample PDF could not be decoded by the fetch tool.
- Lloyd and Schweizer (2014), refused with HTTP 403, and Johansen (2018), not fetched.
- The 1976 *Futures* critique titled "Does cross-impact analysis have a future?", whose author this run could not confirm.
- Heuer and Pherson's account of the intelligence form, so the hand-practised qualitative matrix rests on Wikipedia's summary.
- Any controlled or accuracy test of cross-impact analysis, in people or in agents. None was found in the searches named above, and the grade does not depend on finding one.
- A wider check for the driver-and-driven residual. The grep for it searched only skill `SKILL.md` files and the registry, for four phrases.
- Pages 5 onward of Weimer-Jehle (2009). Pages 1-4 were read from the copy the fetch tool saved when its own text extraction failed.
