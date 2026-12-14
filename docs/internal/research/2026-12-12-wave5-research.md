# Wave-5 research: synthesis and decisions (2026-12-12)

Wave 5 ran on 2026-12-12 inside one maintainer session. Two blind passes of research subagents searched the leads, five survivors were vetted the same day, and the maintainer decided all 24 open items that evening. This file records the run, the first-hand checks, the vetting and the decisions. Three more leads were vetted in a second round, and the maintainer decided them the same day: see "Second vetting round" below.

The brief is [`2026-12-12-wave5-research-brief.md`](2026-12-12-wave5-research-brief.md), merged in PR #278 before any research ran. The verifier reports for the admitted rows are in [`2026-12-12-wave5-verify/`](2026-12-12-wave5-verify/).

## Decisions (2026-12-12)

The session gave the maintainer a decision walk: one page of 24 items, each with lettered options and a recommendation. The maintainer answered all 24 on 2026-12-12. Twenty-three answers matched the recommendation. The exception is the stakeholder grid, where the maintainer rejected the ground of the recommended option.

| Item | Lead | Decision |
|---|---|---|
| V1 | Lateral source check | Admitted as a build candidate at P. Admission builds no skill |
| V2 | Retrieval practice | Admitted as document only at C |
| V3 | Stakeholder power-interest grid | Not admitted in this walk. See the standalone rule below. In the second walk the maintainer chose to vet it again under that rule. **Admitted 2026-12-13** as document only at C: see "Third vetting round" below |
| V4 | Ecocycle planning | Admitted as document only at C |
| V5 | Positive deviance | Admitted as document only at C |
| F1 | Paradigm-case line-drawing | Preliminary fold row into `reflective-equilibrium` |
| F2 | Universalization test | Preliminary fold row into `veil-of-ignorance-reasoning` |
| F3 | Debiasing of affective forecasts (defocusing) | Held as a named lead. The fit with `reference-class-forecasting` is weak, and the evidence is disputed |
| F4 | Checking a result by the inverse operation | Held as a named lead. The proposed target excludes arithmetic and reasoning steps, and no other shipped skill fits |
| F5 | Assumption-Based Planning | Preliminary fold row into `what-would-have-to-be-true` |
| F6 | Real options reasoning | Preliminary fold row into `one-way-vs-two-way-door` |
| F7 | Guide-word deviation scan (HAZOP) | Preliminary fold row into `premortem` |
| D1 | Analogical comparison of cases | Sent to vetting: one engine and verifier pair. Then admitted as document only at P (second walk) |
| D2 | Split-the-space next test | Preliminary fold row into `issue-tree` |
| D3 | Moral reframing | Rejected. The method persuades others, where the library's methods improve the reasoner's own judgment. Both proposed target pages decline the move |
| D4 | Structured diagnostic reflection | Preliminary fold row into `process-tracing`, a target that no research look proposed |
| D5 | Fault-tree reasoning | Preliminary fold row into `issue-tree` |
| D6 | Polya's "specialize" | Rejected. The proposed target's own "When NOT to Use" excludes the move, and no study isolates the heuristic. It reopens if a direct test appears |
| D7 | Source-reliability grading (the Admiralty code) | Sent to vetting: one pair. Then admitted as document only at C (second walk) |
| D8 | Novice action walkthrough | Sent to vetting: one pair. Then admitted as document only at C (second walk) |
| H1 | Six leads that only one look reached | Held as named leads in the backlog |
| H2 | Rejected leads | Recorded in this file only, as wave 4 did. No reject row enters the registry |
| H3 | New evidence on methods already judged | Each note is a dated backlog item. No shipped dossier is edited |
| H4 | A run in another vendor's tool | Not run. The rows are admitted on this research, and each carries the single-vendor label |

**What entered the registry.** Twelve rows entered: four vetted rows (one build candidate and three documentation candidates) and eight preliminary fold rows. The registry goes from 150 methods to 162. No skill was edited, and no fold adds an alias to a shipped entry. Three more rows entered after the second vetting round, which takes the registry to 165. One more row, the stakeholder power-interest grid, entered on 2026-12-13 after its second vetting, which takes the registry to 166.

**The standalone rule.** The engine judged the stakeholder grid out of scope because the sibling pm-skills library ships it, and the walk recommended a row that defers to pm-skills. The maintainer rejected that ground: this library stands alone, and no verdict may assume that anyone uses pm-skills. The lead's vetted files are not admitted, and its disposition is open. In the second walk the maintainer chose to vet the lead again under this rule. That run came back as document only at C, and the maintainer admitted the row on 2026-12-13: see "Third vetting round" below. The rule also bears on the registry's five existing `pm` rows, and on the `stakeholder-lens-review` dossier, which routed the grid to pm-skills. Neither was changed on 2026-12-12. Both are a dated item in [`../backlog.md`](../backlog.md). The dossier's sentence was corrected on 2026-12-13, and the five rows are still open.

**The three leads sent to vetting.** The pairs started on 2026-12-12 and were told the standalone rule. Their results return to the maintainer as three new decisions, and nothing is admitted from them without one. The results came back the same day, and the maintainer admitted all three as document only: see "Second vetting round" below.

**What would raise confidence.** The maintainer asked this about three rows: Lateral source check, Retrieval practice and Structured diagnostic reflection. Each answer is recorded with that row's backlog item.

## How the research ran

The maintainer chose option A: two blind passes of subagents inside one maintainer session, in place of pastes into external tools. **Every lead below is therefore single-vendor.** All eight researchers ran on the same model family, so agreement between them is weaker evidence than agreement between three vendors was in wave 4.

| Stage | Agents | Model | Subagent tokens |
|---|---|---|---|
| Probe: can a subagent search and fetch | 1 | Haiku | 94,188 |
| Pass 1, sliced by gap (tracks g1 to g5) | 5 | Sonnet | 829,560 |
| Pass 2, sliced by source type (tracks s1 to s3) | 3 | Sonnet | 552,629 |
| Citation check | 0 | none: a script read CrossRef and OpenAlex | 0 |

- **Pass 1 tracks.** g1 held leads on inquiry and learning; g2 unreached inquiry leads and the family question; g3 ethics and values; g4 strategy, risk, reflection and perspective; g5 methods tested on language-model agents.
- **Pass 2 tracks.** s1 review-level evidence, replications and retractions; s2 the language-model literature by venue; s3 professional canons.
- **Each researcher read one local file,** the brief with the dedup appendix, and wrote one report. The eight reports and their structured results stay gitignored at `_local/research/2026-12-12-wave5/`.
- **A look** is one track's independent search of one lead. A lead that several tracks searched has several looks.

### The passes stayed blind to the wave-4 grades

The brief withholds the wave-4 grades of the ten held leads. The transcripts of all eight researchers were read after each run.

- No researcher read any local file except the brief, and none wrote any file except its own report.
- No fetch or search reached GitHub, a raw repository file or an internal document. The only library pages fetched were public skill pages on the docs site, which the brief allows.
- Two researchers made more fetch calls than their cap of page reads: g1 made 38 and s3 made 34, against 25. The extra calls were identifier lookups on CrossRef and OpenAlex and reads of the library's public skill pages.

### Read depth

Almost every source in the eight reports was read as a search snippet or as a model-written page summary. No researcher read a paper in full. The first-hand checks below and the vetting exist to cover that.

## The survival rule, as applied

The rule was stated to the maintainer before the run.

1. A lead survives when both blind passes propose it as build or document only, its dedup is clean, and its load-bearing sources pass a first-hand check.
2. A held lead also survives when a wave-5 pass agrees with its wave-4 proposer.
3. A lead that only one look reached survives only on a confirmed controlled study of its own move.
4. Folds get no engine run. They go to the maintainer as preliminary fold rows.

**One case the rule left open: a pass whose tracks disagree.** It is settled here by wave-4 precedent. Wave 4 admitted objectives-first alternative generation for vetting on two build votes against one fold vote. So a pass counts as proposing a lead when at least one of its tracks does, and the dissent is recorded. This reading adds one survivor, Positive deviance, and changes nothing else.

## Leads, look by look

`W4` is the wave-4 proposal. A blank cell means the track did not search the lead. The Outcome column says where the research looks left each lead, before any vetting and before the maintainer decided. Where it differs from the Decisions table above, the Decisions table says what happened.

### The ten held leads

| Lead | W4 | Pass 1 | Pass 2 | Outcome |
|---|---|---|---|---|
| Lateral source check | build, M | g1 build, P | s1 build, M course form and P session form | **Survivor, build candidate** |
| Retrieval practice | document only, S for learning | g1 document only | s1 document only | **Survivor, document-only candidate** |
| Stakeholder power-interest grid | document only | g4 document only, P | s1 fold into interest-based-negotiation | **Survivor by rule 2**, one dissent |
| Ecocycle planning | document only | g4 document only, C | s1 reject | **Survivor by rule 2**, one dissent |
| Analogical comparison of cases | build, M borrowed | g1 fold into far-analogy-ideation | s1 fold into far-analogy-ideation | Fold row; both looks call the target weak |
| Split-the-space next test | build, P | g1 fold into process-tracing | s1 and s3 fold into issue-tree; s2 fold into analysis-of-competing-hypotheses | Fold row; three targets |
| Paradigm-case line-drawing | build, P | g3 fold into reflective-equilibrium | s1 fold into reflective-equilibrium | Fold row |
| Polya's "specialize" | document only | g1 reject | s1 and s3 fold into abstraction-laddering | Fold row; g1 calls the target wrong |
| Moral reframing | document only | g3 fold into interest-based-negotiation | s1 reject; s2 fold into ethical-matrix | Fold or reject; no agreement |
| Novice action walkthrough | build (run A), reject (run C) | g1 document only | s1 reject, X | Not a survivor: no wave-5 look matches the build vote |

### The leads that no wave-4 run reached

| Lead | Pass 1 | Pass 2 | Outcome |
|---|---|---|---|
| Positive deviance | g2 document only, P | s3 document only, P; s1 fold into reference-class-forecasting | **Survivor**, one dissent |
| Source-reliability grading | g2 reject, X | s2 and s3 document only; s1 fold into evidence-vs-inference-sort | Not a survivor: pass 1 rejected it |
| Universalization test | g3 fold into veil-of-ignorance-reasoning | s1 and s2 the same | Fold row |
| Debiasing of affective forecasts | g2 fold into reference-class-forecasting | s1 the same | Fold row |
| Checking a result by the inverse operation | g2 fold into draft-blind-verification | s1 and s2 the same; s3 reject as a repeat of a screened fold | Fold row |
| Aids to generating hypotheses | g2 reject | s2 and s3 reject; s1 fold into analysis-of-competing-hypotheses | Reject |
| Shared mental model elicitation | g2 fold into concept-mapping, adding nothing | s1 reject | Reject |
| Critical ignoring | g2 reject | s1 fold into Lateral source check, if built | Reject; the fold target is not a shipped skill |
| Moral case deliberation | g3 reject | s1 reject | Reject: group-only |
| Moral imagination exercises | g3 reject | | Reject |
| The creative middle way | g3 reject, not found under the name | | Reject |

### New names

| Lead | Looks | Outcome |
|---|---|---|
| Assumption-Based Planning | g4 and s3 fold into what-would-have-to-be-true | Fold row |
| Real options reasoning | g4 and s3 fold into one-way-vs-two-way-door | Fold row |
| Guide-word deviation scan (HAZOP), with bow-tie barriers | g4 and s3 fold into premortem | Fold row |
| Fault-tree reasoning | g4 fold into consider-the-unknowns; s3 fold into issue-tree, adding nothing | Fold row; two targets |
| Structured diagnostic reflection | g4 fold into analysis-of-competing-hypotheses; s3 fold into consider-the-unknowns | Fold row; two targets |
| Probability coherence repair (coherentization) | s3 fold into belief-update-routine | Single look: held |
| Analytic-fork sensitivity check (multiverse analysis) | s3 fold into expected-value-decision-tree; g5 not searched | Single look: held |
| Metacognitive reflection on decision strategy | g4 fold into after-action-review | Single look: held |
| Giving Voice to Values | g3 fold into woop | Single look: held |
| Moral uncertainty procedures | g3 document only, C, low distinctness | Single look, no evidence: held |
| InvThink (premortem for language models) | g5 fold into premortem, adding nothing to the human procedure | Single look: held |
| Discovery-driven planning | g4 fold into what-would-have-to-be-true, adding nothing | No row needed |
| Info-gap decision theory and adaptive pathways | g4 fold, adding nothing | No row needed; the Robust Decision Making row already names info-gap |
| Strong inference | s3 fold into process-tracing, adding nothing | No row needed |
| CHAMPS KNOW forecasting training | s3 fold, adding nothing | No row needed; interval-calibration-check already cites it |
| Soft Systems Methodology and CATWOE | s3 fold into boundary-critique, adding nothing | No row needed |
| Role thinking (single-reasoner role-taking forecast) | g4 reject, X: direct null | Reject |
| Business war-gaming | g4 reject: group-only | Reject |
| Verbalized Sampling | g5 reject: corrects a property of the tool | Reject |
| Perspective-getting | g3 reject: needs a live counterpart | Reject |

**No language-model method survived as a build or a document-only candidate,** so the split rule from the 2026-10-20 vetting is not triggered.

### Dedup against the registry

The registry was searched for every lead's names after each pass, in names, aliases and reasoning text.

- Moral reframing is named in the reasoning of the `moral-foundations-deliberation` fold row, which says it "stays a separate document-only lead".
- Assumption-Based Planning and info-gap are named in the `robust-decision-making` fold row.
- Affective forecasting is the subject of the `targeted-experience-narratives` fold row. Defocusing is a different technique for the same error.
- Coherentization is described in the `structured-self-critique` dossier, as evidence from Mandel, Karvetski and Dhami (2018), not as a judged method.
- Fault trees are discussed in the issue-tree and fermi-estimation dossiers.
- Track g4 called Structured diagnostic reflection an "existing fold". No such row exists. It is a new name.
- No other lead matched.

## First-hand checks (2026-12-12)

Each abstract was read from OpenAlex. For the first eight works, the CrossRef record was also read for notices, and none carries a retraction, a correction or an expression of concern. The last four rows are abstracts read for the fold rows. OpenAlex reports none of those four as retracted, and their CrossRef records were not read.

| Source | What was checked | Result |
|---|---|---|
| Wineburg, Breakstone, McGrew, Smith and Ortega (2022), *Journal of Educational Psychology* 114(5): 893-909, doi 10.1037/edu0000740 | Design and sample | Six 1-hour lessons across three months; treatment n = 271, comparison n = 228. **The abstract says "matched/control design" and "cluster-randomized, repeated-measures analysis". It does not say classes were randomly assigned.** The "71 percent against 25 percent" figure is not in the abstract. The ERIC record (EJ1372738), read later the same day, says six 50-minute lessons and "a matched control design", and does not mention randomization |
| Fendt, Muth and Edelsbrunner (2025), *Learning and Individual Differences* 124: 102782, doi 10.1016/j.lindif.2025.102782 | Pooled effect | 64 controlled experiments over four approaches; g = 0.42; lateral reading largest; 95% prediction interval [-0.33, 1.17] |
| "Boosting Media Literacy Using Lateral Reading and Online Search Interventions" (2026-07-06), *Psychological Science*, doi 10.1177/09567976261453813 | The short-form test | N = 2,666 adults in Germany; small improvements, "not all effects were statistically distinguishable from zero"; no difference from control at the 2-week follow-up; no backfire. The abstract does not say the study was preregistered |
| Yang, Luo, Vadillo, Yu and Shanks (2021), *Psychological Bulletin* 147(4): 399-435, doi 10.1037/bul0000309 | Pooled effect | 48,478 students, 222 studies, g = 0.499 |
| Pan and Rickard (2018), *Psychological Bulletin* 144(7): 710-756, doi 10.1037/bul0000151 | Transfer | 192 effect sizes, N = 10,382, d = 0.40 [0.31, 0.50]; bias-corrected intercepts "often indicating no positive transfer" when no moderator is present |
| Triatmaja, Mahmudiono, Mamun and Abdullah (2023), *Nutrients* 15(8): 1961, doi 10.3390/nu15081961 | Which look read it correctly | "No significant differences between the intervention and control groups" on all three growth scores. **Track s1 is right.** The authors' favourable conclusion outruns their result |
| Baxter, Taylor, Kellar and Lawton (2016), *BMJ Quality and Safety*, doi 10.1136/bmjqs-2015-004386 | Quality of the evidence | 37 of 818 articles; "Research quality was low ... comparison groups were rarely included" |
| Kelly, Budescu, Dhami and Mandel (2025), *Judgment and Decision Making* 20: e36, doi 10.1017/jdm.2025.10007 | Which look read it correctly | 74 analysts and 175 nonexperts. Reliability within a person was best at moderately consistent ratings; trustworthiness leaned on source reliability; use followed judged accuracy. **The abstract does not test whether the two scales are used independently. Track s3 is right, and track g2's X grade rests on an overstated reading** |
| Alfieri, Nokes-Malach and Schunn (2013), *Educational Psychologist* 48(2): 87-113, doi 10.1080/00461520.2013.775712 | Pooled effect | 57 experiments and 336 tests, d = .50, 95% CI [.44, .56]. The outcomes are learning tests |
| Schaafstal, Schraagen and van Berlo (2000), *Human Factors* 42(1): 75-86, doi 10.1518/001872000779656570 | What was tested | A training package that pairs a general troubleshooting strategy with a functional breakdown of the system. Trained technicians solved twice as many malfunctions in less time. The split-the-space move is not isolated |
| Lambe, Hevey and Kelly (2018), *Frontiers in Psychology* 9: 2297, doi 10.3389/fpsyg.2018.02297 | An independent test of guided reflection | 186 medical students. Guided reflection "did not elicit more accurate final diagnoses" than first impressions |
| Jurkiewicz, Nawrocki, Ochodek and Glowacki (2013), *Empirical Software Engineering*, doi 10.1007/s10664-013-9277-5 | A controlled test of a guide-word review | Two experiments on software use cases, with 18 students and 82 professionals. The guided review found more events than an ad hoc review but was slower, and completeness stayed between 0.15 and 0.26 |

## Survivors and vetting

Five leads were vetted: one engine run each on Opus, following `agents/think-research-framework.md` in Name mode, then one adversarial verifier each on Sonnet. Each engine wrote a dossier and a proposed entry, and each verifier wrote one report.

**The verifier agreed with all five verdicts and all five tiers.** One lead is a build candidate, three are document only, and one is out of scope. The engine changed the disposition of one lead, the stakeholder grid, for a reason neither research pass had checked.

| Lead | Engine verdict (Opus) | Tier | Family | Verifier (Sonnet) | Verifier findings | Corrections applied |
|---|---|---|---|---|---|---|
| Lateral source check (`lateral-source-check`) | Build, status `cand` | P (honest split M/P) | assumption-and-belief-challenge | Agrees at medium confidence; calls document only a close alternative | 3 major, 8 minor | 42 |
| Retrieval practice (`retrieval-practice`) | Document only | C (S for retention, C for reasoning) | meta-thinking-and-reflection | Agrees; says `excl` or no entry stay defensible | 2 major, 8 minor | 31 |
| Stakeholder power-interest grid (`stakeholder-power-interest-grid`) | Out of scope: status `pm`, verdict `reject` | P | strategy-and-opportunity | Agrees | 0 major, 9 minor | 13 |
| Ecocycle planning (`ecocycle-planning`) | Document only | C | strategy-and-opportunity | Agrees | 2 major, 8 minor | 28 |
| Positive deviance (`positive-deviance`) | Document only | C (honest split P/C) | systems-and-consequences | Agrees | 2 major, 5 minor | 24 |

Document only means status `cand` with verdict `reject`: the dossier is the product and no skill is planned. The verifiers raised 47 findings, 9 major and 38 minor. None asked for a different verdict or tier.

### What vetting changed, lead by lead

- **Lateral source check.** Both research passes proposed build, and wave 4 had proposed build at M. The engine reproduced build and lowered the tier to P. The verifier then found a randomized null that the engine and both looks that searched this lead (g1 and s1) had missed. None of the eight research reports cites it: Martini and colleagues (2025), *Scientific Reports* 15: 34278, doi 10.1038/s41598-025-16565-6. Classes were randomly assigned, N = 2,288, the lesson was one video of about 21 minutes, and "none of the interventions significantly increased news discernment". The verifier also read the full text of Panizza and colleagues (2022). The pop-up had no effect in Experiment 1 (p = .918), and its Experiment 2 effect (p = .034) became p = .052 with clustered errors. The Oswald 2026 trial gives the method's own outcome, source discernment, as b = .011 with an interval that includes zero. The verifier read that in a project report, and the session later read the same figure in the journal text. So all three direct tests of a short form are weak or null. The verifier still agrees with build at P, because the library's bar excludes only tier X. Document only is the close alternative.
- **Retrieval practice.** Both passes proposed document only, and the engine and verifier agree. The evidence is S for remembering studied material and C for judgment. The verifier found a second within-session result that the engine had missed (van Eersel and colleagues 2016, Experiment 1), which favours testing with feedback at five minutes. The within-session evidence is therefore mixed, not negative. The verifier also found a corrigendum to Adesope and colleagues (2017), doi 10.3102/0034654317700823, whose content nobody could read. It corrected a claim about precedent: `excl` has been used for methods where an agent has no thinking move to perform.
- **Stakeholder power-interest grid.** The passes split between document only and a fold into `interest-based-negotiation`. The engine chose neither. The sibling pm-skills skill `discover-stakeholder-summary` already ships the grid: step 2 rates influence and interest, and step 5 assigns the four engagement levels. The session confirmed both steps first-hand in that skill's SKILL.md. The fold fails because `interest-based-negotiation` stops when there is no counterparty. The registry has five `pm` rows, and all five carry a dossier. The maintainer rejected this ground on 2026-12-12, so the lead is open: see Decisions above.
- **Ecocycle planning.** The passes split between document only (g4) and reject (s1). The engine chose document only at C, and the verifier agrees. The verifier restored qualifiers the dossier had dropped from Abel and colleagues (2006), and added a supporting quantitative test of the adaptive cycle (Angeler and colleagues 2015, *PLoS ONE* 10(12): e0146053). Neither changes the grade, because both test the ecological theory and not the planning exercise.
- **Positive deviance.** This lead is new in wave 5. Two looks proposed document only at P, and one proposed a fold into `reference-class-forecasting`. The engine chose document only at C. The verifier found that the dossier understated the positive trials. The pooled test is non-significant and heterogeneous, with positive trials inside it, and a cluster trial of 1,790 children was positive (Kang and colleagues 2016). A systematic review reports "mixed results" (Bisits Bullen 2011). The grade stays at C because the tested form is a months-long community programme, not a one-session move.

### How the corrections were applied

The engines' dossiers and proposed entries carry 138 text replacements, which apply the verifiers' 47 findings. A finding was applied when its verifier confirmed it against a source. Some replacements reword the tier or verdict reasoning to match the corrected evidence. No verdict or tier was changed. The replacement lists stay with the raw reports. Each verifier report is unedited, so its findings refer to the files as the engine wrote them. The four reports for the admitted rows are in [`2026-12-12-wave5-verify/`](2026-12-12-wave5-verify/), and the stakeholder grid's report stays with its unadmitted files. All five entries passed `node scripts/check-proposed-entry.mjs`. After the walk was delivered, the session read four more sources for Lateral source check and applied 18 further replacements. They change read-depth labels and add confirmed figures, and they change no verdict or tier.

The session checked these sources first-hand before applying the corrections that rest on them. For the two full texts it checked the cited figures and design details, and did not read each paper whole. OpenAlex reports none of them as retracted.

| Lead | Checked first-hand by the session |
|---|---|
| Lateral source check | In the full text of Panizza and colleagues (2022): both pop-up results, the experiment each belongs to, and that Experiment 2 used only lesser-known sources. In the full text of Martini and colleagues (2025): N = 2,288, random assignment of classes, the video length, the null result and the OSF preregistration. Both through Europe PMC. Also the abstract of Wineburg and McGrew (2019). After delivery: the journal text of Oswald and colleagues (2026) from the PuRe repository, the open PDFs of Fendt and colleagues (2025) and Breakstone and colleagues (2021), the Europe PMC full text of Brodsky and colleagues (2021), and the ERIC record of Wineburg and colleagues (2022) |
| Retrieval practice | Abstracts of van Eersel and colleagues (2016), Pan and Rickard (2018) and Dunlosky and colleagues (2013); the CrossRef record of the Adesope corrigendum |
| Stakeholder power-interest grid | pm-skills `discover-stakeholder-summary/SKILL.md`, steps 2 and 5; the AIS eLibrary record of Mendelow's paper |
| Ecocycle planning | Abstracts of Abel and colleagues (2006) and Angeler and colleagues (2015) |
| Positive deviance | Abstracts of Kang and colleagues (2016), Sreeramoju and colleagues (2018) and Bisits Bullen (2011) |

After the walk was delivered, the session read the sources that had rested on the verifier's reading alone. The publisher's PDF of the Oswald 2026 trial is in the Max Planck Society's PuRe repository (pure.mpg.de, item 3708092), and its figures match the project report (deliverable D4.2 of the SoMe4Dem project). The Fendt, Breakstone and Brodsky details are confirmed in their full texts, and the Fendt subgroup row is readable: lateral reading g = 0.55, 43 effects, 95 percent prediction interval [-0.34, 1.44]. One gap remains. Whether the Wineburg 2022 field study randomly assigned classes is unsettled, because the only open copy is an SSRN preprint that returned HTTP 403. It now leans away from randomization. The abstract quoted in the dossier, with its cluster-randomized wording, is the one deposited with the preprint. The ERIC record of the journal article says a matched control design and does not repeat that wording.

### A date to correct in a committed dossier

The engine for the stakeholder grid reported that `frameworks/stakeholder-lens-review/dossier.md` dates Mendelow's paper to 1991. The session checked the AIS eLibrary record (aisel.aisnet.org/icis1981/20): the paper, "Environmental Scanning: The Impact of the Stakeholder Concept", is filed under 1981. The same dossier credits Mendelow with the four posture labels. Nobody could read the paper, so that credit is unconfirmed. Neither point was edited in the dossier. Both are recorded as a dated item in [`../backlog.md`](../backlog.md). **Corrected 2026-12-13:** the maintainer approved the correction (decision G2, under "Third vetting round" below), and the dossier now carries the 1981 date and a hedge on the labels.

### Cost and scope

| Stage | Agents | Model | Subagent tokens |
|---|---|---|---|
| Vetting run A (lateral source check, retrieval practice, stakeholder grid) | 3 engines, 3 verifiers | Opus engines, Sonnet verifiers | 1,393,094 |
| Vetting run B (ecocycle planning, positive deviance) | 2 engines, 2 verifiers | Opus engines, Sonnet verifiers | 824,277 |

The whole wave used 3,693,748 subagent tokens against a ceiling of 8.5M: 94,188 for the probe, 1,382,189 for research and 2,217,371 for vetting. No agent failed and no retry was needed. These figures end with the walk. The second vetting round, for the three leads the maintainer sent to vetting, started afterward. Its cost is under "Second vetting round" below.

Every engine and verifier wrote only inside its own `frameworks/_proposed/<slug>/` folder, with one exception. The verifier for Lateral source check (Sonnet) wrote three small scripts to a temporary folder to query OpenAlex and CrossRef. They sent the client name `tfs-verify/1.0`, which carries the project's abbreviation, and no contact details. The engine's contract permits one Bash command, the entry validator. Every engine also ran one or a few read-only commands. The positive-deviance engine ran one search that reached the gitignored wave-4 research folder and returned line numbers only. The stakeholder engine read the sibling pm-skills skill, which is what settled its verdict.

## Second vetting round (2026-12-12)

The walk sent three leads to vetting (items D1, D7 and D8), because the research looks disagreed on each. Each lead got one engine run on Opus and one adversarial verifier on Sonnet, as in the first round. Each pair was told the standalone rule.

**Each verifier agreed with its engine on the verdict and on the tier.** All three leads came back as document only. The session then gave the maintainer a second, shorter walk of four items: these three leads and the stakeholder grid.

| Lead | Engine verdict (Opus) | Tier | Family | Verifier (Sonnet) | Verifier findings | Corrections applied |
|---|---|---|---|---|---|---|
| Analogical comparison of cases (`analogical-case-comparison`) | Document only | P (honest split M/P) | synthesis-and-reasoning-clarity | Agrees, with medium to low confidence in the tier; names C as the runner-up | 1 major, 7 minor | 25 |
| Source-reliability grading (`source-reliability-grading`) | Document only | C | assumption-and-belief-challenge | Agrees | 1 major, 8 minor | 27 |
| Novice action walkthrough (`novice-action-walkthrough`) | Document only | C | perspective-shifting-and-multi-lens | Agrees; calls a build at C with hard walls a defensible runner-up that the evidence does not support yet | 1 major, 7 minor | 32 |

The verifiers raised 25 findings, 3 major and 22 minor. None asked for a different verdict or tier.

### The maintainer's four decisions

| Item | Lead | Options offered | Decision |
|---|---|---|---|
| D1 | Analogical comparison of cases | Admit as document only at P; admit at C, the runner-up both agents named; hold | Admitted as document only at P. The pick of P over C is deliberate, and it makes this the only document-only row graded P |
| D7 | Source-reliability grading (the Admiralty code) | Admit as document only at C; hold until the closed-access paper is read; no entry | Admitted as document only at C. The grade stays conditional on that paper |
| D8 | Novice action walkthrough | Admit as document only at C; admit as a build candidate at C with hard walls; hold | Admitted as document only at C |
| V3 | Stakeholder power-interest grid | Vet it again under the standalone rule; admit as document only at P with the reasoning rewritten by hand; hold | Vet it again. One engine and verifier pair ran on 2026-12-12. Its result returned as a new decision: see "Third vetting round" below |

All four answers matched the recommendation. The three admissions take the registry from 162 methods to 165. No skill was built or edited.

### What the second round found, lead by lead

- **Analogical comparison of cases.** Wave 4 had one build vote at M. Both wave-5 looks proposed a fold into `far-analogy-ideation`, and both called that target weak. The engine chose document only. The learning evidence is large: a meta-analysis of 57 experiments gives d = .50 for comparing cases over other ways of studying them (Alfieri, Nokes-Malach and Schunn 2013). No study tests a reasoner who compares two cases of their own to reach a better judgment. The one study with a decision outcome favours a reference class over a few familiar analogies (Lovallo, Clarke and Camerer 2012). No shipped skill takes two cases as its input, so no fold target passes. The verifier's major finding concerns the one behavioural study, Thompson, Gentner and Loewenstein (2000). The verifier read its full text: the monetary result was nonsignificant, the prompt cued the principle, and the coders were not blind. That weakens one of the three supports for P. The verifier still agrees with P, because the library has capped learning-only evidence at P before.
- **Source-reliability grading (the Admiralty code).** No wave-4 run reached this lead. Four wave-5 looks gave three answers: reject at X, a fold into `evidence-vs-inference-sort` at C, and document only at C. All four cited one study and read it differently: Kelly, Budescu, Dhami and Mandel (2025). The engine read its full text. It is a decoding study, in which 74 analysts and 175 nonexperts rated items that carried codes only, with no ground truth and no condition without codes. People used both scales. The paper does not test whether people can assign the two ratings independently, so the look that graded the method X overstated it. Older studies do cut against the doctrine: in Samet (1975), most of 37 officers could not treat the two scales independently. No study compares two-scale grading with a single probability estimate, or with no grading, against known truth. The verifier's major finding is that the abstract of Irwin and Mandel (2019) calls its proposed guidelines "supported by empirical evidence". The article is closed access and nobody read its body, so the C grade is conditional on it.
- **Novice action walkthrough.** Wave 4 split between a provisional build at C and reject. The wave-5 looks split between document only at C and reject. The engine chose document only at C. The interface form has a contested record: evaluators who use the same method on the same interface find markedly different problems (Hertzum and Jacobsen 2001, a review of 11 studies). The general form, on procedures and documents, has no direct test. The agent evidence is two small preprints. One is negative for free role-play and positive for an explicit question on each screen (Zhong, McDonald and Hsieh 2025, arXiv 2512.03568). The other is mixed. The verifier's major finding is about that second preprint, Lubos and colleagues (arXiv 2508.16165). Version 1 reports agreement as kappa, from -0.167 to 0.333. Version 2 replaces the measure with accuracy, from 0.0 to 0.83. The engine had read version 1 and called the result negative.

### First-hand checks in the second round

The session confirmed each major finding before it applied a correction that rests on one. It read the Lubos tables in both versions and the Irwin and Mandel abstract. It could not reach the Thompson full text, so those details rest on the verifier's read, and the dossier says so. The session also checked every DOI cited in the three dossiers against OpenAlex on 2026-12-12: 31 DOIs, and none is marked as retracted.

| Lead | Checked first-hand by the session |
|---|---|
| Analogical comparison of cases | Abstracts of Rittle-Johnson, Star and Durkin (2009 and 2012), Alfieri and colleagues (2013), Lovallo and colleagues (2012) and Tullis and Goldstone (2016); the title of the Sen preprint (arXiv 2505.00603), which names GPT-4 |
| Source-reliability grading | Abstracts of Samet (1975), Mandel and colleagues (2023) and Irwin and Mandel (2019); the pages of Icard (2024, arXiv 2405.19968) that report the Baker figures; the abstract of Hwang and colleagues (2024, arXiv 2410.22954) |
| Novice action walkthrough | The result tables of both versions of Lubos and colleagues; the affiliations and the per-screen prompt in Zhong and colleagues, and a figure that differs between that paper's text and its table; abstracts of Hertzum and Jacobsen (2001), Jeffries and colleagues (1991), De Jong and Lentz (1996) and Blackmon, Kitajima and Polson (2005) |

Three things rest on one read. The Thompson (2000) full-text details and the tables of the meta-analysis's conference precursor were read by the verifier only. One p value and one range of effect sizes in Kelly and colleagues (2025) were read by the engine only. Each dossier marks them.

### How the second round's corrections were applied

The dossiers and proposed entries carry 84 text replacements, 59 in the dossiers and 25 in the reasoning strings. They were drawn from the 25 findings and from the session's own checks. No verdict or tier was changed. Each verifier report is unedited, so its findings refer to the files as the engine wrote them. The three reports are in [`2026-12-12-wave5-verify/`](2026-12-12-wave5-verify/). All three entries passed `node scripts/check-proposed-entry.mjs`.

Admission made four further wording changes. "The session" became "the vetting session" in 13 places, to match the first round's dossiers. A sentence that said no document-only row is graded P now says no other row is. A phrase that named the working checkout was removed. The maintainer's picks were recorded in two dossiers and in two reasoning strings.

### Cost and scope of the second round

| Stage | Agents | Model | Subagent tokens |
|---|---|---|---|
| Vetting run C (analogical comparison of cases, source-reliability grading, novice action walkthrough) | 3 engines, 3 verifiers | Opus engines, Sonnet verifiers | 1,517,820 |

No agent failed and no retry was needed. With the first round, the wave had used 5,211,568 subagent tokens against the ceiling of 8.5M. The stakeholder grid's second vetting is not in these figures. Its cost is under "Third vetting round" below.

No engine or verifier changed a repository file outside its own `frameworks/_proposed/<slug>/` folder. The engine's contract permits one Bash command, the entry validator. All three engines ran read-only commands beyond it and reported doing so. The walkthrough engine read every source through a fetch tool that returns a model-written summary, so it labeled each source as a tool summary. The session then read the sources listed above first-hand, and the dossier marks those reads.

## Third vetting round: the stakeholder grid under the standalone rule (run 2026-12-12, decided 2026-12-13)

The second walk sent the stakeholder power-interest grid back to vetting (item V3). The first run's verdict was void, because it rested on another library shipping the grid. The lead got one new engine run on Opus and one adversarial verifier on Sonnet. Both were told the standalone rule, and the engine's prompt named its allowed commands exactly.

**The verifier agreed with the engine on the verdict and on the tier, at medium-low confidence.** It also said the runner-up is a live alternative that the maintainer should be offered as a real choice.

| Lead | Engine verdict (Opus) | Tier | Family | Verifier (Sonnet) | Verifier findings | Corrections applied |
|---|---|---|---|---|---|---|
| Stakeholder power-interest grid (`stakeholder-power-interest-grid`) | Document only | C (honest split P/C) | strategy-and-opportunity | Agrees at medium-low confidence; calls a caveat-first contested lens on explicit request a live alternative; says P is not a weak runner-up to C | 2 major, 4 minor, and 3 notes (tier, searches, standalone rule) | 43 |

### What the third round found

- **The move.** Rate many parties on their power over an outcome and their interest in it, in order to ration engagement effort. No shipped skill rates parties on power, so the lead is not a fold. No chain of shipped skills produces the rating, so it is not a recipe.
- **The evidence.** No study tests whether using the grid improves an outcome. No study tests whether two people place the same parties in the same cells. Bryson (2004, page 47), an advocate of stakeholder techniques, concedes that critics could argue, with justification, that no strong body of evidence yet shows that stakeholder analyses help produce desirable outcomes. The one randomized test is adjacent and null: Ayoola, Kuutila, Wehbe and Ralph (2024, arXiv 2412.10672) gave 79 students a researcher-made stakeholder map, not a grid, and found no significant effect. The one language-model study measured only whether repeated runs agree (Ma et al. 2024, arXiv 2405.20195 v2).
- **The tier.** The practice reads P, because the grid is widely taught and has case applications. The form one reasoner runs in one session reads C, because the practiced form is a facilitated group that negotiates each placement. C governs, as it did for `positive-deviance`.
- **The attribution.** The grid is commonly credited to Mendelow (1981). The abstract of that paper relates environmental scanning to stakeholder power and to the dynamism of the environment, and it does not mention interest. Ackermann, Eden and McKiernan (2024) say his grid crossed power and interest. Nobody read the paper, so the conflict is open. Bryson (2004) credits the grid and its labels to Eden and Ackermann (1998).

### The verifier's two major findings

The session confirmed both first-hand, and both changed the grounds of the verdict.

- **The overlap count was inconsistent.** The engine put `think-eisenhower-moscow-pareto` at two-fifths overlap for the quadrant-and-posture shape, and two other skills with the same shape at under a tenth. The registry's own rows treat that shape as a prompt and not a move (the eisenhower row), and count it at about a fifth (the `ecocycle-planning` row, vetted the same day). So the ground "above the overlap ceiling" was withdrawn. The verifier also showed that how often a method is requested is not part of the selection bar in `docs/contributing.md`.
- **The language-model study was framed too strongly.** The engine said the stakeholder map was the least stable of three tools. The map was scored by the distance between plotted centroids, and the other two tools by text similarity, so the figures are not like for like. The authors read all three results as stable. The study is now a caution and not a ground.

After the corrections, the engine's three grounds against a build are two, and the dossier calls the verdict a close call. Document only rests on one judgment about risk: the residual move is the part with no reliability test, so a skill would give an untested rating a confident format. That is a judgment and not a finding.

### The maintainer's two decisions (2026-12-13)

| Item | Subject | Options offered | Decision |
|---|---|---|---|
| G1 | Stakeholder power-interest grid | Admit as document only at C; admit as document only at P, the runner-up grade; make it a build candidate as a caveat-first contested lens at C; hold | Admitted as document only at C |
| G2 | Stale statements in the `stakeholder-lens-review` dossier | Correct the statements in the same change, add a pointer to the new row, and record a dated backlog item; record the backlog item only | Corrected in the same change |

Both answers matched the recommendation, which the session gave at medium-low confidence. The admission takes the registry from 165 methods to 166. No skill was built or edited.

The corrections for G2 are in `frameworks/stakeholder-lens-review/dossier.md`, under a dated correction note. That dossier no longer names another library as the home of the grid. It dates Mendelow's paper to 1981 and hedges the credit for the four posture labels. One difference between the two entries is stated there and left standing: the older entry says the grid layer "is not the thinking move", and the new entry finds a residual move that no shipped skill makes.

### First-hand checks in the third round

| Source | Checked first-hand by the session |
|---|---|
| Ma et al. (2024) | The table values (0.7658, 0.7842, 0.9410, 0.9372), the model, the 30 runs, the scoring method, the axes and the authors' reading, in the HTML full text of version 2 |
| Ayoola et al. (2024) | The two coefficients (0.3124 with p = 0.183, and -0.2059 with p = 0.5135) and the sample of 79 against a target of 104 |
| Bryson (2004) | Pages 30, 31, 47, 48 and 49, in a course-hosted scan that the verifier saved |
| Mendelow (1981) | The OpenAlex record, which gives 1981 and the abstract, and the verifier's saved copy of the AIS eLibrary record, which files the paper under the 1981 conference |
| Franco-Trigo et al. (2020); Ackermann and Eden (2011) | The abstracts |
| The repository | The registry rows the verifier compared, and the selection bar in `docs/contributing.md` |

The session also checked the 14 DOIs the dossier cites against OpenAlex on 2026-12-12, and none is marked as retracted.

Three things rest on the verifier's read alone: the wording of Table 1 in Ackermann, Eden and McKiernan (2024), Bryson's reference to the sixth edition of Johnson and Scholes, and a search result that suggests a separate 1991 item by Mendelow. The dossier marks each. Nobody read the full text of Mendelow (1981), because the AIS eLibrary and CORE refused the download. Nobody read *Making Strategy* (1998), any edition of *Exploring Corporate Strategy*, or the full text of Ackermann and Eden (2011).

### How blind the third round was

The engine was blind to the void first verdict. Its transcript shows that, of the wave's files, it opened the brief and the five lead files its prompt allowed. It opened no file of the first run, and neither the backlog nor this record. It did read the `stakeholder-lens-review` dossier, which then named another library as the home of the grid, and it reported that sentence as stale. Its three shell commands were inside its rule: two fetch scripts and the entry validator.

The verifier was not blind. It read the backlog lines and the lines of this record that describe the first run. No finding argues from the void verdict: the verifier cited those files for the selection bar and for the `lateral-source-check` precedent. A later second vetting should name the backlog and the research record as off limits to both agents.

### How the third round's corrections were applied

The dossier and the proposed entry carry 43 text replacements: 30 in the dossier, 12 in the reasoning string and 1 in the attribution. They were drawn from the verifier's findings and from the session's own checks. The verdict and the tier did not change, and the grounds for the verdict did. The verifier report is unedited, so its findings refer to the files as the engine wrote them. It is in [`2026-12-12-wave5-verify/`](2026-12-12-wave5-verify/). The entry passed `node scripts/check-proposed-entry.mjs`.

Admission made four further changes. The maintainer's two picks were recorded in the dossier, and in one sentence of the reasoning string. One read-depth note gained the second record of Mendelow's abstract.

### Cost and scope of the third round

| Stage | Agents | Model | Subagent tokens |
|---|---|---|---|
| Vetting run D (stakeholder power-interest grid, second vetting) | 1 engine, 1 verifier | Opus engine, Sonnet verifier | 680,079 |

The session had quoted about 0.5M for this run. No agent failed and no retry was needed. The whole wave used 5,891,647 subagent tokens against the ceiling of 8.5M, across the 27 agents the maintainer approved.

The engine stayed inside the commands its prompt named. The verifier did not. It ran read-only commands beyond the two kinds it was allowed: two inline scripts that printed registry rows and parts of four skill files, several chained commands, and one pipe. It used web search about six times, which its prompt did not list. It wrote five scripts to the session's scratch folder and overwrote the engine's fetch script there. It saved two open PDFs, one image and three text pages for reading. Its scripts sent the client name `doi-check/1.0` and no contact details. It changed no repository file except its own report.

While the verifier ran, the session moved its checkout to a newer commit of the main branch. The only files that differed were the four files of #291, which belong to the eval harness.

## Fold rows proposed, unvetted

The table lists all thirteen fold proposals as the research looks made them. The Decisions table above says which eight became rows, and into which target. No fold below has had an engine run. Each tier is the floor of what the looks proposed, and wave 4 showed that vetting lowers such tiers: four of ten fold rows dropped a tier on 2026-11-30. Each row would be its own registry row with `foldInto` set to a shipped slug. None adds an alias to a shipped entry.

| Lead | Target | Tier floor | What the fold would add |
|---|---|---|---|
| Paradigm-case line-drawing | reflective-equilibrium | C | One optional step: place a disputed case between a clear acceptable case and a clear unacceptable case, feature by feature, in both orders |
| Universalization test | veil-of-ignorance-reasoning | C | One question: what if everyone in my position did this? |
| Debiasing of affective forecasts (defocusing) | reference-class-forecasting | C | One question: what else will fill the period I am forecasting a feeling about? |
| Checking a result by the inverse operation | draft-blind-verification | C | One step for numeric results: work backward from the answer and compare with the givens |
| Assumption-Based Planning | what-would-have-to-be-true | P | One step: for each load-bearing condition, name a signpost, a shaping action and a hedging action |
| Real options reasoning | one-way-vs-two-way-door | C | One question: what would staging or delaying this commitment buy, and what would it cost? |
| Guide-word deviation scan (HAZOP) | premortem | C | One optional step: sweep each plan step with a fixed set of deviation words, and name a barrier before and after each failure cause |
| Polya's "specialize" | abstraction-laddering | C | One step: solve the lowest-rung special case and test whether the result carries back |
| Analogical comparison of cases | far-analogy-ideation, disputed | P | One step: align two cases part by part, then state the shared principle |
| Split-the-space next test | issue-tree, disputed | C | One question per branch: which check splits the remaining causes most evenly? |
| Moral reframing | interest-based-negotiation or ethical-matrix, disputed | C | One step: restate the proposal in the other party's moral terms, and flag a dishonest restatement |
| Structured diagnostic reflection | consider-the-unknowns or analysis-of-competing-hypotheses, disputed | P | One question: which findings would the leading explanation predict that are absent? |
| Fault-tree reasoning | consider-the-unknowns or issue-tree, disputed | C | One question: what share of probability belongs to causes not yet listed? |

### Target pages read by the session (2026-12-12)

After the walk was delivered, the session read the `SKILL.md` of every proposed fold target. Two findings changed a recommendation in the walk.

- **Inverse-operation check.** `think-draft-blind-verification` says its move is shown only for closed-book factual claims, and not for arithmetic, logic or reasoning steps. The proposed step runs against that wall, and a search of every shipped skill page found no step that checks a numeric result backward. The recommendation moved from a fold row to holding the lead.
- **Structured diagnostic reflection.** `think-process-tracing` already runs the move: step 4 states the traces each rival would leave, and step 5 treats a required finding as a hoop test. No look proposed that target. The walk gained an option for it, and the recommendation moved there.
- **Fault-tree reasoning.** `think-issue-tree` carries both Fischhoff findings in steps 3 and 6, not only in its dossier.
- **Moral reframing.** `think-ethical-matrix` step 3 already offers moral-foundations columns, and `think-interest-based-negotiation` declines to script manipulative moves. Both support reject.
- **Assumption-Based Planning and real options reasoning.** `think-what-would-have-to-be-true` step 5 already asks for a signal per condition. `think-one-way-vs-two-way-door` step 2 already prices foreclosed options. Each fold adds the rest.
- **Universalization test.** `think-veil-of-ignorance-reasoning` has no step that asks the question, and its mechanism is different. The fit is looser than three agreeing looks suggest.
- **Source-reliability grading.** `think-evidence-vs-inference-sort` says it labels what kind of claim something is, not whether it is true. A credibility rating for an item edges into that judgment.
- **Assumption-Based Planning, in the registry.** The `robust-decision-making` row already says this method's load-bearing assumptions are covered by `what-would-have-to-be-true`, which is the proposed target.

## New evidence on methods already judged

None of these edits a shipped dossier. The session read each abstract on 2026-12-12, and each note is a dated item in [`../backlog.md`](../backlog.md) with its identifier and read depth. On two notes the abstract is more exact than the summary first given to the maintainer: the debate result and the checklist result. That compression was the session's, not the research looks'.

- **Multi-agent debate.** Two looks report small or absent gains at equal compute in 2025 and 2026 work. The abstract of the 2026 workshop paper reports a small gain: debate beat self-consistency by 1.3 points at equal compute (Wunderlich and colleagues, doi 10.18653/v1/2026.acl-srw.1). The 2025 preprint reports limited advantage over single-agent scaling on math, with more on harder problems and weaker models (Yang and colleagues, arXiv 2505.22960). A 2026 report on two 8B models found that the best fixed protocol differed for each model and dataset (arXiv 2605.09618). The three abstracts agree with the looks: the gains are small and conditional, which supports keeping debate as a screened fold.
- **Self-consistency.** One look reports gains of 0.4 to 1.6 points from 20 samples on a current model, in a single-author preprint.
- **Intrinsic self-correction.** One look reports that self-correction without outside feedback can make a model waver.
- **Chain-of-thought prompts on reasoning-tuned models.** Two looks cite Meincke and colleagues (2025): marginal gains at a much higher token cost.
- **Analysis of Competing Hypotheses.** Mandel, Karvetski and Dhami (2018) is already in the dossier. No change.
- **Generic debiasing checklists in diagnosis.** One look reports that a debiasing checklist did not help and lowered accuracy on easy cases. The abstract says the general debiasing checklist did not help, and that the lower accuracy on simple cases followed the differential-diagnosis checklist (Shimizu and colleagues, doi 10.3109/0142159X.2012.742493).
- **Forecasting with an AI assistant.** One look reports a preregistered experiment, N = 991, in which a noisy assistant helped nearly as much as a good one.
- **Language models and hypothesis testing.** One look reports a 2026 preprint in which default model feedback suppressed rule discovery in the Wason 2-4-6 task.

## The family question

No new family is recommended. Track s1 proposed a "source evaluation" family only if Lateral source check is built. Tracks g1, g2 and s3 said one well-evidenced method is not a family. No look supported the "learning and knowledge testing" family that one wave-4 run proposed.

## What this research does not establish

- The searches have gaps. A verifier found a randomized null on the one build candidate that the engine and both looks that searched it had missed.
- The grade for source-reliability grading is conditional on a closed-access paper that nobody read (Irwin and Mandel 2019).
- The grade of P for analogical comparison of cases is a pick between two defensible grades. Both agents named C as the runner-up.
- The stakeholder grid's verdict rests on one judgment about risk and not on a finding. Two of the engine's three grounds against a build were withdrawn after verification, and the verifier agreed at medium-low confidence.
- Nobody read Mendelow's 1981 paper. Its abstract names power and dynamism, a 2024 paper says his grid crossed power and interest, and the conflict is open.
- Every lead is single-vendor. An external run in ChatGPT or Gemini with the same brief would be a further, independent run.
- The fold rows are unvetted, and their tiers are floors proposed by researchers who read snippets. Reading the target pages changed two of thirteen fold recommendations, so an unread target is a real gap.
- Absence claims are weak. "No outcome study found" means two or three researchers with about twenty searches each did not find one.
- The venue-by-venue sweep of the language-model literature was partial. Track s2 used 20 of its 35 searches and did not browse any proceedings index.
- Areas the looks named as not searched include severity testing, bow-tie diagrams as a method of their own, the Strategic Choice Approach, and the low-effort families (facilitation, and self and team awareness).
