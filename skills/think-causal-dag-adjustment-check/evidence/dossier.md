# Evidence Dossier: Causal DAG Adjustment Check

> The single source of truth for the `causal-dag-adjustment-check` skill. The `SKILL.md`, the
> sidecar (`skill.meta.yml`), and the eval cases all derive from this file. If a claim is not
> here, it does not belong in the skill. It is a condensed form of the vetted research record at
> `frameworks/causal-dag-adjustment-check/dossier.md` (vetted 2026-10-20, admitted 2026-11-03),
> which stays in place as the longer record.

| | |
|---|---|
| **Skill** | `thinking-framework-skills.causal-dag-adjustment-check` (installable name `think-causal-dag-adjustment-check`) |
| **Family** | systems-and-consequences |
| **Evidence tier** | **P** (practitioner): the rules are proven and widely used, there is no controlled outcome study, and the evidence is transferred from human health research |
| **Confidence** | High that the graphical rules are mathematically valid given a correct graph. Low that running the check improves anyone's causal judgment, and lower still that it does for an agent. |
| **Status** | active (authored 2026-11-30 from the research dossier; no source was re-read first-hand in this build) |

## 1. The mechanism (what actually does the work)

The check tests whether an observational comparison can carry the causal claim someone makes from it. "Observational" means nobody assigned the exposure. It has two halves, and the second half is the reason the library carries it.

1. **Name the claim and the comparison as actually made.** State the exposure, the outcome, and everything the comparison filtered on or controlled for.
2. **Draw the assumed causal graph.** The graph is a directed acyclic graph (DAG). Each arrow says "this directly influences that", and no chain of arrows loops back to its start.
3. **Give every other variable its structural role.**
   - A **confounder** is a common cause of the exposure and the outcome. It opens a back-door path that the comparison must block.
   - A **mediator** lies on the path from the exposure to the outcome. Adjusting for it removes part of the very effect being estimated.
   - A **collider** is a variable where two arrows on one path meet head to head. Under the controls and filters actually used, a path is open only if every collider on it (or a descendant of that collider) is conditioned on and no non-collider on it is conditioned on. So adjusting for a collider, or selecting the sample on it, can open a closed path and manufacture a non-causal association. Collider status belongs to a path, not to a variable: one variable can be a confounder on one path and a collider on another, and a variable measured before the exposure can still be a collider.
   - A **proxy** is a measured surrogate of an unmeasured variable that does not itself lie on the back-door path. Adjusting for it can narrow that path, but it does not close it. A measured variable that lies on the path (A in exposure <- A <- U -> outcome) is not a proxy, because conditioning on it blocks the path.
4. **Choose the adjustment set.** The set must contain no descendant of the exposure (a variable reached by a directed path from it), and with the whole set and every retained filter conditioned on, it must block every back-door path and every other non-causal path that a control or filter opens. Each stratum of the set must also be able to hold both exposed and unexposed units, a structural overlap question rather than a computation. Pearl (1995) proved that a set meeting this back-door criterion is sufficient to identify the effect, provided the graph is correct. When no set of measured variables blocks every back-door path, the best measured set is partial, and the comparison has no sufficient back-door adjustment set among the measured variables. That verdict says only that the back-door search failed; other identification strategies, such as the front-door criterion, are outside this skill.

The move reads the shape of the graph. It needs no structural equations, no numbers and no computation. Pearl describes a ladder of causation: association, intervention and counterfactual. This check reasons about the second rung: what a comparison would need in order to estimate the effect of intervening on the exposure. It never computes that effect, and it never computes a third-rung counterfactual.

## 2. Lineage

The method comes from Judea Pearl's work on causal diagrams, stated in "Causal diagrams for empirical research" (*Biometrika* 82(4), 1995: 669-688). Greenland, Pearl and Robins brought causal diagrams into epidemiology (*Epidemiology*, 1999). Hernan and Robins's textbook *Causal Inference: What If* and Rohrer's "Thinking clearly about correlations and causation" (*Advances in Methods and Practices in Psychological Science*, 2018) are the plain teaching routes. The research record notes that the bibliographic details of Pearl (1995), the 1999 paper, the textbook and the Rohrer tutorial were not re-checked.

"Causal DAG" and "back-door criterion" are generic academic terms. The method is documented descriptively, credited to Pearl, and not branded (no trademark). The registry entry carries the attribution.

## 3. What the evidence shows, and what it does NOT show

**What is strong, and why it does not set the tier.** The graphical rules are mathematically proven. Pearl (1995) gave the back-door criterion as a sufficient condition for identification from observational data, given a correct graph. The methods literature documents the harms that the second half prevents. Adjusting for a mediator biases an estimate of the total effect, which Schisterman, Cole and Platt (2009) named overadjustment bias. Conditioning on a collider creates spurious associations, which Elwert and Winship (2014) reviewed as endogenous selection bias. This work proves validity and documents real biases. It does not show that a person or an agent who runs the check reaches better causal judgments. Grading on it would launder pedigree into outcome evidence, which is why one external research run's S grade was rejected.

**What sets the tier: wide use, and no outcome trial.** Tennant and colleagues (2021) reviewed 234 applied health articles that reported using DAGs. Only a fifth (48 articles) stated their target estimand, and about half reported the adjustment set their DAG implied. The authors found substantial variation in how DAGs were used and reported. The research run found no controlled study that tests whether drawing a DAG improves a person's causal judgment against a comparison group. P in this library means widely used, codified and defensible, without strong controlled evidence. The neighbors process-tracing, qualitative comparative analysis and causal-loop-diagrams are governed at P on the same footing.

**The one asymmetry: cautionary evidence about novice execution.** Ellison (2021) taught 85 medical undergraduates to classify covariates by their order in time and then to draw a DAG. Of the students who completed the classification task, 84.5% misclassified at least one covariate. Confounders were rarely misclassified, at roughly 3 to 4%. Mediators were misclassified at roughly 49 to 57%, and competing exposures at roughly 62 to 68%. Of the models the students' DAGs would have informed, 50 of 66 would have produced biased estimates of the total effect. The abstract prints this as 76.8%, but 50 of 66 is 75.8%. The study is uncontrolled and single-site, and its author ran it as a teaching exercise. The earlier preprint (Ellison 2020) reports a same-subjects before-and-after gain in fully correct classification, from under 15% to over 35%, with no control group, and every DAG still held at least one substantive technical error. At most this shows that drawing the graph did not make classification worse.

Ellison measured students' classifications and the models their graphs implied, not adjustment anyone performed, and competing exposures were misclassified more often than mediators. The skill's quality checklist still tests the mediator half hardest, because adjusting for a misread mediator is the error that biases an estimate of the total effect (Schisterman, Cole and Platt 2009). The cautionary evidence does not push the grade down to C, because C means conceptually plausible but undertested, and this move has been tested in use. It does not reach X, because nothing contradicts the rules. The evidence shows people applying them badly.

**The failure the check targets is real in people.** Rehder and Waldmann (2017) found that people reasoning about causal networks often deviate from explaining away and screening off, the inferences that govern colliders and blocked paths. The deviations were larger when a scenario was described in words than when it was learned from data. This is descriptive evidence about the error. It does not show that drawing a DAG corrects the error. It matters for agents because agents receive causal claims as prose.

**The agent line (labelled separately; mixed; it cannot raise the grade).**

- **CLadder (Jin et al. 2023).** The benchmark supplies the graph and the numbers in the prompt. A prompt that makes GPT-4 extract the graph and formalize the estimand first reached 70.40%, which the paper states is 8.37 points above plain GPT-4. An earlier arXiv version reported 66.64%, a 2.36-point gain, so the figures vary by paper version. The task is a cousin of this move, not the move itself: it requires numeric computation and includes third-rung counterfactual questions, which this skill excludes.
- **Corr2Cause (Jin et al. 2024).** Seventeen models performed close to random at inferring causal structure from statements of correlation.
- **Huntington-Klein and Murray (2024, preprint).** Against a published trial analysis's expert-chosen confounders, language models performed only "mediocrely" at naming them, and some labelled very high shares of variables as confounders.
- **Aziz and Brookhart (2025).** Model-drafted DAGs for a cardiovascular case study omitted variables and cited hallucinated sources. The authors concluded that current models cannot replace a domain expert, though they may help as a brainstorming tool.

Taken together: graph-first reasoning can help when the graph is supplied, and a model's own recall is an unreliable source for the graph. That finding sets the skill's first wall. The user supplies the structure, or the skill records each arrow as a flagged assumption, and the skill then applies the rules.

**Excluded under the evidence rule.** No claim of the form "DAG-guided adjustment reduces bias by N%" or "DAG use improves causal judgment by N%" appears anywhere in this skill, because no primary source measures either.

## 4. Transferred-evidence flag (required honesty)

All the human evidence comes from trained analysts and students in health research. None of it tests the lightweight, no-numbers check run by or with an AI agent, or applied to a business or policy claim. The evidence is transferred from human contexts and is not validated for AI-augmented use. By the library's rule, transfer caps the grade at P, which is where the human evidence already sits.

What the agent adds is not a better graph. It enforces the structure (every arrow tagged with its basis, every role named with its path), keeps the mediator and collider rules from being skipped, and produces a durable artifact that a domain expert can correct. The agent-assisted use is untested as a method, and the first wall exists for that reason.

## 5. When it works / when it fails (drives the eval negative cases and "When NOT to Use")

**Works best when:**

- Someone draws a causal conclusion from data nobody randomized ("users who adopt X retain better", "teams on this tool had fewer incidents").
- An analysis "controls for" a list of variables and nobody has asked whether each one belongs there. The default of controlling for everything available is exactly what the mediator and collider rules correct.
- The sample was filtered: only survivors, hires, renewers or respondents were kept, and the filter may itself be a common effect of the exposure and the outcome.
- Two people disagree about a causal claim, and drawing the graph shows which arrow they disagree about. Digitale, Martin and Glymour (2022) advise checking whether conclusions shift across several plausible graphs.

**Fails or misleads when (these become the "When NOT to Use" walls):**

- **The graph is an assumption, not a finding.** A correct adjustment set on a wrong graph is still wrong. The output must give each arrow's basis and say whether a plausible alternative graph changes the adjustment set.
- **An unmeasured common cause exists, and no measured variable blocks its back-door paths.** No drawing removes it. A measured variable on every one of its back-door paths can still block it (exposure <- A <- U -> outcome, with A measured), so the honest output is "no sufficient back-door adjustment set among the measured variables" only when every eligible measured set leaves one of its paths open. Then the output says what would be needed: measuring the confounder, or a full blocking set, before the exposure, or an experiment. A proxy narrows the bias but does not close the path.
- **Novices misclassify roles other than the confounder.** Students misclassified mediators and competing exposures far more often than confounders (Ellison 2021). For every mediator or collider named, the output states the exact path that makes the variable one.
- **An agent's own recall is not a reliable source of arrows** (Huntington-Klein and Murray 2024; Aziz and Brookhart 2025). The skill never presents a graph it generated as a finding.
- **The exposure was randomized.** Random assignment answers the back-door question by design. Run an experiment instead when one is cheap; the sibling pm-skills library covers it (`measure-experiment-design`, `measure-experiment-results`). The only residual check after randomization is not to condition on anything the treatment could have affected.
- **The situation feeds back on itself.** A DAG cannot contain a loop. `think-causal-loop-diagrams` covers feedback.
- **The question is about one case.** "Why did this particular outage happen?" belongs to `think-process-tracing`.
- **The task is estimation.** The check says what a comparison needs. It does not compute an effect, a probability or a counterfactual, and it does not discover the graph from data.

## 6. Output artifact

A **causal adjustment audit**, with these parts:

1. The claim, and the comparison as actually made, including its filters and controls.
2. The assumed DAG as an edge list, each edge tagged with its basis: user-stated, cited, or assumed.
3. A role table labelling each variable as confounder, mediator, collider, descendant of the exposure or of a collider, proxy (a surrogate of an unmeasured variable, not on the path), or other, with the path that gives it that role on each path.
4. The adjust-for set, labelled partial when a back-door path stays open, and the must-not-adjust list, each entry with its reason.
5. A selection check on every filter applied to the sample: what drives inclusion, which node is conditioned on, and the path that opens.
6. The open problems: unmeasured common causes, and any plausible alternative graph that changes the adjustment set.
7. A verdict: the comparison as made is likely biased (and how), adequate under the stated graph, or no sufficient back-door adjustment set among the measured variables.

## 7. Sources

1. Judea Pearl, "Causal diagrams for empirical research," *Biometrika* 82(4) (1995): 669-688. States the back-door criterion and proves that it suffices for identification, given a correct graph. Establishes validity, not better judgment. (Foundational; not outcome evidence. Bibliographic details not re-checked in the research run.)
2. Enrique F. Schisterman, Stephen R. Cole and Robert W. Platt, "Overadjustment bias and unnecessary adjustment in epidemiologic studies," *Epidemiology* 20(4) (2009): 488-495. Defines overadjustment bias: adjusting for an intermediate variable on the causal path. (Methodological.)
3. Felix Elwert and Christopher Winship, "Endogenous selection bias: the problem of conditioning on a collider variable," *Annual Review of Sociology* 40 (2014): 31-53 (some citations give 31-51). A review of collider bias, also called M-bias, selection bias or Berkson's bias. (Methodological review.)
4. Peter W. G. Tennant and colleagues, "Use of directed acyclic graphs (DAGs) to identify confounders in applied health research: review and recommendations," *International Journal of Epidemiology* 50(2) (2021): 620-632. A review of 234 applied health articles that used DAGs. (Adoption evidence.)
5. George T. H. Ellison, "Might temporal logic improve the specification of directed acyclic graphs (DAGs)?," *Journal of Statistics and Data Science Education* 29(2) (2021): 202-213; the earlier preprint is on medRxiv (2020). An uncontrolled teaching study of 85 medical undergraduates. (Cautionary evidence on novice execution.)
6. Bob Rehder and Michael R. Waldmann, "Failures of explaining away and screening off in described versus experienced causal learning scenarios," *Memory & Cognition* 45(2) (2017): 245-260. (Descriptive evidence of the failure the check targets; the journal volume and pages were not re-checked in the research run.)
7. Zhijing Jin and colleagues, "CLadder: Assessing causal reasoning in language models," NeurIPS 2023 (arXiv 2312.04350). (Agent line; transferred task.)
8. Zhijing Jin and colleagues, "Can large language models infer causation from correlation?," ICLR 2024 (arXiv 2306.05836). (Agent line; negative.)
9. Nick Huntington-Klein and Eleanor J. Murray, "Do LLMs act as repositories of causal knowledge?," arXiv 2412.10635 (2024, preprint). (Agent line; negative.)
10. Maryam Aziz and M. Alan Brookhart, "Can contemporary large language models provide the domain knowledge needed for causal inference? Evaluating automated causal graph discovery through an ASCVD case study," *Clinical Epidemiology* 17 (2025): 863-873. (Agent line; case study.)
11. Jean C. Digitale, Jeffrey N. Martin and M. Maria Glymour, "Tutorial on directed acyclic graphs," *Journal of Clinical Epidemiology* 142 (2022): 264-267; PubMed 34371103. (Practitioner guidance.)

> **Verification status:** provenance is stated, not upgraded. The research record this dossier condenses read no abstract or full text first-hand: each figure was displayed in a web-search result summary and attributed to the source named. No figure here has been re-read against a primary source in this build, so none carries a dated first-hand check, and this dossier has no Reviewed row. Where a result showed only surnames, the research record completed the author first names and initials from prior knowledge. The bibliographic details of Pearl (1995), the 1999 paper, the textbook and the Rohrer tutorial were not re-checked in the research run, and neither were the journal volume and pages of Rehder and Waldmann (2017). The Digitale, Martin and Glymour PubMed number (34371103) is carried from the research record. The Ellison 76.8% versus 75.8% discrepancy is the research record's own arithmetic on the abstract's counts, not a second source. The CLadder figures vary by paper version, as stated above.
