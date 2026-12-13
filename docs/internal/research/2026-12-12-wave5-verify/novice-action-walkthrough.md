# Verification report: novice-action-walkthrough

Verifier run date: 2026-12-12. Checkout: E:/tmp/tfs-wave5-brief. Read first: the dossier and proposed-entry.json, whole. I edited no other file.

## Bottom line

I agree with the verdict: document only (status cand, verdict reject), tier C, family perspective-shifting-and-multi-lens, no fold target. Confidence in the verdict is medium. Confidence in the tier is medium-high. Confidence in distinctness is medium-high.

I do not agree with every reason the dossier gives under "Why not Build". Reason 4 (the Lubos et al. kappas) is built on a superseded version of that paper and leaves out the authors' own reading. Reason 2 (the evaluator effect) measures thoroughness, not validity. The remaining reasons are enough to carry the verdict without those two. The reasons that stand are:

- No validity test exists outside interfaces.
- The mechanism, an informed reasoner simulating an uninformed one, is the thing Hinds (1999) found experts do badly.
- The one positive agent signal is unreplicated and rests on ten people and one coder.

Every source the dossier names exists, and the authors, year, venue and pages match. I checked each against CrossRef (Hertzum and Jacobsen, Jeffries et al., De Jong and Lentz, Hinds, Polson et al., Lewis et al., Gray and Salzman, Lyon et al., Bagheri et al., Blackmon et al.) or arXiv (Zhong et al., Lubos et al.). Mahatody et al. was checked through OpenAlex only. CrossRef or OpenAlex showed no retraction, correction or expression of concern on any of them. De Jong and Lentz, Bagheri et al. and Polson et al. have no abstract in the records I read, so those retraction checks cover metadata only. I found no direct null or failed replication that the engine missed. I found related evidence it missed (Findings 5 and 6) and several unread leads (Finding 8).

## Numbered findings

### 1. Major: the Lubos et al. figures come from v1, and the current version (v2) reports different metrics and a more favorable reading

- **The dossier says:** six models rated walkthrough criteria with kappa from -0.167 to 0.333, and reasoning-tuned models did no better. It cites the paper as "to appear in IEA/AIE 2026". It says v2 was not read.
- **v1, confirmed:** the kappa values match v1 Table 2 (summarizing tool, arxiv.org/html/2508.16165v1). For the walkthrough columns, o1 scored 0.0 and 0.029, gemini-2.5-pro -0.111 and 0.057, and gpt-4.1 -0.167 and 0.299. Two experts rated one application, KnowledgeCheckR.
- **v2, confirmed by two fetches of arxiv.org/html/2508.16165v2:** the arXiv listing dates v2 to 2026-04-10 and carries the comment "To appear in the Proceedings of IEA/AIE 2026, Springer LNAI". The v2 table captions are MAD for Nielsen severity (Table 2), accuracy for walkthrough passed/failed (Table 3), Precision@k (Table 4) and an explanation comparison (Table 5). Neither "kappa" nor "Cohen" appears in the v2 text. So the "to appear" version does not contain the figures the dossier cites. Both fetches were summarizing tools, so read depth is a tool summary.
- **v2 walkthrough accuracy against each expert (Table 3):** gemini-2.0-flash-thinking 0.78 and 0.83, gemini-2.0-flash-lite 0.67 and 0.83, gemini-2.5-pro 0.78 and 0.50, gpt-4.1-nano 0.22 and 0.50, gpt-4.1 0.0 and 0.67, o1 0.11 and 0.50. The authors write that "several MLLMs can reliably identify tasks where usability issues prevent successful completion". The best model against both experts was 0.80 and the worst were 0.27 (gpt-4.1 and o1).
- **v1 authors' reading, omitted by the dossier:** at least one model reached fair agreement (0.2 to under 0.4) with each expert, and models "align better with more structured evaluations supported by explicit questions as criteria".
- **"Reasoning-tuned models did no better" is not supported.** In v1, gemini-2.0-flash-thinking scored 0.333 against the first expert, the highest value in the table. In v2 it has the highest accuracy. o1 does poorly in both versions, and that part of the dossier holds.
- **Not reported in either version:** agreement between the two experts. The v2 authors say the experts' paths differed, so the evaluations cannot be compared directly. A model-versus-expert score means little without that baseline. The sample is one application and the experts are not behavioral ground truth.
- **Correction:** label the kappas as v1 only. Report the v2 accuracy table and both versions of the authors' reading. Replace "reasoning-tuned models did no better" with "results vary widely by model, from 0.27 to 0.80 accuracy in v2". Treat Lubos as mixed evidence about explicit-criteria rating by some models, not as a negative result. This weakens "Why not Build" reason 4 and the "below chance to fair" phrase in the dossier's summary. It does not change the verdict. It slightly raises the worth of the Build-with-walls runner-up.

### 2. Minor: Zhong et al. (arXiv 2512.03568) details to add or correct

The figures I checked all match the full-text HTML (read through a summarizing tool):

- Study 1: 10 people (5 per app), 16 model runs (GPT-4 five times per app, Gemini-2.5-pro three times per app).
- Completion: 88.2, 100 and 97.2 percent, with p < 0.01 and p = 0.04.
- Steps: 10.37, 7.56 and 7.50.
- Failure points: 7.5 per person, 0.6 and 0.5 per run, and 10 and 3 unique.
- Coding: the first author, with no blinding and no reliability statistic stated.
- Study 2 odds ratios, with context: GPT 5.48, 7.50 and 5.45; Gemini 4.72, 5.48 and 2.22.
- Study 2 odds ratios, without context: only GPT run 1 (1.97) and Gemini run 3 (2.19) are significant.
- Mean kappa 0.64 and 0.63.

What the dossier should add or change:

- **Study 2 has no new human participants.** The ground truth is the same ten Study 1 sessions. The dossier's "ten people and one coder" is right, and the point can be sharper.
- **The Study 2 prompt is not the four questions.** It asks for structured JSON at each screen: current state, possible actions with rationale and confidence, next action, and a confusion rating. The dossier's phrase "explicit per-step question ... closer to the analyst form" overstates the match to the four-question walk.
- **The paper contradicts itself in two places.**
  - It calls the Study 2 values "odds ratios" in one place and "log odds" in another.
  - The text gives the Gemini range as 2.22 to 4.72, while the table lists 5.48.
  - The dossier's range of 2.22 to 7.50 is covered either way.
- **Affiliations are now confirmed.** All three authors are at the University of Washington. I saw no funding or conflict statement.
- **Venue.** The arXiv HTML header reads "CHI '26, April 13-17, 2026, Barcelona", but the DOI and ISBN fields are placeholders and no acceptance is stated. "Preprint" is defensible. Say that the header names CHI '26.
- **The authors' own conclusion is omitted.** They write that models cannot replicate human behavior exactly but can help scale walkthroughs as a complement to traditional testing. The dossier should report it.

### 3. Minor: the Jeffries et al. (1991) "correction" is verified at abstract depth only

- **What I confirmed:** the OpenAlex abstract matches the dossier. Four groups used heuristic evaluation, guidelines, cognitive walkthroughs and usability testing. Heuristic evaluation "found the most serious problems with the least amount of effort". The abstract says nothing about walkthrough results. Cathleen Wharton is a co-author. OpenAlex shows no retraction. CrossRef gives the same authors and pages and no update or retraction fields.
- **What I could not confirm:** the full text. The Northeastern copy returned 404 and the Gray and Salzman PDF returned 403.
- **Unconfirmed lead:** a search-result summary said Gray and Salzman's five reviewed experiments include Jeffries et al. This is snippet depth. OpenAlex and CrossRef name no experiments. If true, the 1991 comparison is itself one of the studies Gray and Salzman say are flawed, which strengthens the dossier's not-X argument and also means the comparison cannot be cited for or against the walkthrough.
- **What a search snippet from the paper's own text adds:** the authors wrote that the guidelines and the walkthrough "have not been used in their current form on enough real products to be well validated". The dossier does not mention it. It is the originators' own caveat, and it is relevant.
- **The problem:** the dossier heads this item "Correction" and departs from the X look partly because of it. An abstract that is silent about the walkthrough cannot show that the full text is silent. The honest statement is "not confirmed by the abstract, full text not read". The C grade does not depend on this, because a comparison that favors another method is not outcome evidence against the walkthrough.
- **Also unconfirmed:** the dossier states that usability testing was not a benchmark. The abstract does not describe it as one, and that is all the evidence there is.

### 4. Minor: the evaluator-effect argument is about thoroughness, not validity

- **What I confirmed:** Hertzum and Jacobsen (2001), IJHCI 13(4): 421-443, doi 10.1207/s15327590ijhc1304_05. CrossRef gives title, authors and pages. OpenAlex gives the abstract summary: 11 studies, any-two agreement of 5 to 65 percent, no method consistently better, several evaluators recommended. Neither shows a retraction.
- **Second CrossRef record:** it exists at 10.1207/s15327590ijhc1501_14, with the same title and authors, IJHCI 15(1): 183-204 (2003), an empty relation field and no abstract. That matches the dossier. I could not learn why it exists.
- **The problem:** "one session yields one idiosyncratic subset" (reason 2 under "Why not Build") shows that one pass has low recall. It does not show that what the pass finds is wrong. Premortem has the same property, and a skill can state that its ledger is not exhaustive. This reason supports the "several independent passes" wall in the runner-up. It does not support rejecting a build.

### 5. Minor: "the one non-interface application" is an overstatement

Lyon et al. (2021), Implementation Science Communications 2: 78, doi 10.1186/s43058-021-00183-0, matches the dossier: 10 clinicians, 6 scenarios, 11 subtasks, usability 71.3 (SD 10.6), 21 problems, self-rated likelihood of success, no comparison. OpenAlex shows no retraction.

A later non-screen application exists: Dickson, Michael, Drahota, Sridhar, Tschida and Locke (2024), a Research Square preprint at PMC11302685, with a peer-reviewed version noted as later published in Implementation Science Communications.

- They ran the walkthrough on ACT SMARTS, a toolkit of digital materials and scenarios for schools.
- 15 end users took part.
- They found 11 usability issues.
- No validation against observed outcomes is reported.

This does not change the conclusion that no validity test exists. It does make "the one" wrong. A search snippet also showed a Springer 2024 paper (10.1007/s12310-024-09635-z) on a group walkthrough with 15 principals. I did not read it.

### 6. Minor: a supporting study the engine did not list

Blackmon, Kitajima and Polson (2005), CHI 2005: 31-40, doi 10.1145/1054972.1054978, "Tool for accurately predicting website navigation problems, non-problems, problem severity, and effectiveness of repairs". CrossRef confirms the citation and shows no update or retraction. A search snippet quotes the authors as claiming "high hit rates and low false alarms" for the Cognitive Walkthrough for the Web.

- Peter Polson is a walkthrough originator, so the work is not independent.
- It is a web-navigation variant built on a statistical model of semantic similarity, not the four-question walk.
- I saw no numbers and read it at snippet depth only.

It belongs in the supporting list as originator-affiliated evidence for an interface variant. It supports the P reading of the interface form and does not touch the generalized form or the agent line.

The five experiments Gray and Salzman reviewed stay unconfirmed (see Finding 3).

### 7. Minor: counts and read-depth labels

- **Mahatody, Sagar and Kolski (2010):** IJHCI 26(8): 741-785, doi 10.1080/10447311003781409. The OpenAlex reconstruction names 10 extensions, not 11. The Streamlined walkthrough and the Cognitive Walkthrough for the Web may be listed together, so the true count may be 11. I could not confirm "11". The dossier's gap for the comparison summaries stands. OpenAlex shows no retraction.
- **Lewis, Polson, Wharton and Rieman (1990):** the abstract matches. Four people independently applied the procedure to alternative interfaces with empirical usability data. The dossier correctly takes no figure from it.
- **De Jong and Lentz (1996):** CrossRef confirms the authors, journal, 26(4): 507-519, and no update fields. It confirms the design: 15 writers, 30 readers, little overlap, writers raised many new problems and agreed poorly with each other. The dossier is accurate.
- **Hinds (1999):** JEP: Applied 5(2): 205-221. The OpenAlex abstract matches. More expert people predicted novice completion time worse and resisted debiasing, and intermediates may predict better. The dossier is accurate, and its note that the debiasing techniques are unnamed is correct.
- **Bagheri et al. (2023):** the CrossRef citation matches and shows no update fields. It reports 114 problems. The abstract says user agreement was high and that analysis used the intraclass correlation. I did not check the "27 of 101 users" and "32 problems" figures first-hand. The dossier labels this as a tool summary of the full text.
- No source in the dossier is cited with a figure that has no nameable source. The excluded "20 percent of 93 problems" is correctly excluded.
- The dossier and proposed-entry.json contain no em-dashes or en-dashes.

### 8. Minor: unread leads, including the nearest candidate for a missed negative

- **Jacobsen and John (1999), case studies of cognitive walkthrough analysts' false alarms.** The search tool surfaced it at jacobsen-john-1999.pdf on a university course host, marked as a working draft not to be quoted, and the fetch returned 403. It is the nearest candidate for a missed negative on the walkthrough's false-alarm rate. Nobody has read it in this run, the engine's or mine.
- **CEUR-WS Vol-4151 short paper.** A search result describes a practitioner report that LLM-assisted walkthroughs help in early design but still struggle with real user behavior. Unread.
- **arXiv 2608.13563, "Proxy-Validated LLM UX Micro-Simulations".** It appeared in a search result and covers LLM-based UX simulation and walkthroughs. The identifier looks far ahead of today's date, so its existence is unverified. Unread.
- **Quotations.** The dossier's only quoted phrase from a source abstract is the Jeffries line ("found the most serious problems with the least amount of effort"). It matches the OpenAlex reconstruction word for word. The other quoted figures are paraphrases of abstracts. I found no quotation in the dossier that is non-verbatim. Every number I checked has a nameable source, except the "27 of 101 users" and "32 problems" Bagheri figures, which I did not check.

## Distinctness (task 2)

I read five SKILL.md files whole: think-premortem, think-parallel-perspectives-review, think-role-storming, think-red-team-light and think-consider-the-unknowns. I grepped frameworks/registry.mjs for walkthrough, novice, usability, first-time, onboarding, runbook, journey, task analysis and fmea, listed every row in the engine's chosen family, read the guide-word-deviation-scan row, and grepped skills/ for novice, first-time, newcomer, runbook and onboarding. I also read the description lines of think-woop, think-backcasting and think-ladder-of-inference-check as other possible targets. None carries an actor model.

- **No registry row or shipped skill carries a walkthrough, actor-knowledge or novice-procedure move.** I opened the rows my first grep hid. The long lines at 1202, 1590 and 2355 are Kepner-Tregoe (re-vetted to recipe), insight-statement generation (rejected on diffuse overlap) and Analysis of Competing Hypotheses (X). None carries the move. I listed all eight rows of the perspective-shifting-and-multi-lens family (lines 65, 77, 95, 107, 119, 134, 156 and 178): parallel-perspectives-review (shipped), red-team-light (shipped), stakeholder-lens-review (fold into parallel-perspectives-review), steelmanning (fold into red-team-light), six-thinking-hats (flag, reject), role-storming (shipped), outside-in-inside-out-framing (fold into parallel-perspectives-review) and disney-creative-strategy (excl, reject). A grep of slugs for explain, teach, feynman, novice, journey, walk, user, persona and empathy found nothing relevant. A grep for murphyjitsu, tabletop, dry run, rehearsal, service blueprint, gemba, think-aloud and teach-back found nothing. No row uses the slug novice-action-walkthrough, and none carries the alias "cognitive walkthrough".
- **The nearest prior verdict is stakeholder-lens-review.** It is "walk a proposal through each affected party's eyes", folded into parallel-perspectives-review, and its reasoning says a stakeholder sweep means substituting parties for the fixed lenses by hand. A reviewer could argue that the novice walkthrough is another actor-as-lens fold into that skill. I disagree. The walkthrough walks the steps of a procedure with four fixed questions per step, which a lens pass over a decision does not do, and the fold record itself says the substitution is a hand edit. The dossier cites this record, and I agree with its use. I rate overlap with parallel-perspectives-review at about 10 percent, slightly above the dossier's 5 to 10, because of this row.
- **explain-to-a-novice is not a registry row.** The dossier and the task text speak of reading registry rows for it. It appears only as a line in the wave-5 brief (line 147, a fold into consider-the-unknowns) and in the retrieval-practice dossier, which says one researcher in the fourth search screened it. The dossier's use is correct. The wording "I read the registry rows" should say "the brief's screened-folds table".
- **The overlap estimates are reasonable, apart from the stakeholder-lens note above.** All are judgments, not measurements.
  - Premortem has step 3 (generate causes broadly) and step 5, which mandates a tripwire, a mitigation, an owner and a kill criterion per top cause. It has no actor model and no per-step questions. The 10 to 15 percent estimate holds. I accept the 20 to 25 percent figure if the guide-word-deviation-scan fold lands.
  - The guide-word-deviation-scan row exists and is preliminary. Its status is fold and its foldInto is premortem. It is not shipped.
  - Role-storming's wall excludes needing "a balanced appraisal of a decision, not more ideas". Its engine is identity adoption for generation.
  - Parallel-perspectives-review has six fixed lenses applied to a decision, not to steps. Its "When NOT to Use" sends failure causes to premortem.
  - Red-team-light and consider-the-unknowns are far from the move.
  - Ceiling check: the highest overlap is under the roughly 20 percent ceiling, and only the conditional premortem figure approaches it.
- **No fold target passes the reach test.** I agree with the dossier on the reach test. Premortem's description and "When to Use" name a risky, hard-to-reverse decision, and its register requires an owner and a kill criterion per cause. Someone asking "can a new person follow this runbook?" would not reach it. No target's "When NOT to Use" blocks the move outright, so the rejection rests on reach, not on a wall. That matches the dossier. The proposal does not add an alias to any shipped entry. It lists one alias ("cognitive walkthrough") on its own row.
- **Family id is valid.** perspective-shifting-and-multi-lens exists in the registry (line 43). The shipped skills use the older label perspective-and-multi-lens, so the family label has two forms in the library. That is not a defect in this proposal.
- **No pm-skills deferral appears** in the dossier or the entry. The standalone rule is met.

## Tier (task 3)

C is right under the conservative rule (agents/think-research-framework.md and the brief's "How to grade evidence").

- Split or borrowed evidence takes the lower grade. The interface form by human analysts is P with a reliability flag. The generalized form on runbooks and forms has no validity test, so it is C. The agent line is mixed to weak.
- The session-sized form is a single reasoner on a procedure, and the tested forms are group or analyst-team work on screens. The session-sized form takes the lower grade.
- Who judged the outcome is stated for Lyon (self-ratings), Bagheri (user agreement) and Zhong (first author, unblinded). The dossier meets that rule.
- X is not supported. No source I read shows the walkthrough fails, and Jeffries and Gray and Salzman are inconclusive comparisons.
- Lowering the grade further is not warranted. C is the floor the library uses for plausible, untested methods.

## Verdict (task 4)

I agree with document only. A Build at C with hard walls (explicit per-step questions with context, several fresh-subagent passes, no free role-play, a closing recommendation to test with one real newcomer) is a defensible alternative. The library ships C-tier skills, so the tier alone does not forbid it. Still, the one positive agent result is unreplicated, and the generalized form has never been validity-tested, so I would not build now. Fold is not supported because no target is reachable. No entry at all is not supported, because two waves proposed the move and the move is distinct.

On the question "can anything be done to increase confidence": the dossier's proposed test (blind-scored hits and false alarms of the four-question walk against a plain clarity review, at matched tokens, on procedures with observed first-time-user stalls) is the right design. I would add two requirements. First, include an expert-vs-expert or run-vs-run baseline, because the Lubos kappas had none in what I read. Second, score the plain review and the walk on the same stall list, so that false alarms are counted against real observed stalls.

## What I could not check

- The full text of Jeffries et al. (1991) (Northeastern PDF, 404), Gray and Salzman (1998) (TU/e PDF, 403), Mahatody et al. (2010) and Jacobsen and John (1999) (TU/e PDF, 403).
- The v2 PDF of Lubos et al. The PDF was compressed, so I read the v2 HTML instead, through two summarizing fetches that agree.
- All sources except the CrossRef and arXiv records were read through summarizing tools. I labeled each by depth above.
- Search coverage for a direct null on the generalized form was four searches (validity of walkthrough against real users, written-instruction application, LLM walkthrough, CWIS validation). It is not exhaustive.
