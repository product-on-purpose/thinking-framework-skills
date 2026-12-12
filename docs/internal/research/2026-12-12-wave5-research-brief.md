# Deep research brief: new thinking methods for an evidence-graded skill library (wave 5)

The appendix at the end of this document lists every method the library has already evaluated. It is part of this brief, so read all of it before you start.

---

## Who this research is for

You are researching for thinking-framework-skills, an open library of thinking methods. Each method is written as a skill that an AI agent can execute, and the humans who work with those agents use the methods too. Every method in the library carries an honest grade of its evidence. It also produces a concrete artifact, and it states when not to use it.

The library is public at https://thinking-framework-skills.productonpurpose.com. A machine-readable list of the same evaluated methods, with each one's disposition, is at https://thinking-framework-skills.productonpurpose.com/evaluated.json. That file omits aliases, so the appendix after this brief is the authoritative copy.

## Your task

Find thinking methods, and whole families of methods, that the library has not yet evaluated. Grade the evidence for each one honestly. Then judge whether it adds a cognitive move that the library does not already have. The appendix lists all 150 methods already evaluated, and nothing on it counts as new.

This is the library's fifth search. The first four took the obvious picks, the picks that several researchers agreed on, and most of the methods built for language-model agents. Expect a thin field. A short list of well-evidenced, distinct methods is a better result than a long list of near-duplicates. "This area has nothing new" is a valid finding, and so is "this lead folds into an existing method".

## What counts as a thinking method here

- It is a repeatable cognitive move that one reasoner, a person or an AI agent, can carry out on a problem in a single working session.
- It produces a concrete artifact, such as a matrix, a ranked list, a map, a register or an estimate.
- It works across domains. A method tied to one profession, such as clinical diagnosis, UX evaluation or legal procedure, is out of scope unless its core move transfers. Product-management methods belong to a sibling library and are out of scope here.
- It is not a personality instrument, a software tool, or a group ritual that needs several live people. Group-only facilitation methods have folded or been excluded every time so far, because an agent cannot run a room. Propose one only if a single reasoner can perform its core move.

## Where to look

The areas below are in priority order. Budget your searches so that every area you are responsible for gets some. If your budget runs out, say which leads you did not reach. Do not grade a lead that you did not search.

### 1. Ten leads held over from the fourth search

Each of these came up in the fourth search, and none reached agreement between two researchers. Most had one proposer only, and one drew a build vote and a reject. Each one needs an independent second look. The earlier grades and dispositions are withheld on purpose, so judge each lead from its sources. Give every one a disposition, even when it is "fold into" an existing method or "reject".

| Lead | The move, in one line |
|---|---|
| Lateral source check (lateral reading; SIFT) | Leave a source, and check what other sources say about it, before reading it closely. |
| Analogical comparison of cases | Set two cases side by side and align them, to draw out the structure they share. |
| Split-the-space next test (half-split troubleshooting; bisection) | Choose the next test that divides the remaining candidate causes most evenly. |
| Paradigm-case line-drawing (casuistry; the line-drawing method) | Place a disputed case between a clear acceptable case and a clear unacceptable one, feature by feature. |
| Novice action walkthrough (Cognitive Walkthrough, generalized) | Step through a procedure as a first-time actor, and ask at each step whether that actor would know what to do. |
| Retrieval practice (the testing effect) | Recall material from memory instead of reading it again. |
| Stakeholder power-interest grid | Place each party on a grid of power against interest, to decide whom to engage and how. |
| Ecocycle planning (portfolio lifecycle map) | Place each activity in a portfolio on a loop of birth, maturity, creative destruction and renewal. |
| Polya's "specialize" heuristic | Solve a simpler special case first, then carry the result back to the full problem. |
| Moral reframing | Restate a position in terms of the moral values of the audience that opposes it. |

### 2. Leads that no researcher reached in the fourth search

The fourth search ran out of budget before it reached these. None of them has a grade.

- The universalization test: ask what would happen if everyone acted this way.
- Critical ignoring: decide by design which sources not to read.
- Source-reliability grading: rate a source's reliability and an item's credibility on separate scales, as the Admiralty or NATO system does.
- Debiasing of affective forecasts, beyond the targeted-narratives fold that the appendix records.
- Moral imagination exercises, the creative middle way, and moral case deliberation (the dilemma method).
- Shared or team mental model elicitation, in a form that one reasoner can run.
- Positive deviance, also called bright-spots analysis: study the cases that already succeed under the same constraints.
- Aids to generating hypotheses, as distinct from testing them.
- Checking a result by the inverse operation.

### 3. Families the library covers thinly

The counts come from the library's registry on 2026-12-12. A family can be thin because nobody searched it, or because its methods fail a scope rule. The two cases deserve different effort.

| Family | Evaluated | Shipped | Why it is thin | Effort |
|---|---|---|---|---|
| Ethics and values deliberation | 5 | 4 | Thinly searched. Only five methods have ever been evaluated. | High |
| Strategy and opportunity | 12 | 2 | Four entries are product-management scope and four are documented with caveats. One of the two shipped methods is graded X. | High |
| Meta-thinking and reflection | 8 | 3 | Two entries are chains of existing skills, and three reflection formats folded into shipped methods. | Medium |
| Perspective-shifting and multi-lens | 8 | 3 | Three leads folded into shipped methods, one is excluded, and one is documented with caveats. | Medium |
| Risk, failure, and resilience | 9 | 4 | Five leads folded into shipped methods, two of them into Premortem. | Medium |
| Facilitation and group structures | 5 | 0 | Thin by rule: group-only methods are excluded. The fourth search covered it. | Low |
| Self and team awareness | 14 | 0 | Thin by rule: most entries are personality instruments. The fourth search covered it. | Low |

For the two low-effort families, propose a method only if one reasoner can perform its core move and the move has evidence of its own.

### 4. Methods developed for, or tested on, language-model agents

Look for structured prompting and reasoning protocols that have controlled evaluations. The section "Evidence for language-model agents" sets a stricter bar than the fourth search used. Most protocols published up to 2024 have already been screened, and the list is in the next section. Concentrate on three things:

- protocols first published in 2025 or 2026;
- replications of the earlier protocols on current reasoning-tuned models, which the fourth search did not reach;
- controlled studies of a person using one of the appendix's methods with and without an AI partner.

Expect most protocols to fold into an existing method. Propose one only if its move is distinct.

### 5. Work published or changed since the fourth search

The fourth search ran on 2026-10-19. Search tools index recent work late, so the window here starts earlier than that date. Search for work published from 2026-07-01 onward, in any area of this brief. Give priority to these kinds of source:

- meta-analyses, systematic reviews, registered reports and multi-lab replications of interventions on reasoning, judgment, decision making or critical thinking;
- direct tests of a method that the appendix lists, whether positive or null;
- retractions, corrections and failed replications that touch a method in the appendix.

Search the main venues for each literature, not only general web results. For agent studies, those are the ACL, EMNLP, NAACL, NeurIPS, ICLR and ICML proceedings, and arXiv. For human studies, they are the journals of psychology, decision science, education research and management science. Give the publication date of every source you cite from this window.

### 6. Professional canons the library has not mined

Some professions teach reasoning moves that transfer outside the profession. Look for a single transferable move, not the whole professional method. The examples below are places to check. None of them is endorsed or graded here.

- Safety and reliability engineering: guide-word hazard studies, fault trees, bow-tie diagrams.
- Clinical reasoning: diagnostic time-outs and structured reflection on a diagnosis.
- Intelligence tradecraft, beyond the structured analytic techniques the appendix already lists.
- Forecasting training, beyond reference classes and calibration, which the appendix already lists.
- Statistics and scientific method: strong inference, severity testing, sensitivity analysis, multiverse analysis.
- Strategy and planning under uncertainty: real-options reasoning, and Assumption-Based Planning. The library has no entry for Assumption-Based Planning. One line in its Robust Decision Making entry says What Would Have to Be True carries its load-bearing assumptions. Say whether any move remains beyond that.
- Operations research and problem structuring methods.

### 7. Any family the appendix does not cover

Name the gap and justify it. Two points from earlier searches bear on this. In the fourth search, one researcher proposed a family for learning and knowledge testing, and another argued against it. Three leads in this brief evaluate sources: Lateral source check, source-reliability grading and critical ignoring. No existing family covers source evaluation. Say whether either is a real gap.

## Already judged, so do not re-propose

Four groups of methods are closed. Re-argue one only if you found evidence that the earlier search did not have, and put it in the output section for new evidence on methods already judged.

**1. Everything in the appendix.** That is 150 methods with their aliases.

**2. Folds judged in the third search, which the appendix does not name.** Pre-Parade (catastrophic success mapping), SAST (strategic assumption surfacing and testing), QOC (questions, options and criteria) and design rationale capture, Cone of Plausibility, Consider-the-Opposite, Multiple-Explanation (consider-an-alternative), and Indicators and Signposts.

**3. Rejections recorded in the fourth search, which the appendix does not name.** Peer Instruction as a group teaching method, Most Significant Change, prompted self-explanation, Algorithmic Impact Assessment and Ritual Dissent.

**4. Methods that one researcher screened in the fourth search.** Each call below is one researcher's judgment. It is not a library disposition, and no second researcher checked it. Do not spend budget on these unless you hold evidence from 2025 or later that could change the call.

| Screened call | Methods |
|---|---|
| Fold into Issue Trees | Least-to-Most prompting; Plan-and-Solve; Decomposed Prompting; Self-Ask |
| Fold into Dialectical bootstrapping | Self-Consistency; Universal Self-Consistency; SelfCheckGPT |
| Fold into Structured Self-Critique | Self-Refine; the joint variant of Chain-of-Verification; metacognitive prompting |
| Fold into Draft-blind verification | Factored critiques; premise-isolated step verification; backward self-verification; System 2 Attention; SimToM; self-help debiasing |
| Fold into After Action Review | Reflexion |
| Fold into Fermi estimation or Expected-value / decision-tree | Program-aided reasoning (PAL, Program of Thoughts); a value-of-information check |
| Fold into Problem Restatement | Rephrase and Respond; appreciative reframing (Appreciative Inquiry) |
| Fold into Abstraction Laddering | Step-Back prompting; the value specification hierarchy |
| Fold into Far-analogy ideation | Analogical prompting |
| Fold into Red Team / Blue Team or Dialectical bootstrapping | Multi-agent debate |
| Fold into Parallel Perspectives Review or Role-storming | Solo Performance Prompting; persona or role prompting; perspective-taking prompting; solo Troika consulting |
| Fold into Argument Mapping or Analysis of Competing Hypotheses | Maieutic prompting; hypothesis-driven AI assistance; explanation without a recommendation; Deliberative AI |
| Fold into Belief-update routine | Cognitive forcing (decide before seeing AI advice) |
| Fold into Ladder of Inference Check | AI-framed questioning; cognitive restructuring and thought records |
| Fold into SWOT | Force field analysis |
| Fold into WOOP / MCII | Implementation intentions |
| Fold into Objectives-first alternative generation | The personal values card sort |
| Fold into Interest-based negotiation | Conflict mapping |
| Fold into Contradiction / Tension Mapping | Wicked Questions |
| Fold into Speculative harms and anti-goals | Value scenarios and Envisioning Cards; Consequence Scanning |
| Fold into Consider the unknowns | The mechanistic explanation check (illusion of explanatory depth); explain-to-a-novice |
| Fold into Decision Option Review | The Mediating Assessments Protocol and decision hygiene |
| A chain of existing skills | The ethical cycle |
| Reject | Skeleton-of-Thought; contrastive chain-of-thought; instructions to ignore irrelevant information; thought-experiment counterfactual prompting; the Johari window; RACI and decision-rights mapping; ethical sensemaking strategies as a checklist; self-explanation and elaborative interrogation as study techniques; unpacking as an accuracy method |

## How to grade evidence

Use this seven-tier scale. Grade the evidence for the method's actual move, not for a related method.

| Tier | Meaning |
|---|---|
| S | Strong research: replicated experimental or meta-analytic support. |
| M | Moderate: real evidence, but narrower, correlational, or field-based. |
| P | Practitioner: widely used and defensible, without strong controlled evidence. |
| V | Vendor or commercial: originates from a consultancy or a branded methodology. |
| A | Anecdotal: case reports and testimonials. |
| C | Conceptually plausible but under-tested: reasonable, not yet demonstrated. |
| X | Poor or contradictory: the evidence cuts against it. |

Apply these rules. The first eight carried over from the fourth search. The last six are new, and each one answers an error that the library's own vetting found afterward.

- **Pedigree is not outcome evidence.** A famous author, a long history or philosophical centrality does not raise a grade. Neither does use by militaries, intelligence agencies or large firms.
- **Methodological standing is not outcome evidence.** A method that is rigorous as a research method has not thereby been shown to improve a reasoner's judgment.
- **"A language model can follow it easily" is not evidence.** Programmability says nothing about whether the method improves the reasoning.
- **Split or borrowed evidence takes the lower grade.** Evidence can be split, or borrowed from a related method or from studies of people. Either way, give the lower grade and say why.
- **Name every source.** Give the authors, year and venue, plus what was measured, the sample size and the effect. Quote the abstract or the result word for word where you can.
- **Never give an untraceable statistic.** If a number has no named primary source, say that it is untraceable instead of using it.
- **Report negative results as prominently as positive ones.** That covers null results, failed replications, retractions and corrections.
- **Label vendor numbers.** Mark any figure that comes from a company selling the method or training in it.
- **Grade the form that one reasoner runs in one session.** State the tested form and the session-sized form separately. The tested form may be coached, run in a group, spread over weeks, or applied to a whole text. If the two forms differ, the session-sized form takes the lower grade. This gap lowered four grades in the library's last vetting round.
- **Say who judged the outcome.** State whether independent or blind raters scored it, or whether participants rated themselves. Where only self-ratings support a result, say so and grade conservatively.
- **Say how independent the evidence is.** Note when every study comes from the method's originators, from one laboratory, or from authors affiliated with a seller of the method.
- **A direct test of the move outranks a test of the package around it.** If a direct test exists and it is null, say so first.
- **Label how deeply you read each source.** Use one of four labels: full text, abstract only, search-result snippet, or a tool's summary of the page. A snippet or a summary is not a first-hand read. If a page refused you, name it as a gap.
- **Give an identifier and a status check for every load-bearing source.** Give its DOI or arXiv identifier. Say whether you checked for a retraction or a correction, and where you checked.

If you cannot find a method under the name this brief gives, say that plainly. Do not grade the nearest method in its place.

## Evidence for language-model agents

For each candidate, report separately whether any study tests the method when a language-model agent performs it, or when people use it with one. Give the study, the model, the task, the comparison condition and the result. A preprint counts, but label it as a preprint. If you find nothing, write "no language-model study found" rather than leaving the line out.

Keep the two kinds of evidence apart. Agent evidence must not raise the human-evidence grade, and human evidence must not raise the agent line. If a candidate's stronger evidence is agent evidence, say so in its first line, because the library treats that case separately.

Report these four things for every agent line. Where one is missing, say which, and grade the line conservatively.

- **A matched comparison.** The baseline used a similar number of model calls or tokens. A protocol that makes five calls has not beaten a single call until it beats five plain calls.
- **An ablation that isolates the move.** The study removes the step that the method claims as its own and shows the loss.
- **A second group.** Say whether a group independent of the authors reproduced the result. Mark authors from a model provider's laboratory, because their figures may be vendor figures.
- **Current models.** Name the models tested. Say whether any test used a reasoning-tuned model from 2025 or later, and whether the gain held there.

## How to judge distinctness

The library ships a method only if it adds a move that no existing method makes. As a rule of thumb, a candidate counts as distinct only if it shares no more than about a fifth of its working mechanism with any single existing method. Every such fraction is a judgment and not a measurement, so state what you counted. For each candidate:

- Name the closest one or two methods from the appendix.
- State the single move the candidate adds. Then say why the closest methods cannot produce that move, even when used together or in sequence.
- Name the situation in which someone would ask for this method.
- Give your confidence in the distinctness call as high, medium or low.

If you can open the library's page for the closest methods, read it before you judge. If you judged from the appendix entry alone, say so.

If you cannot name the added move, the right disposition is "fold into" the closest method. A fold is a useful finding, not a failure. For every fold, add two things. First, say exactly what the fold would add to the target method: one step, one question, or nothing. Second, check that the target method accepts the situation in which someone would ask for the folded method. A fold target that nobody would reach from that situation is the wrong target.

## Intellectual property

Say whether the method's name is generic, academic, or a trademark or brand. For a branded method, name the owner, and say whether you saw a registration record or only a mark on a web page. The library documents branded methods under a descriptive name.

## Output format

1. **Summary.** Give five to eight bullets covering the strongest candidates, any proposed new family, and the overall yield.
2. **Candidates, ranked by evidence and distinctness together.** Give each candidate these fields, in this order:
   1. Name, and its aliases.
   2. Family: one from the appendix, or a proposed new family with a one-sentence rationale.
   3. Mechanism: the move in two or three sentences, and the artifact it produces.
   4. Human evidence: the tier, then the named sources. Each source carries its identifier, its read-depth label, who judged the outcome, and its retraction check.
   5. Language-model evidence: the four requirements above, or "no language-model study found".
   6. Distinctness: the closest existing methods, the added move, the situation that calls for it, and your confidence.
   7. IP: generic, academic, or branded (with the owner).
   8. Disposition: build, fold into (name the method and what the fold adds), document only (worth a library page, not a skill), or reject. Add a one-sentence reason.
3. **The ten held-over leads.** Give each one a disposition in the same fields, even when the entry is brief.
4. **The leads that no researcher reached.** Give each one a disposition in the same fields, or write "not searched".
5. **New evidence on methods already judged.** Use this section for any method in the appendix, or in the closed groups above, when you found evidence the earlier searches lacked. Say whether the evidence supports the existing disposition or grade, or argues for changing it. Include retractions and corrections here.
6. **What you could not search.** List every lead you ran out of time or search budget for. Say so plainly, and do not grade it.
7. **Caveats.** Say where your grading or your distinctness calls are weakest.

Write in full sentences. Do not inflate a grade to make a candidate look stronger. A candidate graded P, with an honest statement of when not to use it, is more useful than one graded S without support.
