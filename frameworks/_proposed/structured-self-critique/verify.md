# Verification report: Structured Self-Critique (adversarial, read-only)

Date of check: 2026-11-30. Verifier read `dossier.md` and `proposed-entry.json` whole, re-checked the sources first-hand, read `skills/think-red-team-light/SKILL.md` whole, and compared it with the nearest shipped skills.

## Bottom line

The dossier's sources are real and its figures are accurate, so the evidence section holds up. The fold target does not hold up on the evidence the dossier has. The "Fold into red-team-light" verdict rests on a stance-versus-scaffold split that the dossier itself says it could not confirm, and the one source read about the method describes it as a process review. The tier P is defensible. Recommendation: keep the status as a provisional fold, change the target to "unresolved" or to `think-ladder-of-inference-check`, and have a human read Heuer and Pherson section 9.2 before the entry is admitted.

Confidence: high on the source checks, medium on the tier, low to medium on where the move belongs.

## Findings

### 1. Major: the load-bearing stance-versus-scaffold split is unresolved, and the one source read points the other way

The dossier concedes that it did not read the book's method section. It also says that if the method has no adversarial stance, the better outcome is the `audit-reasoning` recipe or a reject.

- The Manifold chapter (OEN, chapter 11, Figure 11.4, "Structured Self-Critique Key Questions") calls the technique "a deep review of the analytic process used to reach the findings". It places the adversarial work in a separate third step, a Devil's Advocacy challenge. The self-critique is step one of three, before a self-review against intellectual standards. (Read through the fetch tool, which summarizes; the summary says the page frames it as a process review, not an adversarial exercise.)
- A second secondary source, which the dossier does not cite, leans the other way in part. The Mind Collection page on structured analytic techniques says the method "legitimises dissent and turns analysts into their staunchest critics". It also presents four question areas (sources of uncertainty, critical assumptions, evidence, changes in the environment) condensed from Pherson. A web search summary of textbook-based sources says participants "take on a critical perspective and respond to a list of questions regarding the analytical processes".
- So the secondary record is mixed: a critical stance plus a question list about process. Neither source is the primary text. The dossier's reading "stance is the mechanism, checklist is a scaffold" is one of at least two plausible readings, and the dossier presents it as its governing reading in the verdict, the reasoning field and the registry-facing summary.

Correction: record the target as provisional. Add the Mind Collection page as a named secondary source. State that the fold target flips if the method section shows a process audit. Do not admit the entry as a settled fold until someone reads Heuer and Pherson 2nd edition pp. 245-249.

### 2. Major: the proposed fold conflicts with red-team-light's own step 2

`skills/think-red-team-light/SKILL.md` step 2 tells the agent to give a fresh subagent "only the thesis as stated in step 1 and the evidence the thesis rests on, never the reasoning or drafts that produced it". The dossier praises this as the correction the agent self-correction evidence calls for, and it proposes adding a seed list of process questions to that same step.

- Structured Self-Critique's questions are about the process that produced the judgment: whether assumptions were critically evaluated, whether alternatives were considered, which alternative was set aside. A subagent that never sees the reasoning cannot answer those. It can answer only the questions that depend on the thesis and its evidence, such as how reliable the evidence is and what is missing.
- If the seed list is answered by the author's context instead, the fold imports the self-administered, same-context form that the dossier's own Huang and Kamoi evidence bounds.
- The dossier does not say which seed questions survive the firewall.

Correction: if the fold stays, state which seed questions are safe for the blind subagent (evidence reliability, missing evidence, the single most load-bearing assumption) and drop or relocate the ones that need the reasoning trail.

### 3. Major: under the scaffold reading, the better home is `think-ladder-of-inference-check` or nothing new

The dossier's own overlap table rates `think-ladder-of-inference-check` and `think-what-would-have-to-be-true` as high overlap on assumptions, contrary evidence and alternatives, and rates `think-evidence-vs-inference-sort` and `think-consider-the-unknowns` as high on evidence reliability and gaps.

- `think-ladder-of-inference-check` already lists "auditing a contested inference, including the agent's own conclusion" under When to Use. Its steps list the data left out, the assumptions added, the riskiest rung and an alternative interpretation. That is a process audit of how a conclusion was reached, which matches what the Manifold chapter says the technique is.
- The `cognitive-bias-checklist` row in `frameworks/registry.mjs` placed a fixed taxonomy as an optional reference "inside red-team-light or ladder-of-inference-check", so the precedent names both homes. The dossier cites that precedent but chooses only red-team-light.
- The `audit-reasoning` recipe (evidence-vs-inference-sort, then ladder-of-inference-check, then parallel-perspectives-review) already chains most of the checklist, as the dossier says.
- The dossier admits "the target holds mainly because the prior tag stands". That is a reason to keep a prior tag. The engine's rule is to honor the prior tag unless there is a concrete reason to overturn it, and findings 1 to 3 together are a concrete reason to mark it unresolved.

Where the move belongs: the stance part belongs in red-team-light (already there). The checklist part belongs in nothing new. If a seed list is wanted at all, `think-ladder-of-inference-check` is at least as good a home as red-team-light. Verdict "fold, not build" is sound. The specific target is not confirmed.

### 4. Minor: the Manifold source is described incompletely

The dossier says the chapter "cites the second edition (pp. 245-249) and gives an adapted figure". The page says the figure is "modified from Pherson and Pherson, 198-199" (a different Pherson work), and that the technique "is defined in more detail in Heuer and Pherson, 245-249". The second edition is SAGE/CQ Press, 2015, cited range 233-272. The figure has 11 questions, including "past or emerging contexts ignored" and "agency and structural factors". The dossier's paraphrase of the list is fair but is not a copy of the Heuer and Pherson list. Correction: say the question list comes from a figure modified from Pherson and Pherson, not directly from the 2nd edition.

### 5. Minor: Chang, Berdini, Mandel and Tetlock (2018) is now confirmable, and the dossier's characterization is off

CrossRef: "Restructuring structured analytic techniques in intelligence", *Intelligence and National Security* 33(3): 337-356, doi 10.1080/02684527.2017.1400230, online 10 November 2017. The dossier says the journal is unconfirmed and describes the paper as a critique of how fast the techniques multiplied. In Mandel and Tetlock (2018, *Frontiers in Psychology*, "Correcting Judgment Correctives in National Security Intelligence", 21 December 2018), the paper is cited for two points: the intelligence community gives little attention to noisy, unsystematic error, and the techniques may amplify noise by leaving many implementation decisions to analysts. Mandel and Tetlock also say the techniques spread "not because there is evidence it works". Correction: fix the journal and the characterization, and consider citing Mandel and Tetlock (2018) for the family-validation line, since it was readable.

### 6. Minor: Coulthart (2015) is confirmable at abstract level

The University of Pittsburgh page (d-scholarship.pitt.edu/26055) shows the title "Improving the Analysis of Foreign Affairs: Evaluating Structured Analytic Techniques". The abstract describes a systematic review (not a meta-analysis) of a random sample of more than 2,000 studies, covering 12 core techniques, with moderate to strong evidence for Analysis of Competing Hypotheses, brainstorming and devil's advocacy. The dossier's "reportedly" can be upgraded to "abstract read". Open point: whether Structured Self-Critique was one of the 12 techniques reviewed is not stated in the abstract. The devil's advocacy result bears on finding 1: if the technique carries a devil's-advocacy stance, the family evidence is less empty than the dossier says.

### 7. Minor: figures and bibliographic data checked and confirmed

- Huang et al. (arXiv 2310.01798, v2 14 March 2024; ICLR 2024 per OpenAlex; not retracted): Table 3, gpt-3.5-turbo-0613, CommonSenseQA 75.8 standard, 38.1 round 1, 41.8 round 2; GSM8K 75.9, 75.1, 74.7; HotpotQA 26.0, 25.0, 25.0. The dossier's GSM8K "75.9 to 74.7" is the round 2 value and should say so. The arXiv page names no venue; the ICLR attribution rests on OpenAlex.
- Mandel, Karvetski and Dhami (2018), doi 10.1017/s1930297500006628, JDM 13(6): 607-621: the abstract says the control group was "a little more accurate (and coherent)" and that MAE "decreased by 61%" after first coherentizing judgments and then aggregating them. The dossier attributes the 61 percent to "recalibration and aggregation"; the abstract ties it to coherentizing then aggregating. Minor wording fix.
- Sibbald, de Bruin and van Merrienboer (2013), doi 10.1111/medu.12080, *Medical Education* 47(3): 301-308: 15 experts, 18 ECGs, four conditions; 0.29 versus 0.03 errors corrected per ECG; 0.39 versus 1.04 net errors. The no-increase-in-cognitive-load finding is in the abstract (CrossRef), so the dossier's "search-result text adds" hedge can be dropped. No retraction.
- Kamoi et al. (2024), doi 10.1162/tacl_a_00713, TACL 12: 1417-1440: the abstract's point (1) matches the dossier's paraphrase.
- Madaan et al. (2023): arXiv abstract says 7 tasks and "~20% absolute on average"; OpenAlex lists NeurIPS, so the venue is resolvable as NeurIPS 2023 (low-medium confidence, one index).
- Artner, Girven and Bruce (RAND RR-1408, 2016; page also shows 9 January 2017): "little effort to assess", "do not offer definitive conclusions", no sample sizes. The landing page says "a broader range of potential outcomes"; it does not say "and implications". Drop "and implications" or cite the full report.
- Nemeth, Brown and Rogers (2001) appears in `skills/think-red-team-light/evidence/dossier.md` as the dossier says. The 20 percent ceiling ("about a fifth") is in `docs/contributing.md`.
- No quotation in the dossier or entry is non-verbatim. No number lacks a nameable source. No retraction found for any cited source (CrossRef and OpenAlex checked where a record exists).

### 8. Minor: the tier P is defensible, but the split should be stated against the conservative rule

`agents/think-research-framework.md` says a split or transferred read takes the lower grade. The dossier's honest read is P for the human practice and an untested, bounded agent form. The nearest shipped precedent, `think-ladder-of-inference-check`, is graded P with the same "transferred from human contexts, not AI-validated" language, so P is consistent with the library. A strict reading of the rule would give C. I recommend keeping P with medium confidence, and stating in the reasoning field that C is the alternative and why it was not chosen. The P grade also rests on a table of contents and two secondary sources, because the method section was not read. If a fold is admitted, the seed list added to the target should carry its own flagged grade, as the optional E-Prime rewrite does in `think-evidence-vs-inference-sort` (graded A inside a P skill). The dossier says the M grade does not transfer but does not say the added text would be labeled.

### 9. Minor: unverifiable and housekeeping items

- The claim that the third edition lists only "8.2 Challenge Analysis Techniques" was not reached by this verifier and stays unconfirmed. The second-edition table of contents (Chapter 9 Challenge Analysis, 9.1 Premortem Analysis, 9.2 Structured Self-Critique) is confirmed on the SAGE page.
- `proposed-entry.json` passes `node scripts/check-proposed-entry.mjs`. `foldInto: red-team-light` resolves to a `shipped` row. The registry row for red-team-light has family `perspective-shifting-and-multi-lens` while its SKILL.md says `assumption-and-belief-challenge`; the entry uses the latter. This mismatch is pre-existing and not caused by the entry.

## Test of the fold claim, summary

- Stance part: already in red-team-light (When to Use names the agent's own confident output). Agreed.
- Checklist part: spread across evidence-vs-inference-sort, consider-the-unknowns, ladder-of-inference-check, what-would-have-to-be-true, parallel-perspectives-review and authentic-dissent. Agreed, and it supports "no new skill".
- Boundary with premortem: red-team-light's When NOT to Use routes failure over time to premortem. Agreed. Note that secondary sources describe Structured Self-Critique as a follow-up to premortem, which supports keeping it out of premortem.
- Boundary with draft-blind-verification: Correction 2 in that dossier matches how this dossier uses it.
- Home: not confirmed as red-team-light (findings 1 to 3).

## What this verifier could not reach

- The method section of Heuer and Pherson (pp. 245-249), the single fact that decides the target.
- The third edition table of contents.
- The full RAND report, and the full texts of Coulthart and Chang et al.
- The Manifold and Mind Collection pages were read through the fetch tool's summaries, not raw text.
- A PDF of the book circulating online turned up in search; the verifier did not open it because its provenance is untrusted.
