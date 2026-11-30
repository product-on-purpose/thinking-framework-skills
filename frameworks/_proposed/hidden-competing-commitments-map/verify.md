# Verification report: hidden-competing-commitments-map

Verifier: adversarial, read-only, 2026-11-29. Files checked: `frameworks/_proposed/hidden-competing-commitments-map/dossier.md` and `proposed-entry.json`, against `agents/think-research-framework.md` and the shipped skills under `skills/`.

## Bottom line

The verdict (Reject, meaning document only) and the tier (A) both hold. I would not change either. The two row corrections the run claims (Reams relays the 30-40% figure from Kegan and Lahey; Markus is 2013 online and 2016 in print) are both correct. The dossier does contain two factual or framing errors that should be fixed before the entry is pasted (findings 1 and 2) and one selective citation (finding 3). The rest are minor.

Confidence: high on findings 1, 2 and 3 (each read first-hand in the source). Medium on 4 to 6 (judgment calls). The entry passes `node scripts/check-proposed-entry.mjs` (exit 0), the family `self-and-team-awareness` exists in the registry, and neither file contains an em-dash or en-dash.

## Findings

### 1. Major: "no majority agreement on any of the four change statements" misstates Philipsen et al. (2024)

The dossier (Program evaluation paragraph) and the entry `reasoning` both say the combined departmental data showed no majority agreement on any of four change statements. The paper's own text (p. 23) says the opposite for two of the four: "Most attendees answered either 'somewhat agree' or 'agree' to the statements on identifying barriers and confidence in achieving their goals, while responses to removing barriers and changes in views about their roles were more mixed."

I rendered Figure 8 (p. 24) at 220 dpi and read the seven bars per statement (strongly agree, agree, somewhat agree, both agree and disagree, somewhat disagree, disagree, strongly disagree). The bar labels do not sum to the stated n, so the table gives both denominators:

| Statement | Stated n | Sum of bars | At least somewhat agree | Strongly agree or agree only |
|---|---|---|---|---|
| Better at identifying barriers | 86 | 83 | 61 (71% of n; 73% of bars) | 36 (42% of n; 43% of bars) |
| Confidence to contribute to goal | 125 | 107 | 77 (62% of n; 72% of bars) | 47 (38% of n; 44% of bars) |
| Better at removing barriers | 83 | 75 | 44 (53% of n; 59% of bars) | 17 (20% of n; 23% of bars) |
| Change in view about role | 79 | 74 | 41 (52% of n; 55% of bars) | 25 (32% of n; 34% of bars) |

I do not know why the bars fall short of n (unlabeled bars or blank responses are possible). On either denominator the conclusion is the same. The claim is true only if "agreement" means the strict agree and strongly agree categories, and the dossier never says that. Counting "somewhat agree" as the paper's own sentence does, every statement has a majority. Fix: replace the sentence with a count under a stated threshold, or say plainly that fewer than half chose agree or strongly agree.

Related omission in the same paragraph: the Department X result (67% views, 75% behaviors) is described in the paper as preliminary ("data analysis is ongoing"), with a goal only tangentially about diversity, and the same group reported 78% (views) and 92% (behaviors) for department-level change. The dossier gives the individual figures but not that caveat. This does not change the tier. The evidence stays anecdotal in form either way.

Other Philipsen figures I checked and confirmed: 127 of 224 (57%); 33 of 91 (36%); 50% (n=17) views and 46% (n=15) behaviors; 73% of 15 said no department-wide change in views; 67% (n=27) and 75% (n=30) for Department X; the quote about impact depending "to a large degree on time committed" (p. 29); blind-sided and disoriented groups (pp. 29-30); hurt feelings re-emerging (p. 31); some said the barriers were not theirs and others said the real barriers were structural (p. 25); Helsing is Director of Minds at Work and a co-author; the lead author holds a Minds at Work coach certification. DOI resolves to advancejournal.org article 89859, volume 4, issue 2, online 2024-01-18 (CrossRef).

### 2. Major: the 30-40% miss rate is stated as a decisive reason, but the primary source says the refined procedure greatly reduced it

Confirmed first-hand: Reams (2009), p. 177, says "around 30-40% of people did not get to a really profound and useful big assumption", and he adds that he would say it "was reflected in the work with this group". The dossier's correction of the 2026-10-19 row is right: it is a relayed originator observation, not a field account.

I then read the primary source, which the dossier says it did not read: the 2009 book, chapter 9 opening page ("Diagnosing your own immunity to change"), in the HarvardX course reader at `courses.edx.org/c4x/HarvardX/GSE1x/asset/ImmunityToChange.pdf`, on the page just before printed p. 228. It says: "as many as 30 to 40 percent did not" have a powerful experience, and that many of them "had not had as valuable a learning experience". It continues: "As a result of these revisions, we have greatly reduced our 'failure rate'. It is not uncommon now for nearly everyone who undertakes the process to develop an immunity map that feels powerful or intriguing (a 4 or 5 on a scale of 1-5)."

Three consequences:

1. The figure describes the pre-2009 exercise. The originators claim the revised procedure, which is the one a skill would copy, fixed most of it. The dossier says "original exercise" in places, which is accurate, but it still lists the miss rate as one of three decisive reasons (reason 3). Its sentence "this run found no count of how often the refined procedure misses" is literally true, because "nearly everyone" is a vague claim and not a count. But the dossier omits the originators' claim of improvement, a self-rated 4 or 5 on a five-point scale, which is unaudited and originator-reported yet is the only statement about the refined procedure's miss rate that exists.
2. The primary wording is "a powerful experience" and "as valuable a learning experience", not "did not reach a useful big assumption". The big-assumption wording is Reams's paraphrase. The dossier presents the paraphrase as the originators' observation.
3. Reams (p. 177, a few lines below the 30-40% sentence) also says the original design got "really good results for only 60-70% of people", consistent with the book.

Effect on the verdict: reason 3 is weaker than stated. Reasons 1 (only a facilitated package was compared) and 2 (columns three and four are introspective and unverifiable) carry the Reject by themselves. Fix: reword reason 3 to say the figure is for the superseded exercise and that the originators report a much lower miss rate after revision on their own self-rating, and quote the book's wording. I could not confirm the printed page number from the excerpt, so cite chapter 9 and say the page was not confirmed.

The same excerpt supports the dossier's "weeks or months" claim: "Be ready to devote a few months" and "most people notice significant and encouraging changes in about twelve weeks", with about thirty minutes a week. The dossier attributes the claim to the 2001 Harvard Business Review article through search-result text. I could not reach the 2001 article (HTTP 403 on three copies), so that attribution stays unconfirmed, but the 2009 book supports the substance. The same excerpt says a reader "might prefer to work through your immunity on your own (using this chapter as a guide)". The originators therefore publish a self-guided route, which the dossier's framing ("facilitated and long") underplays. No study has evaluated that route, so the evidence conclusion stands.

### 3. Major: the Miller and Rose (2015) caution is cited one-sidedly and points the other way for the dossier's own intended user

The dossier, in "When it helps / when it misleads" and in reason 3, says weighing reasons against change lowered commitment. Verified in the Miller and Rose PDF: "In a series of four experiments Nenkov and Gollwitzer (2012)" found decisional balance "significantly decreased goal commitment for people who were still deliberating". The same paragraph continues: "In contrast, people who had already decided to pursue the goal showed significantly increased goal commitment following the DB procedure." A fitness-centre randomized trial with already-committed members showed the same, and the review concludes that querying pros and cons "may increase goal commitment and persistence after the person has already decided". The Nenkov and Gollwitzer record resolves: JESP 48(1): 106-121, 2012 (CrossRef), title "...The positive effects of defensiveness".

The dossier does scope the caution to ambivalent people, and it says the caution is not a grade input. But the dossier's own proposed wall for any skill is "a person who has already decided to change", which is the group for whom the cousin evidence shows the opposite effect. The dossier never says so. The analogy is also loose: the worry box lists fears that arise when imagining the opposite of a column-two behavior, which is not a two-sided pros-and-cons ledger. (The book's column-two line "We aren't looking for balance here" is about listing only behaviors that work against the goal, not about pros and cons, so it does not bear on this point.) Fix: either drop the caution or state both halves of the finding and say the transfer to the map is doubtful in both directions.

### 4. Minor: overlap with think-woop is reported above the library's own ceiling while the dossier calls the move "distinct"

`agents/think-research-framework.md` sets a distinctness ceiling of roughly 20 percent shared working mechanism. The dossier puts think-woop at "about a quarter to a third" (inherited from the wave-4 run A estimate in `frameworks/registry.mjs`, not computed here) and in the same breath says "The move is distinct." My count agrees with the quarter-to-a-third band or higher: column 1 maps to WOOP's Wish, column 2 to its Obstacle, and WOOP step 3 already names "fear" as a kind of internal obstacle (`skills/think-woop/SKILL.md`, line 36), so the worry in column 3 can be partly captured by a WOOP obstacle. That is two of five ITC steps by count (40%). Reading the quoted WOOP step 3 and the full skill, I confirm WOOP never asks what the obstacle protects the person from, and the posture conflict is real (WOOP binds an if-then plan against the obstacle; the book tells the reader to resist devising fixes at column two). So distinct-in-move holds, but the dossier should say plainly that the shared-step overlap is above the 20 percent ceiling and that this independently argues against a Build. This does not affect the Reject.

### 5. Minor: the nearest-skills list omits two shipped skills that bear on the argument

I read the "When NOT to Use" sections of `think-woop`, `think-contradiction-tension-mapping`, `think-what-would-have-to-be-true`, `think-ladder-of-inference-check`, `think-iceberg-model`, `think-speculative-harms-anti-goals`, `think-dialectical-bootstrapping`, `think-five-whys`, `think-decision-journal`, `think-belief-update-routine`, `think-authentic-dissent`, `think-causal-layered-analysis` and `think-interest-based-negotiation`. For the instruction steps I read the opening steps (typically steps 1 to 5, fewer for the longer skills) of most of them, and only the single step quoted above for `think-interest-based-negotiation` (step 2) and `think-authentic-dissent` (step 4). I did not read every step of every skill. The dossier's descriptions of the skills it names are accurate. For `think-contradiction-tension-mapping`, the "deeper fear" step exists and the skill does manage a polarity, as the dossier says. Two omissions:

- `think-interest-based-negotiation` (step 2, "Separate positions from interests") has the closest structural analogue of "what does the stated stance serve", though it is aimed at counterparties, so the dossier's "no shipped skill asks that question" is slightly too strong. It remains distinct, because the target is the user's own self-undermining behavior, not a counterparty's position.
- `think-authentic-dissent` already encodes the library precedent for the wall the dossier says a skill would need: an AI cannot be the genuine source, so anything it writes is flagged as constructed rather than held. Citing it would show that "no agent-written columns three and four" has a shipped precedent.

I found no shipped skill that elicits a hidden competing commitment. A recursive grep of `skills/` (all files, no result limit) for "competing commitment", "immunity to change", "immunity map" and "big assumption" returned no match, so the distinctness claim holds.

### 6. Minor: tier reasoning is sound, with two wording problems

Tier test against the conservative rule: the honest read is split A/P and transferred from facilitated human use, so the lower grade applies, and A is lower than P and V in the library's own order (`docs/contributing.md`: S, M, P, V, A, C, X). Nothing I found is contradictory enough for X, and the method has been used and reported on widely enough that C ("under-tested") is the worse fit. Tier A is agreed. The wording problems:

- "That transfer would cap the grade at P" is a loose gloss. `think-woop` ships at S with the same human-subject transfer flagged and not capped (`skills/think-woop/SKILL.md`, Evidence). The sentence is harmless here because A is already below P, but it states a rule the catalog does not follow.
- The "Why not V" paragraph says the favorable reports include peer-reviewed work by authors "not listed as Minds at Work staff", naming Markus. Markus is a single author affiliated with Harvard University (CrossRef and OpenAlex), the originators' institution. I could not determine whether she had any tie to the coaching provider, so independence of the one comparison-group study is unconfirmed, not established.

### 7. Minor: source checks

Confirmed through CrossRef or OpenAlex (authors, venue, volume, pages, year):

- Markus: JABS 52(2): 215-230; online 2013-09-20, print 2016-06 (CrossRef). The abstract matches the dossier: 45 coached supervisors against 25 from the same company, reported progress, "most" intent to reuse the tools "especially the four-column map". It states no random assignment and no baseline. Full text is HTTP 403, so the design beyond the abstract is unseen by me too. The dossier's inference that the study cannot separate the map from coach attention or self-selection is reasonable but is inference, not a reading of the methods section.
- Helsing, Howell, Kegan and Lahey: HER 78(3): 437-465, 2008. Abstract is a single-participant case study with no figures.
- Reams and Reams (2015): IJEBCM 13(2): 14-28; eight coaches; abstract matches.
- Bochman and Kroth (2010): Learning Organization 17(4): 328-342; the abstract matches (integration with Argyris and Schon). Note that Philipsen's own reference list gives a different DOI (10.1108/02621711111126828) for it; the dossier's record (10.1108/09696471011043090) is the one CrossRef returns.
- Bowe, Lahey, Armstrong, Kegan, Medical Education 37(8): 715-722 and 723-733 (2003). The dossier lists one author order for both parts. Part II is ordered Bowe, Lahey, Kegan, Armstrong in CrossRef. The abstracts are originator-written descriptive accounts with no figures, matching the dossier's grade.
- Reams (2009), Integral Review 5(1): 170-182; read in full from the journal PDF. The dossier's description is accurate: first-person account, no outcome data, p. 172 mentions feedback from others.
- Kjellström (2009), Integral Review 5(2): 116-132; the replies by Zeitler and by Reams (and Kjellström's rejoinder) are in vol. 6 no. 2 (2010). The dossier's summary matches the abstract text.
- OpenAlex: 1,120 citations for the 2009 book (record W1486896886). Confirmed.
- Minds at Work page: carries the TM symbol; the heart-patient figure is attributed to an unnamed "landmark medical study" and cited to no source, so excluding it is correct.
- Trademark: the Justia record lists Reg. No. 4195109, registered 2012-08-21, Sections 8 and 15 accepted 2017-11-13, owner shown only as an LLC (consistent with what a search returned). I could not open the Justia page (bot challenge) or USPTO, so the number, dates and status are unconfirmed by me, as the entry already says. The status after the 2022 renewal window is unknown.
- Retraction check: I queried OpenAlex `is_retracted` for nine DOIs (Markus, Philipsen, Helsing et al., Reams and Reams, Bochman and Kroth, Miller and Rose, both Bowe parts, and Nenkov and Gollwitzer). All returned false. I also queried CrossRef `works?filter=updates:<doi>` for the same set where the API answered (it returned zero notices for Bowe Part I, Nenkov and Gollwitzer, Reams and Reams, Bochman and Kroth, Miller and Rose, and, on a retry, Bowe Part II, Markus, Philipsen and Helsing et al.). Reams (2009) and Kjellström (2009) have no DOI, so neither check could run on them. I found no sign of a retraction, which is not proof for those two.
- Quotation check: the dossier's quoted strings are few. "I am committed to not having people dislike me" appears in the 2009 book excerpt (chapter 9, third-column examples) as "I am committed to not having people dislike me, to not having people think I have gone over to the 'dark side.'", so the dossier's quote is a verbatim fragment but is unattributed to a page. The "if I do X, something terrible about me will be exposed" form is an illustration the dossier labels as "a typical answer has the form", and the phrase does not appear in the excerpt. The team-lead case is invented and labeled "a short case". The "subject to" idea matches the book's "subject" to "object" wording. The Reams 30-40% sentence is paraphrased, not quoted, and the paraphrase tracks Reams's wording. I found no unmarked verbatim quotation that fails to match its source.

Not verified: the Justia MINDS AT WORK filing date (2000-10-19), the 2001 HBR article's own text (blocked), and Markus's methods section (blocked).

### 8. Minor: entry housekeeping

- The proposed entry's `reasoning` repeats the finding 1 and finding 2 wording, so both errors need fixing in the JSON as well as the dossier.
- The `sources` array omits Bowe et al. (2003) and Kjellström (2009), both of which the reasoning cites. The validator does not require them, but the cited-but-unlisted sources will not appear in the published source list.
- The existing registry row carries `preliminary: true`. The proposed entry drops it, which is presumably intended now that vetting is done, but the run does not say so.
- I found no numeric claim in the dossier without a nameable source apart from the items already excluded.

## What I could not confirm

- Markus's design details (random or non-random assignment, any baseline) because the full text is blocked.
- The print page of the 30-40% sentence in the 2009 book (only the chapter excerpt was available).
- The 2001 Harvard Business Review article's wording on timing.
- Current USPTO status of Reg. No. 4195109 and the owner of record.
