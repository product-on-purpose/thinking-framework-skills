---
title: "Draft-Blind Verification - quick sample"
description: Draft-Blind Verification on a policy analyst's briefing note, run by hand with a second reader who had not seen the note.
sidebar:
  label: draft-blind-verification
---

> A compact worked example of [Draft-Blind Verification](../../frameworks/think-draft-blind-verification/) on a realistic situation. For full end-to-end narratives see the [Showcase](../../showcase/); for the evidence behind the method see its [framework page](../../frameworks/think-draft-blind-verification/).

## Situation

Priya is an analyst at a federal agency. She has written the background section of a briefing note on the agency's public-records backlog, and her division director will quote it on Thursday in a meeting with the agency's general counsel. She wrote the statute dates from memory. She knows that rereading her own paragraph will not catch a date she has misremembered, because she would simply read the same date again. She runs the method by hand and keeps a written record of each step. Her tool cannot start a separate conversation, so she uses the human form of the blind step: a colleague in the records office who has not seen the note. She has no source to hand. The statutes' texts are in the agency's legal library, which is closed until Friday, and the annual report with the request counts is with the records office until then.

## Prompt

```text
/think-draft-blind-verification
Draft: the background section of a briefing note for my division director on our public
records backlog. Full text: "The Administrative Procedure Act was enacted in 1948 and set
the baseline for how agencies make rules. The Freedom of Information Act followed in 1966.
The Paperwork Reduction Act was first enacted in 1980. Last year the agency received 4,200
public-records requests and closed 83 percent of them within the statutory deadline.
Response times have become unacceptable."
Reader and use: the director will quote this in a meeting with general counsel on Thursday.
Constraints: I am running this by hand and recording each step. This tool cannot open a
separate conversation, so a fresh context is not possible. A colleague in the records office
has agreed to be my second reader. She has not seen the note and I will not show it to her.
I have no source to hand: the statutes are in the legal library, which is closed until
Friday, and the annual report stays with the records office until then.
Need: the questions to send my colleague. When her replies come back I will paste them in and
I want the ledger.
```

After her colleague replied, Priya sent a second message with the replies. The Administrative Procedure Act question came back as "1946". The Freedom of Information Act question came back as "1966". The Paperwork Reduction Act question came back as "Around 1980, or maybe the early eighties. I am not sure."

## The artifact

## The draft and the variant

- **Draft:** The background section of a briefing note on the agency's public-records backlog, for the division director to quote to general counsel on Thursday.
- **Variant that ran:** **second reader.** A colleague in the records office answered the questions and had not seen the note.
- **How the blind step got its context:** no fresh context was possible in the tool, so the questions went to a person. The colleague received only the three questions. An instruction to ignore the note was not used, because she never saw it. The human form is untested: no study tests this route for self-checking.
- **Sources consulted:** none.

## Summary (top of the artifact)

The second-reader variant ran. Three factual claims were checked: one agrees (not contradicted), one conflicts, and one cannot be answered because the reply was too vague to compare. One claim, the request counts, needs the agency's annual report and was never sent to the colleague. Two statements are a characterization and a judgment, so they were not verified. The draft changed in one place. The Administrative Procedure Act's year conflicts, and with no source to hand the claim is flagged unverified with both values, not settled. The agreement does not confirm the Freedom of Information Act year, because a shared memory could repeat the same error.

## Claim table

| # | Claim (from the draft) | Verification question (verbatim) | Independent answer | Basis | Verdict | Action on the draft |
|---|---|---|---|---|---|---|
| C1 | The Administrative Procedure Act was enacted in 1948. | "In what year was the Administrative Procedure Act enacted?" | "1946." | recall | **conflict** | flagged unverified with both values |
| C2 | The Freedom of Information Act followed in 1966. | "In what year was the Freedom of Information Act enacted?" | "1966." | recall | agree | unchanged |
| C3 | The Paperwork Reduction Act was first enacted in 1980. | "In what year was the Paperwork Reduction Act first enacted?" | "Around 1980, or maybe the early eighties. I am not sure." | recall | **cannot answer** (too vague to compare) | unchanged; listed as unverified |

None of the three questions contains the year the draft states, offers it among options, or asks for confirmation. A leaked version of C1 would read "Was the Administrative Procedure Act enacted in 1948?", which hands the colleague the draft's answer.

## Source-required claims (never sent to the blind pass)

| Claim | Why a blind pass cannot answer it | Source that would settle it | Status |
|---|---|---|---|
| "Last year the agency received 4,200 public-records requests and closed 83 percent of them within the statutory deadline." | It is the agency's own internal count. | The agency's annual records report, held by the records office until Friday. | unverified |

## Not verified (out of scope)

- "... set the baseline for how agencies make rules." (a characterization of a statute's role, not a discrete fact)
- "Response times have become unacceptable." (a judgment)

## Unverified after this run

- **C1, the Administrative Procedure Act's year.** The colleague's answer conflicts with the draft, and neither is a source. Settle it against the Act's own enactment notes in the legal library on Friday, or before Thursday if another source can be reached.
- **C2, the Freedom of Information Act's year.** It agrees, which means it is not contradicted. The same legal library source would confirm it.
- **C3, the Paperwork Reduction Act's year.** The colleague's reply was too vague to compare. Settle it against the same source.
- **The request counts.** Settle them against the annual records report on Friday.

## Changes to the draft

Only C1 changed. The sentence now reads: "The Administrative Procedure Act was enacted in 1948 [unverified: this note says 1948, an independent check says 1946; check the Act's enactment notes] and set the baseline for how agencies make rules." No other text was changed. The agree row C2, the cannot-answer row C3, the source-required claim and the two out-of-scope statements stand as Priya wrote them.

*Note: this ledger is a structured aid, not a verification. Its governing evidence tier is C and it describes people: no study tests a person checking claims blind to their own draft, so the second-reader route used here is untested. The agent line is graded M and narrow, one direct ablation on closed-book factual recall. Blinding adds no knowledge the checker lacks, a source outranks the independent answers, and an agreement means "not contradicted". See the [framework page](../../frameworks/think-draft-blind-verification/) for the full caveat.*

## Why this framework fits

Priya's risk was a date she had written from memory and would read the same way again. Rereading her paragraph could not catch it, but a colleague who never saw the paragraph, asked only "In what year was the Administrative Procedure Act enacted?", gave a different year. The questions were open, so they carried no answer to copy. Neither person's memory is a source, so the conflict is flagged for the director with both years and a named place to settle it, instead of being resolved by whoever sounds surer. The claim that the colleague could not pin down stays marked as unverified instead of passing. The request counts never went to the colleague at all, because no one outside the records office can answer them. Unaided, Priya would have reread the note and called the dates fine.
