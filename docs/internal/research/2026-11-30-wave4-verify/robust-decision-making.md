# Verification report: Robust Decision Making (engine run of 2026-11-30)

Verifier: adversarial, read-only. Date: 2026-11-30. Files read whole: `dossier.md`, `proposed-entry.json`, `skills/think-scenario-planning/SKILL.md` and its `references/TEMPLATE.md`, `agents/think-research-framework.md`. The proposed entry passes `node scripts/check-proposed-entry.mjs`.

## Bottom line

- **Verdict (fold) and foldInto (scenario-planning): agree, with medium confidence.** Both survive first-hand checks, and Lempert's own chapter supports scenario planning as the home.
- **Tier (C): agree with the number, but the stated reason is wrong.** The dossier says no documented application of RDM without a simulation model exists, and names finding one as the trigger for P. One exists: Popper (2019). The read is still split and thin, so the conservative rule keeps C. Whether Popper (2019) justifies P is a question for the maintainer after the full text is read, which I could not do.
- **Bibliographic records, quotations and the repository claims are largely accurate.** The problems are one missed source, a few incomplete statements, and one unaddressed wording conflict inside the shipped skill.

## Findings

### 1. Major: a documented model-less RDM application exists, and the dossier says none was found

The dossier states, in four places, that no model-free application exists. These are the "Governing tier" paragraph ("not a documented practice at all"), the "Split and transfer" paragraph, the last bullet of "What this run could not reach" ("None was found; finding one is the named trigger for P"), and the `reasoning` field of the entry ("P would follow a documented application without a simulation model").

Evidence: Popper, S. W. (2019), "Robust decision making and scenario discovery in the absence of formal models", *Futures & Foresight Science* 1(3-4): e22, doi 10.1002/ffo2.22. I confirmed the record through CrossRef (api.crossref.org/works/10.1002/ffo2.22). Popper is one of the four developers of RDM and a co-editor of the 2019 volume the dossier relies on. The CrossRef abstract says: "RDM was intended for use with formal models. However, we show a model-less RDM application to a portfolio planning problem (selecting U.S. Army security cooperation activities with a partner country)." It adds that the analysis "tests candidate actions against different explicit statements of causal relationships". RAND's publication page EP68133 confirms the title, author and journal. The Wiley and ResearchGate pages returned HTTP 403, so I read the abstract only.

Why it matters:
- It meets the dossier's own written trigger for P almost word for word.
- It is one application by a method co-developer. It reports no measure of decision quality. The abstract describes a demonstration, not a test. Under the conservative rule it is practitioner-grade evidence on the actual move, and that is what the library's P tier means.
- It does not touch the transfer problem. The people in it are Army planners, not a language-model agent.

Correction: remove every "none found" and "not documented at all" statement. Add Popper (2019) as a source, graded as a practitioner demonstration read at abstract level only. Rewrite the tier reasoning, and see finding 8 for the tier recommendation.

Confidence: high that the paper exists and says this. Low on anything beyond the abstract.

### 2. Minor: the fold-completeness claim was not tested against the model-less form

The dossier says "every part a single reasoner can run is already carried" and that the only residue is the computational search. Per the abstract of Popper (2019), the model-less form tests candidate actions against alternative explicit statements of causal relationships. That varies the causal theory, not the external world on two axes. Scenario-planning step 8 varies external worlds only. `think-what-would-have-to-be-true` lists conditions for one option, and the dossier did not check whether any shipped skill tests a strategy against rival causal theories.

The overlap table therefore cannot yet claim that the model-less form adds nothing. The fold verdict probably still holds, because the abstract also says scenarios are generated from the analysis, which is the same inversion step 8 carries. I cannot confirm that without the full text.

Correction: read Popper (2019) in full, then state whether the "rival causal theories" move is carried by step 8, by another shipped skill, or by none. Until then the sentence "the method is not a Build" should be marked provisional.

### 3. Minor: the dossier says XLRM was not expanded, but the chapter expands it

I downloaded the open-access chapter from Springer (link.springer.com/content/pdf/10.1007/978-3-030-05252-2_2.pdf, 29 pages, which matches pp. 23-51) and read it whole. Step 1 says the information is often organized in a matrix called XLRM (Lempert et al. 2003), and the text expands the letters as exogenous uncertainties, policy levers, relationships and measures of performance. A footnote adds that Chapter 1 uses XPROW for the same idea. The dossier's sentence "This run did not see the four letters expanded" is therefore a gap in the run, not a feature of the source.

### 4. Minor: the chapter cites more evaluations than the dossier counts

The dossier says the chapter "cites both studies as laboratory evaluations". The chapter text reads, near the end: "Some evaluations of RDM tools, visualizations, and processes exist, both in the laboratory (Budescu et al. 2013; Parker et al. 2015; Gong et al. 2017) and through field experiments (Groves et al. 2008)." So there is a third laboratory study and a field item the dossier does not mention. Budescu, Broomell, Lempert and Keller, "Aided and unaided decisions with imprecise probabilities in the domain of losses", *EURO Journal on Decision Processes* 2(1-2): 31-62, is the CrossRef-matched record, dated 2014. The chapter's reference list gives 2013, a shorter title and a different journal name (European Journal of Operational Research). Groves et al. (2008) is a RAND workshop summary, TR-505-NSF, and is not a controlled study. I did not read Budescu et al. It likely tests a decision-aid presentation, not the vulnerability search, so the "components, not the move" conclusion probably stands, but the sentence "the two controlled studies" should say "the two controlled studies this run read".

### 5. Minor: the shipped skill contradicts itself, and only the dossier reconciles it

`skills/think-scenario-planning/SKILL.md` line 29 still says scenario planning "is multi-future and not failure-anchored". Step 8, added by PR #207, tells the reader to "search each world for the specific conditions under which that strategy fails". The dossier argues the two fit, because the search stays inside a set of external futures. That argument is reasonable, but a reader of the skill never sees it. The dossier's "what a fold would still add" paragraph names the missing template slot, which I confirmed: `references/TEMPLATE.md` has no section for the scan. It does not name two other gaps. The "When NOT to Use" bullet is not qualified for step 8, and the Quality Checklist has no line for the scan.

Suggested fix: qualify the line-29 bullet ("not failure-anchored except in the optional step 8, which stays inside the external worlds") and add the template slot and a checklist line in the same change.

### 6. Minor: `think-red-team-light` is missing from the runner-up homes

Lempert's chapter (the "Assumption-Based Planning" subsection, p. 27) says RDM "draws on the related concepts of stress testing and red teaming", and describes red teaming as forming an independent group to find ways to defeat an organization's plans. `think-red-team-light` (tier M) builds the strongest objections to one proposal. It is the closest shipped skill to "start from one strategy and attack it" and the dossier never names it. It does not change the verdict, because red-team-light has no set of futures and no robustness read, which is the part RDM shares with scenario planning. It should still appear in the overlap table as a medium-overlap skill.

### 7. Minor: small wording and citation points

- Parker et al. (2015): the RAND abstract reports a user preference for increased accuracy and simplicity that holds primarily when the rotated parameters are conceptually similar. The dossier splits this into accuracy (unconditional) and simplicity (conditional). The qualifier appears to apply to both. The dossier's phrase "structured interviews" is correct; the abstract uses the word "structured".
- Lempert, Popper and Bankes (2003): the chapter's reference list gives the report number as MR-1626-RPC. The dossier says MR-1626.
- The chapter's "RDM-lite" passage says the idea is to develop the system models quickly through expert elicitation and participatory modeling. It is a faster route to a model, not a model-free form. The dossier's reading is right, but it should say "models" and not leave the impression of a lighter method. Separately, chapter Step 5 says "some RDM analyses use only expert judgment to craft responses to potential vulnerabilities". That is model-free only for step 5.

### 8. Tier test against the conservative rule

The rule in `agents/think-research-framework.md` is that a split or transferred read takes the lower grade. The engine applied it correctly to the evidence it had: P for computational RDM, C for the single-reasoner move, so C.

Two things change with finding 1. First, the "C for the single-reasoner move" half rested on "not a documented practice at all", which is false. A documented model-less application raises that half to P by the library's own definition (practitioner evidence), though only one application, by a developer, with no outcome measure. Second, the other points in the dossier still push down: both controlled studies share an author with the method, test components, and measure on the method's own criterion; no agent study exists. I searched for one and found only an unread 2026 preprint on generative-AI-assisted participatory modeling for deep uncertainty (arXiv 2603.17021) that does not appear to test the move.

Recommended tier: **hold C, and rewrite the reason.** The read is still split. The abstract describes a team analysis whose causal statements "themselves act as formal models", which is not clearly the single-reasoner move. The evidence is one demonstration by a method co-developer, with no outcome measure, on human planners, so it is transferred. The rule says a split or transferred read takes the lower grade, and I will not raise a tier on a paper I could only read at abstract level. The dossier's own sentence, that a documented application would move the grade to P, was written without knowing this paper and should be reworded. The maintainer decides whether Popper (2019) clears P after reading the full text. Confidence: medium. This is a close call, as the dossier itself says.

### 9. Aliases: the narrowing is supported, with one addition

The chapter supports the narrowing to "RDM". The book title shows DMDU is the field. Scenario discovery is Step 3, a component. Hall et al. (2012) treat info-gap as a separate method. The chapter's footnote 3 lists names the literature uses for the inverted process: "backwards analysis", "bottom up", "context first" and "assess risk of policy". The dossier does not mention them. Whether any of them belongs in `aliases` is the maintainer's decision.

## First-hand source check

Each record below was read on 2026-11-30 through CrossRef (api.crossref.org/works/<doi>) unless noted. None has a retraction, correction or update relation in its record.

| Source | Record | Quotation or figure | Result |
|---|---|---|---|
| Lempert, Groves, Popper, Bankes (2006), Mgmt Sci 52(4): 514-528 | Authors, volume, issue, pages match | Abstract: candidate strategies, vulnerable clusters, hedging trade-offs, pollution-control demonstration | Confirmed |
| Lempert (2013), Climatic Change 117(4): 627-646 | Matches (online 2012, print 2013) | RePEc abstract: scenarios are "concise summaries of the future states of the world in which a proposed policy would fail to meet its goals"; process "begins with a proposed policy" | Confirmed (via the fetch tool, a summarizer's rendering, not raw text) |
| Lempert (2019), ch. 2, pp. 23-51 | Pages and editors match (Marchau, Walker, Bloemen, Popper) | Read whole from the open-access PDF: five steps, "RDM-lite", ABP, evaluation passage | Confirmed, except findings 3, 4, 7 |
| RAND RB9701 (2013) | Page read | "RDM runs models many hundreds to thousands of times..."; "running the analysis 'backward'" | Confirmed (via the fetch tool, a summarizer's rendering, not raw text) |
| Gong et al. (2017), EM&S 91: 135-155 | Nine authors in order, matches. CrossRef has no abstract | RAND EP67012 abstract: two conditions, "explored the options similarly, but chose differently", robust choices "significantly more frequently", attributed "largely" to worst-case attention; fisheries task; no sample size | Confirmed (via the fetch tool, a summarizer's rendering, not raw text) |
| Parker et al. (2015), TFSC 91: 64-77 | Matches. CrossRef has no abstract | RAND EP51717: two experiments, expert interviews, qualitative scenarios easier to understand and best for scoping, quantitative more informative for trade-offs | Confirmed, see finding 7 (via the fetch tool, a summarizer's rendering, not raw text) |
| Groves and Lempert (2007), GEC 17(1): 73-85 | Matches | Introduces scenario discovery | Record confirmed; abstract not read |
| Hall et al. (2012), Risk Anal 32(10): 1657-1672 | Six authors in order, matches | Similar but not identical recommendations; methods differ in analysis order and treatment of losses and gains | Confirmed |
| Dittrich, Wreford, Moran (2016), Ecol Econ 122: 79-89 | Matches | RePEc abstract: RDM "offers the most potential in adaptation appraisal"; "can be applied with various degrees of complexity" | Confirmed verbatim (raw RePEc HTML, grepped) |
| Bartholomew and Kwakkel (2020), EM&S 127: 104699 | Matches (CrossRef search) | The dossier correctly gives it no weight | Record confirmed |
| Dewar (2002), Cambridge UP; Kalra et al. (2014), WPS 6906 | Both appear in the chapter's reference list | Lineage only | Confirmed |

Repository claims: PR #207 is in `CHANGELOG.md` line 133 (the entry sits under 0.19.0, dated 2026-10-30; the 2026-10-20 date comes from `docs/internal/backlog.md` line 448 "DONE 2026-10-20"). Gong et al. is source 9 and RDM is source 10 in the scenario-planning dossier. The registry row is `preliminary: true`, lines 2744-2760, and its alias list contains the five terms the entry narrows. `foldInto: scenario-planning` resolves to a `status: 'shipped'` entry at `registry.mjs` line 1349. `think-minimax-regret`'s dossier cites Lempert et al. (2006) and its "When NOT to Use" excludes futures that cannot be enumerated. `think-premortem` step 5 has tripwires, mitigations, owners and kill criteria. I found no em-dashes or en-dashes in either file. The dossier's claim that no quotation is copied from a source holds; the single-word quoted terms are verbatim in the chapter and the brief.

No number in the dossier lacks a nameable source.

## Fold test: does the move belong in scenario planning?

- **Home: yes, with medium-high confidence.** Lempert's chapter says scenario discovery "replicates analytically the ideas of qualitative Intuitive Logics scenario analysis". It also says that choosing scenarios and finding strategies that perform well across all of them "provides an animating idea for RDM" (van der Heijden 1996). Both statements point at scenario planning, not premortem or red-team-light.
- **Runner-up homes:** the dossier's three reasons for rejecting premortem, what-would-have-to-be-true and minimax-regret hold when I read each skill's instructions. Add red-team-light (finding 6).
- **Not nowhere:** the step is already shipped, and nothing I found argues for removing it.
- **Open point:** the model-less causal-theory form (findings 1 and 2).

## What I could not check

- The full text of Popper (2019), Gong et al. (2017), Parker et al. (2015), Budescu et al. and Groves and Lempert (2007).
- RAND MR-1626 (the page returned HTTP 403 to a header request).
- Whether any published language-model benchmark tests vulnerability identification. My searches found none, but they are not exhaustive.
