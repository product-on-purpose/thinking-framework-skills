# Claim Verification Ledger - Worked Example

A completed run of the `think-draft-blind-verification` skill on a real, consequential draft. This is the quality bar a generated ledger should meet.

> Uses the shared recurring scenario (Northwind, a B2B SaaS weighing a self-serve free-tier launch) so examples across skills read as one coherent product. Northwind's head of growth wrote a short background paragraph for the executive team's free-tier decision memo. Where `think-evidence-vs-inference-sort` would label each statement as evidence, inference or assumption, and `think-red-team-light` would attack the case for the free tier, this skill asks a different question: do the paragraph's checkable facts survive being asked again by a context that never saw the paragraph? Ledgerly is a fictional competitor.

> The independent answers below are those of a blind pass that knows these public facts. A real run records whatever comes back. No source or tool was available in this run, so no row is sourced.

---

## The draft and the variant

- **Draft:** The background paragraph of Northwind's free-tier decision memo, written by the head of growth. The executive team will read it before deciding whether to launch a free tier. The full text:

  > Free tiers are now the normal way into B2B software. Dropbox went public on Nasdaq in 2018 on a base built from a free plan. Slack opened to the public in 2014 and listed on the stock exchange in 2018. HubSpot released a free CRM in 2014. Ledgerly, our closest competitor, launched its own free plan in 2021. Our trial-to-paid conversion is 11 percent, so a free tier is worth its support cost. We expect 5,000 free signups a month by the third quarter.

- **Variant that ran:** **blind.**
- **How the blind step got its context:** a subagent received only the five questions in the table below, with each company named as neutral context. It never received the paragraph, the claims or this conversation, and it was told it could answer "cannot answer". This applies the library's fresh-context rule (`docs/internal/AUTHORING.md`, "Set-aside material").
- **Sources consulted:** none.

## Summary (top of the artifact)

The blind variant ran. Five factual claims were checked: three agree (not contradicted), one conflicts, and one cannot be answered. One claim, Northwind's own conversion figure, needs an internal source and was never sent to the blind pass. Four statements are judgments, a causal explanation or a forecast, so they were not verified. The draft changed in one place: the Slack listing year, where the independent answer differs from the paragraph. No source was consulted, so that claim is flagged unverified with both values and not settled. The three agreements do not confirm the paragraph, because a belief the model holds consistently would also come back unchanged.

## Claim table

| # | Claim (from the draft) | Verification question (verbatim) | Independent answer | Basis | Verdict | Action on the draft |
|---|---|---|---|---|---|---|
| C1 | Dropbox's shares first traded on Nasdaq in 2018. | "In what year did Dropbox's shares first trade on a public stock exchange, and on which exchange?" | "2018, on Nasdaq." | recall | agree | unchanged |
| C2 | Slack opened to the public in 2014. | "In what year did Slack become available to the general public?" | "2014." | recall | agree | unchanged |
| C3 | Slack's shares first traded on a public exchange in 2018. | "In what year did Slack's shares first trade on a public stock exchange?" | "2019." | recall | **conflict** | flagged unverified with both values |
| C4 | HubSpot released a free CRM in 2014. | "In what year did HubSpot first release its CRM as a free product?" | "2014." | recall | agree | unchanged |
| C5 | Ledgerly launched a free plan in 2021. | "In what year did Ledgerly, a business software company, launch a free plan?" | "Cannot answer. I have no knowledge of a company by that name." | recall | **cannot answer** | unchanged; listed as unverified |

None of the five questions contains the year or the exchange that the paragraph states, offers it among options, or asks for confirmation. Question 1 names the company and asks for the year and the exchange. A leaked version would read "Did Dropbox go public on Nasdaq in 2018?", which carries the paragraph's answer into the blind pass.

## Source-required claims (never sent to the blind pass)

| Claim | Why a blind pass cannot answer it | Source that would settle it | Status |
|---|---|---|---|
| "Our trial-to-paid conversion is 11 percent." | It is a Northwind internal metric that no general knowledge holds. | Northwind's billing and subscription analytics export, with its date range. | unverified |

## Not verified (out of scope)

This method is shown only for closed-book factual claims.

- "Free tiers are now the normal way into B2B software." (a judgment and a generalization, not a discrete fact)
- "... on a base built from a free plan." (a causal explanation; the Dropbox listing in C1 is the checkable part of that sentence)
- "... so a free tier is worth its support cost." (a judgment drawn from the conversion figure)
- "We expect 5,000 free signups a month by the third quarter." (a forecast)

## Unverified after this run

- **C5, Ledgerly's free-plan year.** The blind pass has no knowledge of the company. Blinding adds no knowledge the model lacks. Settle it against Ledgerly's pricing page or its changelog.
- **The 11 percent conversion figure.** Settle it against the billing and subscription analytics export.
- **C3, the Slack listing year.** The conflict is open until someone checks the exchange's listing record.

## Changes to the draft

Only C3 changed. The sentence now reads:

> Slack opened to the public in 2014 and listed on the stock exchange in 2018 [unverified: this paragraph says 2018, an independent check says 2019; check the exchange listing record].

No other text was changed. The agree rows C1, C2 and C4, the cannot-answer row C5, the source-required claim and the four out-of-scope statements all stand as the head of growth wrote them.

---

## Evidence caveat

> This ledger is a structured aid, not a verification. The method's governing evidence tier is **C** (conceptually plausible, under-tested), and it describes people: no study tests a person checking claims blind to their own draft. The agent line is graded **M, narrow**: one direct ablation (Chain-of-Verification, Llama 65B) shows variants whose answering steps do not see the draft beating the joint variant on closed-book factual recall, with no independent replication and no test on current frontier models. Blinding adds no knowledge the model lacks, so a belief held consistently returns as an agreement. Intrinsic self-correction can hurt on reasoning tasks, and a source outranks these answers. See `evidence/dossier.md`.

---

*Note: a plain prompt on this paragraph ("check the facts in this") would likely re-read it next to the claims and report that it looks accurate, which repeats the paragraph's own errors. This ledger does the part such an answer skips. It asks each question without the paragraph in view, it shows the Slack conflict, it sends the internal conversion figure to a named source and not to the blind pass, it leaves the judgments and the forecast unverified, and it reports the agreements as "not contradicted".*
