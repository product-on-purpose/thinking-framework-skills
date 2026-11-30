---
title: Tetralemma - adversarial verification
slug: tetralemma
verified: 2026-11-30
verifier: read-only adversarial verifier (no git, no edits outside this file)
---

# Tetralemma: adversarial verification of the engine run

## Bottom line

The verdict (Fold), the status (fold), the foldInto target (`contradiction-tension-mapping`, status shipped at registry.mjs line 1560) and the tier (C) all survive. Confidence in the verdict is high. Confidence in the tier is medium-high.

Two findings need correction before the dossier is trusted as written. Finding 1 shows the dossier's "no test of the method was found, in any form" is false, although the correction does not change the tier. Finding 2 shows the dossier overstates how much of the tetralemma's working trigger the fold target can actually reach.

Everything else is Minor. No quotation I checked is materially wrong, no figure lacks a source, and no cited paper is retracted.

I ran `node scripts/check-proposed-entry.mjs` on `proposed-entry.json`. It passes (single-entry shape only).

## How I checked

| Source | How I read it | Result |
|---|---|---|
| Roth, Schneckenberg, Valentinov, Kleve (2023) | CrossRef record, OpenAlex record, and the authors' accepted manuscript (8 pages, received Aug 2021, accepted Dec 2021) from derroth.com, read as extracted text. I could not read the typeset ScienceDirect version (closed access, HTTP 403). | Existence, authors, venue, 41(2): 191-198 confirmed. Every content claim confirmed (see Finding 6). Page numbers cited in the dossier (3-4, 4-5) are for the typeset version and I cannot confirm them. |
| Kleve, Roth, Köllner, Wetzel (2020) | CrossRef record and abstract | Confirmed: JOCM 33(2): 433-446, issued 2020-03-18, abstract calls it "conceptual article", reframes dilemmas "without dissolving the tensions". |
| Roth and Valentinov (2026) | CrossRef record and abstract | Confirmed: J. Business Ethics 205(4): 863-878. Issued online 2025-09-19; the issue is dated May 2026. |
| Kießling (2023) | Full PDF, all 11 pages, read as text | Every page-cited claim and the "hervorragendes Tool" conclusion confirmed. |
| Varga von Kibéd and Sparrer (11th ed., 2020) | Publisher sample PDF, 19 PDF pages | Edition, 1999 forewords, 1995 origin text, von Schlippe p. 11, authors' pp. 17-18 confirmed (see Finding 5 for one paraphrase slip). |
| Priest (2010) | SJSU ScholarWorks page | Confirmed. Abstract does not mention decisions. |
| Weinhold et al. (2013), Hunger et al. (2014) | CrossRef and OpenAlex | Weinhold confirmed (doi 10.1037/a0033539, 60(4): 601-609). Hunger now confirmed (doi 10.1111/famp.12051, *Family Process* 53(2): 288-306, online 2013-11-19). |
| Putnam, Fairhurst, Banghart (2016); Jayatilleke (1967); Sparrer (2007) | CrossRef, and the reference list of the Roth manuscript | Putnam 10(1): 65-171 confirmed. Jayatilleke 17(1/4): 69-83 confirmed by the Roth reference list (CrossRef gives only the start page). Sparrer (2007) confirmed as listed in the Roth reference list. |
| Volk (2022) | Web search only | Thesis exists at kluedo.ub.rptu.de (title "Organisationsberatung als kontinuierlicher Balanceakt"). I did not re-read its table of contents. |

Retraction check: OpenAlex `is_retracted` is False for the three Roth papers, Weinhold, Hunger, Putnam, Priest and Jayatilleke. CrossRef lists no retraction or correction relation for the ones I fetched. Roth and Valentinov carries one benign correction (formatting codes removed, 29 Sep 2025). No retraction found.

## Findings

### 1. Major - "No test of the method was found, in any form" is false

The dossier (What the evidence says, first paragraph) says no result in three searches "reported a sample, a comparison or an outcome measure". OpenAlex search for "tetralemma coaching" returns, as its first hit, a study that does:

- Voigt (2025), *Vom dichotomen zum integrativen Denken: Das Tetralemma als methodischer Zugang zur Erweiterung des Denk- und Handlungsraums bei ambivalenten Entscheidungsprozessen im Coaching*. Bachelor's thesis, Hochschule Zittau/Görlitz, submitted Aug 2025, on Qucosa (slub.qucosa.de/id/qucosa:99635).
- It runs a qualitative content analysis (Kuckartz and Rädiker 2022) of six video-recorded Tetralemma-Aufstellung coaching sessions. It reports shifts in how clients perceive the decision and "indications" of a changed frame, and concludes the tetralemma "may function as an effective instrument".
- There is no control group. The format is the Aufstellung (embodied) form, as far as the page shows.

Effect on the verdict: none. A six-session qualitative bachelor's thesis is tier A at best, it studies the embodied form, and the split rule still caps the grade at C. The tier stands.

Effect on the dossier: the sentence is wrong as written, the "could not reach" list omits it, and the sources table lacks it. Correct the sentence to "no controlled or comparative test; one qualitative case analysis (Voigt 2025, n=6 sessions, embodied form) at tier A", and add Voigt to the table. This matters downstream, because the target skill's dossier line 91 and its evidence line will be rewritten from this text.

Related undercounts in the same section, all found by the same OpenAlex search:

- "Three peer-reviewed papers" argue for the tetralemma. There are at least six peer-reviewed items on it. The other three are Arnold, Kleve and Roth (2023), *Systems Research and Behavioral Science* 40(4): 713-722, which uses an "illustrative example" from family-business succession and reports no data. Anālayo (2021), *Mindfulness* 13(6): 1410-1417, a conceptual paper by an author outside the Roth group. Roth and Shedleski (2025), *JOCM* 39(1): 195-204, a "general review", which the dossier lists as "not read or confirmed here". It exists. Its DOI is 10.1108/jocm-10-2025-0928.
- All six are conceptual or illustrative, so the "C, conceptual" characterization holds. The statement that the three cited papers "all share an author" is correct for those three, and it still reads as a fair warning about a single research group. Anālayo (2021) is independent of that group.
- Also visible and unread: Kleve (2011), *Aufgestellte Unterschiede: Systemische Aufstellung und Tetralemma in der Sozialen Arbeit* (book), and Tschacher and Bannwart (2021) on embodiment and effect factors in coaching (*Organisationsberatung Supervision Coaching*). Neither changes the grade.

### 2. Major - the fold target cannot be reached from the tetralemma's own trigger, and the "no neither step" argument for rejecting the runner-up is circular

The dossier calls step 1 of `think-contradiction-tension-mapping` "already a router across the tetralemma's positions" and says the fold "stays where the routing already is". I read the target whole.

- The target's description ends "Not for a dissolvable trade-off and not for a real either/or choice." Step 1 says "Proceed only if the answer is 'polarity.'" Its eval file lists "we have three options... need to commit to one" as a should-NOT-trigger case.
- The tetralemma's real trigger, per the dossier's own source, is a stalled A-or-B choice where both options "have already been thought through" (Kießling p. 4). That is the case the target's description excludes.
- So the "neither?" pre-step is reached only after a user has already framed a chronic polarity and the skill has fired. A user stuck between two weighed options does not reach it. The dossier names this as the "entry-point mismatch" and moves on as "a routing question". It is more than that: it limits what the fold actually delivers, and the table's "High; carried word for word" overlap for the neither row measures wording, not reachability.
- The runner-up, `think-contradiction-resolution`, triggers on "a decision has hardened into an either/or", which fits the tetralemma's entry far better. The dossier rejects it partly because "it has no 'neither' step". But the target only has one because wave-4 decision D7 added it on 2026-10-20. Adding the same optional question to contradiction-resolution would be the symmetrical move, so that reason is circular. Its other reason (step 1 routes a non-tension to problem-restatement rather than across all positions) is real.

Where the move belongs, my view:

- Not as a new skill. Distinctness fails, so the Fold verdict is right and I agree with it. Confidence: high.
- The shipped home (the target) is acceptable for the chronic-polarity case and costs nothing, so I do not recommend moving it. Confidence: medium.
- The stalled-choice entry has no home. The dossier should say so plainly instead of saying the routing is already in place. If the maintainer wants the fifth question added, the same text should be offered to contradiction-resolution's step 1 and to the advisor's routing, or the fifth question will sit behind a gate that the tetralemma's own users do not pass. This is a decision for the maintainer, not a defect in the verdict.

### 3. Minor - the dossier misplaces a phrase in the target skill

The dossier (When it helps / misleads, "Both becomes a compromise") says the target's "When NOT to Use" "names this false-consensus trap". In the target, "the false-consensus trap" appears in When to Use (SKILL.md line 20). When NOT to Use names the "false-balance trap" (line 30) and "manage both as an excuse to never decide" (line 28). The substance is right and the section name is wrong.

### 4. Minor - Roth and Valentinov year, and Roth et al. year

CrossRef and OpenAlex give 2025 for Roth and Valentinov (online 19 Sep 2025). The 2026 date is the issue date of 205(4). The dossier's numeric self-check says its years come "from the records above". Pick one and say so: "2025 (online), issue 205(4) dated 2026". Likewise Roth et al. (2023) was online in Dec 2021, and OpenAlex lists 2021. The 2023 date is the issue date and is correct for the citation as written.

### 5. Minor - one paraphrase of the originators' preface is loose

The dossier says that in the authors' preface "the representatives' body perception takes the place of interpretation (pages 17-18)". The text (book p. 18) says body perception takes the place of the "phänomenologische Schau", the phenomenological vision that family constellations use. A separate bullet (p. 17) says change comes "durch Erfahrung, nicht durch Deutung" (through experience, not interpretation). Both support the dossier's point that the originators' form is embodied. Reword the sentence to quote the right contrast.

Two further nits in the same area:

- The Kießling fifth-position quotation is capitalized in the source ("All dies nicht und selbst das nicht"). The dossier quotes it in lower case, which is trivially non-verbatim.
- The sample's own front matter shows the book also contains non-constellation material that the dossier does not mention: Part I (Querdenkübungen), a self-questioning method in IV.2, and "two experiments in setting up for yourself" (VIII.13). The dossier already lists Parts III and IV as unread, so its statement that no source reports cases for a verbal form is a statement about what it found, not about the book. It is correctly scoped; keep it scoped.

### 6. Minor - the jurisprudence-origin claim has candidate sources that the dossier does not name

The dossier says Roth et al. state the Indian-jurisprudence origin "without a citation that this run could follow". In the Roth manuscript, the sentence immediately before it cites Jayatilleke (1967), Sparrer (2007), von Kibéd (2006) and Roth, Parsons and Brown (2017) for the tetralemma, and the jurisprudence sentence itself is uncited. So the claim is genuinely unsourced at sentence level, but Jayatilleke (1967, pp. 69-83) is the obvious place to look and was not tested. Also omitted: von Kibéd (2006), "Solution-Focused Transverbality: How to keep the Essence of the Solution-Focused Approach by extending it", in Lueger and Korn (eds.), *Solution-Focused Management*, Hampp, p. 41. Its title suggests a verbal extension of the method. That bears directly on the dossier's central claim that the verbal form has no practice record. It should be named as unread.

Content claims I confirmed in the Roth manuscript, all verbatim-compatible with the dossier: a judge could rule for one party, the other, both or neither; the Buddhist variant adds a fifth position negating the four; the fifth position represents the idea that most dilemmas result from ill-defined problems rather than insoluble ones; dilemmas arise from distinctions "not mutually exclusive and jointly exhaustive"; the tetralemma maps onto Putnam et al.'s either-or, both-and and more-than responses and adds neither-nor.

### 7. Minor - Roth and Valentinov is labelled "conceptual" from the abstract alone

The dossier admits it read only the abstract. The abstract says the paper "offers a framework" and "concludes" a strategy, and it reports no data. "Conceptual" is a fair inference, and "no empirical test" is an absence in the abstract. Keep the grade-line wording as "conceptual (abstract only)".

## Claims I confirmed first-hand

- Kießling (2023): 11 pages; capstone at InKonstellation, Cologne; origin in Indian jurisprudence on p. 4; fifth position as a later Buddhist addition (p. 4); stalled-choice recommendation (p. 4); move away from rational weighing to felt sense (pp. 4-5); five positions (p. 5); "synthesis of both options" prompt (p. 8); "neither" felt best may mean not wanting to decide yet (p. 9); conclusion "hervorragendes Tool" with the strongest claim made for the floor-anchor form (p. 10); no clients, cases or outcomes anywhere in the text.
- Book sample: eleventh edition, 2020; forewords dated September 1999; the authors' note that this is an expanded version of a 1995 text (book p. 19); von Schlippe's foreword calls constellation work "vorwiegend nichtsprachlich" on p. 11; the authors list differences between structural and family constellations on pp. 17-18, including representatives' body perception; the tetralemma constellation is in Parts III and IV, outside the sample.
- Bibliographic records for Weinhold, Hunger, Putnam, Jayatilleke, Priest and Kleve (all details above).
- Registry: tetralemma row is `preliminary: true`, tier A, foldInto `contradiction-tension-mapping`; the CHANGELOG line 137 and target dossier line 91 record the pre-step at A with the "only German-language" wording that the new dossier corrects.
- `dialectical-synthesis` is folded into `red-team-light` with its integrate-to-a-third tail split between contradiction-resolution and contradiction-tension-mapping, as the dossier says.
- The wave-4 research record has run A as fold at A, run B not searched, run C build at P, as the dossier says.

## Tier test

Rule (agents/think-research-framework.md, non-negotiables): a split or transferred read takes the lower grade. `TIER_RANK = ['S','M','P','V','A','C','X']`, so C is below A.

- The A half is a testimonial and a small qualitative record (Kießling 2023; now also Voigt 2025) for the embodied floor-anchor form, which the originators and Kießling both describe as moving the client away from rational weighing.
- The C half is the verbal check the fold actually carries, supported only by conceptual papers.
- The A evidence is for a different form from the one the fold carries, so the read is both split and transferred. Either condition alone sends the grade to C. I agree with C.
- Voigt (2025) does not lift the grade: it is a bachelor's thesis, uncontrolled, qualitative, six sessions, embodied form.
- I agree the precedent of `hidden-competing-commitments-map` staying at A does not decide this case, because the rule is explicit and applies here.
- One wording issue: the dossier's "This overturns the preliminary row's A" is right, but the parent skill is itself tier C, so the pre-step now matches its parent. That is a reassuring consistency, not an extra reason.

Confidence in C: medium-high. I did not find evidence for any grade above C for the verbal move, and I did not search PsycINFO or Google Scholar, as the dossier also did not.

## Fold target and neighbours

- `think-contradiction-tension-mapping`: shipped, tier C. Step 1 contains the "neither?" pre-step (the "fourth corner") exactly as the dossier quotes it. Gate and reachability caveat: Finding 2.
- `think-contradiction-resolution` (M/P): description triggers on a hardened either/or; its When NOT sends "no real opposition" to `think-problem-restatement` and an unresolvable polarity to tension mapping. No neither step. Plausible joint home for the fifth-position question.
- `think-problem-restatement`, `think-frame-creation`: confirmed as the existing homes for "none of these framings". `think-frame-creation` names the goal-reformulation failure (Vermaas and Dorst 2015) as the dossier says.
- `think-assumption-reversal`: confirmed it is not organized around a binary and has no "both" step; the dossier's rejection holds.
- `think-decision-option-review`: confirmed as the destination for a real choice. Its When NOT says nothing about testing the framing, so the "neither" check has no shipped home on the choosing side.

## What I could not check

- The typeset Roth et al. (2023) page numbers. I read the authors' accepted manuscript, whose content matches, but its pagination is not the journal's.
- Full text of Kleve et al. (2020), Roth and Valentinov (2026), Roth and Shedleski (2025), Arnold et al. (2023) and Anālayo (2021). I read abstracts only.
- Volk (2022) table of contents, Jayatilleke (1967) and von Kibéd (2006) text, Parts III and IV of the book, and the full text of Voigt (2025).
- Whether "Systemische Strukturaufstellungen" or "SySt" is a registered mark. Not checked, same as the dossier.
