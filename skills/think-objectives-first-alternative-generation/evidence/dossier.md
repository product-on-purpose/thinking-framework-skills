# Evidence Dossier: Objectives-First Alternative Generation

> The single source of truth for the `objectives-first-alternative-generation` skill. The
> `SKILL.md`, the sidecar (`skill.meta.yml`), and the eval cases all derive from this file. If a
> claim is not here, it does not belong in the skill. It is a condensed form of the vetted
> research record at `frameworks/objectives-first-alternative-generation/dossier.md` (vetted
> 2026-10-20, admitted 2026-11-03), which stays in place as the longer record.

| | |
|---|---|
| **Skill** | `thinking-framework-skills.objectives-first-alternative-generation` (installable name `think-objectives-first-alternative-generation`) |
| **Family** | decision-and-option-evaluation |
| **Evidence tier** | **P** (practitioner), narrow. The honest read is split by step: objective completeness is M, objective-cued generation is M at most and leans lower, the means-ends sort is C, and better final decisions are not shown. P governs because one rater question in the generation evidence is open. |
| **Confidence** | Medium that people omit objectives they hold and that a warning plus a recognition check recovers some of them. Low to medium that objectives raise the number and quality of alternatives. Low that the whole move improves decisions, which no study tests. Lower still for an agent running it. |
| **Status** | active (authored 2026-11-30 from the research dossier; the sources were seen at abstract or publisher-release level on 2026-10-20, and in this build only the Siebert and Keeney (2015) abstract was re-read first-hand, on 2026-11-30) |

## 1. The mechanism (what actually does the work)

Most decisions start from the options already on the table, and the criteria are chosen afterwards to compare them. This skill reverses the order. It has two halves, and the second half depends on the first.

1. **A completeness challenge on the objectives, before any option exists.** The decision maker lists what they want from the decision, unaided. The list is then challenged on the assumption that it is incomplete: first a direct warning that people usually leave out objectives they hold, then a recognition check against category names or a master list for this kind of decision. Each objective the check recovers is added and marked as recovered.
2. **Each fundamental objective, alone, as a generator of alternatives.** A one-question means-ends sort separates objectives valued for their own sake (fundamental objectives) from objectives that matter only because they serve another objective on the list (means objectives). For each fundamental objective in turn, the question is: "what alternative would serve this objective best, if it were the only one?" Each alternative is tagged with the objective that produced it, and the means objectives linked to that objective serve as seeds.

The durable move is the order and the cueing, not the hierarchy diagram. The skill never scores or chooses between the alternatives (`think-decision-option-review` runs afterwards, with the objective set as its criteria), and it never combines alternatives into configurations (`think-morphological-analysis`).

Three design rules come from the agent evidence rather than the human studies.

- **The decision maker's own list comes first.** A model's suggested objectives arrive afterwards, as recognition candidates, never as starting examples. Sample objectives were among the weaker prompts in Bond, Carlson and Keeney (2010).
- **A separate critique pass strips means objectives.** Model-generated objective sets include means objectives "even when explicitly instructed not to" (Simon and Siebert 2025), so the strip is a distinct pass and not an instruction to the generating pass. The pass is a design response to that finding. No study tests a strip pass of this kind.
- **Provenance travels with every objective.** The skill records whether an objective was stated unaided, recovered and confirmed by the decision maker, or only suggested by an agent. Alternatives are generated only from objectives the decision maker owns.

## 2. Lineage

The method is Ralph L. Keeney's. He set it out in *Value-Focused Thinking: A Path to Creative Decisionmaking* (Harvard University Press, 1992) and restated the procedures for creating alternatives from values in "Value-focused thinking: Identifying decision opportunities and creating alternatives" (*European Journal of Operational Research* 92(3), 1996: 537-549). It builds on the multi-attribute foundation of Keeney and Raiffa (1976), and its popular form is the PrOACT sequence in Hammond, Keeney and Raiffa (1999). The controlled studies come mainly from Samuel D. Bond and Kurt A. Carlson with Keeney (2008, 2010), and from Johannes Ulrich Siebert with Keeney (2015).

"Value-Focused Thinking" is Keeney's academic term. A Justia record of USPTO data shows a Class 41 service mark, registration number 1748989, registered in 1993 and cancelled in 1999 under Section 8. Justia is a third-party aggregator, and the USPTO's own record was not read on 2026-10-20. No live mark is known, so the method is documented under a descriptive name and the skill is not branded with the term. The registry entry carries the attribution to Keeney.

## 3. What the evidence shows, and what it does NOT show

All checks below were made on 2026-10-20 against abstract or publisher-release text as web search returned it, except the one dated 2026-11-30. No full text was read for this build.

| Step or claim | Honest read | Basis |
|---|---|---|
| Objectives are incomplete, and a challenge recovers them | M, independently replicated | Bond, Carlson and Keeney 2008 and 2010; Haag, Zürcher and Lienert 2019; León 1999 |
| Objectives used as cues widen the alternatives | M at most, leaning lower (P if the quality ratings were self-ratings and no judge-rated gain exists); the quantity effect is not uniform, and the rater question is open | Siebert and Keeney 2015; Butler, Scherer and Reiter-Palmon 2003; Selart and Johansen 2011 (contrary on quantity) |
| The means-ends sort, as a step on its own | C | No study isolates its benefit; it is Keeney's normative structure |
| Better final decisions | Not shown | Arvai, Gregory and McDaniels 2001 is too small and too coarse to carry it |
| Agent-drafted objective sets | One study of objective-set drafting and expert-guided critique, cautionary; no study tests an agent running the move | Simon and Siebert 2025 |

**Objective completeness (M).** Bond, Carlson and Keeney (2008) ran three studies on consequential personal decisions. Participants "consistently omitted nearly half of the objectives" they later identified as personally relevant, and the omitted objectives were rated "almost as important" as the ones participants generated unaided. A case study of strategic decision making at a high-tech firm replicated the result. Bond, Carlson and Keeney (2010) tested prompts in three experiments. Category names, and a direct challenge paired with a warning that important objectives are missing, helped most. Both raised the number of objectives without lowering their quality, and sample objectives helped less. Haag, Zürcher and Lienert (2019) is the independent field replication, with stakeholders in real wastewater-planning decisions. Its abstract concludes that most decision makers need help to generate their objectives and that adding a master list to plain brainstorming is a low-effort improvement.

**A conflict the skill carries, not resolves.** The Haag abstract names category cues as one of the interventions it tested and says a master list was the only one that substantially increased the objectives. That implies, without stating it, that category cues did not help substantially, which partly conflicts with Bond, Carlson and Keeney (2010), where category names helped most. The two studies differ in setting and in how the prompts were built. The skill therefore offers both a master list (when one exists for the decision type) and category names, and does not claim either is the stronger prompt. León (1999) is a second independent line: starting from values gave a more inclusive representation of the decision than starting from alternatives. That finding was seen only through Bond, Carlson and Keeney's (2008) summary.

**Objective-cued alternative generation (M at most, leaning lower).** Siebert and Keeney (2015) ran five studies of important personal decisions. In the first, participants identified fewer than half of the alternatives available to them, and the ones they missed were, on average, as good as the ones they found. In the other four, using objectives to stimulate the search raised the number and the quality of the alternatives created. So the gain comes from four of the five studies, all by the method's own authors. The abstract does not say whether participants or independent judges rated the quality. That rater question is open. If the ratings were participants' self-ratings and no judge-rated gain exists elsewhere, this half is P rather than M at most, and the open question is why the governing grade is P. The skill must not say that judges rated the quality gain.

**First-hand check, 2026-11-30.** The abstract was re-read from the University of Bayreuth repository record of the paper (eref.uni-bayreuth.de, eprint 36111). It says the first study found that decision makers identify less than half of their alternatives, and that the four other studies "confirm with high significance" that using objectives enhances both the number and quality of created alternatives. It says nothing about who rated quality. The full text is closed access: Unpaywall and OpenAlex list no open copy, the publisher page refused the request, and no repository copy was found. The methods section was therefore not read, and no study-by-study result is recorded here.

Butler, Scherer and Reiter-Palmon (2003) is independent support from creativity research. Presenting two conflicting objectives one after the other produced more solutions, more solution categories and more effective solutions than presenting them together or not at all. The study adds a qualification: effective solutions may be generated more efficiently by considering the objectives together. The prompt helped most for people low in need for cognition. Selart and Johansen (2011) is the contrary result on quantity. In an idea-management study with employees, the value-focused condition produced fewer ideas, and those ideas were rated higher for creativity and innovativeness. The quality direction therefore holds across three groups, and the quantity direction does not.

**The means-ends sort (C).** No study located isolates the benefit of separating fundamental objectives from means objectives. The rule comes from Keeney's normative account of a good objective set, which should be essential, non-redundant and decomposable. The step stays in the skill for a structural reason: without it, per-objective generation would generate from means as if they were ends, and the hand-off would give the comparison step overlapping criteria.

**Decision quality (not shown).** Arvai, Gregory and McDaniels (2001) compared eight value-focused workshop groups with six conventional groups on a salmon-habitat risk decision. The abstract reports "more thoughtful and better informed" decisions in the value-focused groups and does not describe how decision quality was measured. Fourteen groups cannot carry a general claim, and no other study located tests final decisions or outcomes. The skill claims a more complete objective set and a wider option set, and nothing more.

**Why not S, and why not M overall.** The outcomes are counts of objectives and alternatives, with rated importance or quality. Most samples are students making personal decisions. Most of the controlled line comes from one author network. The quantity effect on alternatives is contested by an independent study, and no study shows better decisions. The case for M is that these counts are the move's own claimed effect, the footing on which `think-consider-the-unknowns` ships at M. That case does not govern, because the library takes the conservative half of an open split. The row can return to M if the 2015 methods section shows that independent judges rated quality.

## 4. Transferred-evidence flag (required honesty)

Every human study above measured people, mostly on personal decisions, plus one corporate case and a public-planning field study. None of it tests an agent running the move, and the evidence is transferred from human studies and is not validated for AI-augmented use.

The human failure and the agent failure differ. The human failure is retrieval: people do not recall objectives they hold, and a warning plus a recognition list recovers some of them. Simon and Siebert (2025) is a study of objective-set drafting and expert-guided critique, not of an agent running the move. It compared objective sets from four commercial models with expert sets from six published decision analyses, scored on nine value-focused-thinking criteria. Their abstract reports that most model objectives are viable individually, but the sets as a whole are highly flawed, and that the sets include means objectives even when the model was told not to. Prompting best practice combined with decision-analysis expertise produced smaller, more focused and better-structured sets. The agent line neither raises nor lowers the human grade. It does define the guards: the decision maker's list first, a separate strip pass, and provenance on every objective.

The set-aside rule in `docs/internal/AUTHORING.md` is applied at three points: the options on the table are kept out of the objective steps, a separate pass strips means objectives from agent-suggested candidates, and each fundamental objective generates alternatives with the others set aside. The results behind that rule (System 2 Attention, SimToM) come from other tasks. No study tests a fresh context on objective elicitation or alternative generation, so the skill does not claim that the fresh pass is better here. It uses one where the host allows it, and it names the fallback otherwise.

What the agent adds is cheap structure: it enforces the order, applies the recognition check to every list, keeps provenance, and produces a durable sheet that a decision maker can correct. That is a claim about discipline, not about better decisions.

## 5. When it works / when it fails (drives the eval negative cases and "When NOT to Use")

**Works best when:** a consequential decision's option set came from whatever was at hand, and the choice feels like the least bad of two. It also helps when a decision opportunity rather than a problem is on the table, and when several stakeholders must say what they want before planning starts (the strongest field test is a public-planning case).

**Fails or misleads when (these become the "When NOT to Use" walls):**

- **The options are genuinely fixed.** A ratification vote or a forced binary choice leaves no room to create alternatives. `think-decision-option-review` compares, and `think-one-way-vs-two-way-door` sets the depth of deliberation.
- **The task is to score or choose.** This skill never weighs, scores or picks. Comparison is `think-decision-option-review`, which runs afterwards.
- **The real question is the problem's altitude or framing.** Climbing a ladder of purposes is `think-abstraction-laddering`, and rival framings are `think-problem-restatement`. The means-ends sort here is one test per listed objective and must not grow into a ladder.
- **The solution is a configuration.** Keeney's strategy tables combine one choice per dimension, which is a morphological box. Combining alternatives into packages is `think-morphological-analysis`.
- **The decision is trivial or cheaply reversible.** The ceremony costs more than a missed objective.
- **The real issue is a conflict of values between parties.** Separating positions from interests is `think-interest-based-negotiation`, and weighing duties to several parties is `think-ethical-matrix`.
- **An agent would supply the objectives in place of the decision maker.** Model-generated sets are individually plausible but flawed as sets. A model's list is a prompt for the decision maker's recognition, not a substitute.
- **The claim is better decisions.** No study shows it.
- **The goal is volume.** One independent study found fewer ideas, rated more creative, under the value-focused condition.

## 6. Output artifact

An **objectives-to-alternatives sheet**, with these parts:

1. The decision, the decision maker, the scope, the hard constraints, and the options already in view, set aside.
2. The decision maker's unaided objectives, quoted or marked as paraphrased.
3. A completeness log: each objective added after the warning, accepted in the recognition check, or recognized by the decision maker after their own sort answer named it, how it arose, and whether the decision maker confirmed it. Agent-suggested candidates that the strip pass removed are listed with the reason: a duplicate, a means (with its link confirmed or pending) or an option (moved to the pool).
4. The means-ends sort: one row per objective, with the answer to the single test, and the objective it serves when it is a means.
5. The fundamental objective set, with provenance on each objective.
6. The alternatives, each with exactly one source objective and any means objective that seeded it, and the options the decision maker arrived with, listed as original.
7. The hand-off: the objective set as proposed criteria for `think-decision-option-review`, any wish to combine alternatives (a handoff to `think-morphological-analysis`), and open questions. Nothing is scored, ranked or chosen.

## 7. Sources

1. Ralph L. Keeney, *Value-Focused Thinking: A Path to Creative Decisionmaking* (Harvard University Press, 1992). The founding statement. (Foundational, normative; not outcome evidence.)
2. Ralph L. Keeney, "Value-focused thinking: Identifying decision opportunities and creating alternatives," *European Journal of Operational Research* 92(3) (1996): 537-549. Procedures for creating alternatives from values, with a BC Hydro case. (Conceptual; no outcome test.)
3. Samuel D. Bond, Kurt A. Carlson and Ralph L. Keeney, "Generating Objectives: Can Decision Makers Articulate What They Want?" *Management Science* 54(1) (2008): 56-70. Three studies and a field case; people omit nearly half of the objectives they later recognize. (Experimental; M.)
4. Samuel D. Bond, Kurt A. Carlson and Ralph L. Keeney, "Improving the Generation of Decision Objectives," *Decision Analysis* 7(3) (2010): 238-255. Three experiments; category names and a challenge with a warning help most. (Experimental; M.)
5. Orfelio G. León, "Value-Focused Thinking versus Alternative-Focused Thinking: Effects on Generation of Objectives," *Organizational Behavior and Human Decision Processes* 80(3) (1999): 213-227. Independent; value-focused thinking gave a more inclusive representation. Seen only through a secondary summary. (Experimental; M.)
6. Fridolin Haag, Sara Zürcher and Judit Lienert, "Enhancing the elicitation of diverse decision objectives for public planning," *European Journal of Operational Research* 279(3) (2019): 912-928. Independent field replication with stakeholders; a master list helped. (Experimental; M.)
7. Johannes Ulrich Siebert and Ralph L. Keeney, "Creating More and Better Alternatives for Decisions Using Objectives," *Operations Research* 63(5) (2015): 1144-1158. Five studies; people find fewer than half of their alternatives, and in the other four, objectives raise number and quality. The abstract does not say who rated quality. (Experimental; M at most.)
8. Adam B. Butler, Lisa L. Scherer and Roni Reiter-Palmon, "Effects of Solution Elicitation Aids and Need for Cognition on the Generation of Solutions to Ill-Structured Problems," *Creativity Research Journal* 15(2-3) (2003): 235-244. Independent; objectives presented one after the other gave more and more effective solutions, with a qualification about considering them together. (Experimental; adjacent procedure.)
9. Marcus Selart and Svein Tvedt Johansen, "Understanding the role of value-focused thinking in idea management," *Creativity and Innovation Management* 20(3) (2011): 196-206. Independent; fewer ideas, rated more creative and innovative. (Experimental; contrary on quantity.)
10. Joseph L. Arvai, Robin Gregory and Timothy L. McDaniels, "Testing a Structured Decision Approach: Value-Focused Thinking for Deliberative Risk Communication," *Risk Analysis* 21(6) (2001): 1065-1076. Eight value-focused groups against six conventional groups; the quality measure is not described in the abstract. (Small group comparison; P.)
11. Jay Simon and Johannes Ulrich Siebert, "ChatGPT vs. Experts: Can GenAI Develop High-Quality Organizational and Policy Objectives?" *Decision Analysis* (2025). Model objective sets against expert sets on six cases. (Peer-reviewed agent study, cautionary.)
12. Weston and Sukhbaatar (2023), System 2 Attention, arXiv 2311.11829, and Wilf et al. (2024), SimToM, ACL 2024. The results behind the library's fresh-context rule, from other tasks. Cited under that rule in `docs/internal/AUTHORING.md`, not from the research record. (Transferred; not tested on this task.)

> **Verification status:** the figures and quotations above were checked on 2026-10-20 against abstract or publisher-release text returned by web search, without opening the pages directly, except the Simon and Siebert quotations, which rest on the 2026-10-19 abstract check. In this build, only the Siebert and Keeney (2015) abstract was re-read first-hand, on 2026-11-30. Source 12 falls outside this statement: it is cited from the library's authoring rule, not from the research record, and was not re-checked for this skill. Figures that appeared in earlier research runs and were not checked against a primary source on 2026-10-20 are excluded and did not influence the grade: the unprompted-against-recognized objective counts, a vendor figure, the press-release percentages for the 2015 study, and the full-text means and effect sizes for the 2010 and 2025 studies. Butler and Scherer (1997) was located but its abstract was not seen, so it is not cited as evidence.
