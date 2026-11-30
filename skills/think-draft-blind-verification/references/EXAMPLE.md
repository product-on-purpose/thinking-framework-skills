# Claim Verification Ledger - Worked Example

A simulated, completed run of the `think-draft-blind-verification` skill on a realistic, consequential draft. The scenario and every answer are illustrative, not the record of a real run. This is the quality bar a generated ledger should meet.

> Uses the shared recurring scenario (Northwind, a B2B SaaS weighing a self-serve free-tier launch) so examples across skills read as one coherent product. Northwind's head of growth wrote a short background paragraph for the executive team's free-tier decision memo. Where `think-evidence-vs-inference-sort` would label each statement as evidence, inference or assumption, and `think-red-team-light` would attack the case for the free tier, this skill asks a different question: do the paragraph's checkable facts survive being asked again by a context that never saw the paragraph? Ledgerly is a fictional competitor.

> The answers below are illustrative: they are what a blind pass that knows these public facts would plausibly return. A real run records whatever comes back. No source or tool was available in this simulated run, so no row is sourced. For the reader of this example only: the paragraph's Slack listing year (2018) is a deliberate error, because Slack's shares first traded in June 2019. The paragraph's "opened to the public" also has two real readings, because Slack's public preview began in August 2013 and its general launch was on 12 February 2014, by Slack's own account. The ledger itself cannot say which value is right, because it consulted no source.

---

## The draft and the variant

- **Draft:** The background paragraph of Northwind's free-tier decision memo, written by the head of growth. The executive team will read it before deciding whether to launch a free tier. The full text:

  > Free tiers are now the normal way into B2B software. Dropbox went public on Nasdaq in 2018 on a base built from a free plan, and Zoom went public in 2019. Slack opened to the public in 2014 and listed on the stock exchange in 2018. Ledgerly, our closest competitor, launched its own free plan in 2021. Our trial-to-paid conversion is 11 percent, so a free tier is worth its support cost. We expect 5,000 free signups a month by the third quarter.

- **Variant that ran:** **blind.**
- **How the answering step got its context:** a subagent that starts with no conversation history, no memory and no summary received only the five questions in the table below, with each company named as neutral context. It never received the paragraph, the claims or this conversation. It was told to answer from its own knowledge, not to read files or search the workspace, and that "cannot answer" and "the premise is wrong" were both allowed answers. The rewritten C3 question went to a second subagent started the same way. This applies the library's fresh-context rule (`docs/internal/AUTHORING.md`, "Set-aside material").
- **Sources consulted:** none.

## Summary (top of the artifact)

The blind variant ran. Five factual claims were checked: three agree (not contradicted), one conflicts, and one cannot be answered after a re-ask. Two claims, Ledgerly's free-plan year and Northwind's own conversion figure, need a source and were never sent to the blind pass. Four statements are judgments, a causal explanation or a forecast, so they were not verified. The draft changed in one place: the Slack listing year, where the independent answer contradicts the paragraph on the same event, the first trading of Slack's shares. No source was consulted, so that claim is flagged unverified with both values and not settled. The three agreements do not confirm the paragraph, because a belief the model holds consistently would also come back unchanged.

## Claim table

| # | Claim (from the draft) | Verification question (verbatim) | Independent answer | Basis | Verdict | Action on the draft |
|---|---|---|---|---|---|---|
| C1 | Dropbox's shares first traded on a public exchange in 2018. | "Have Dropbox's shares traded on a public stock exchange? If so, in what year did they first trade?" | "Yes. They first traded in March 2018." | recall | agree | unchanged |
| C2 | Dropbox's shares first traded on Nasdaq. | "If Dropbox's shares have traded on a public stock exchange, on which exchange did they first trade?" | "Nasdaq." | recall | agree | unchanged |
| C3 | Slack opened to the public in 2014. | 1: "Did Slack, the workplace messaging app, become available to the general public? If so, in what year?" 2 (rewritten): "Did Slack, the workplace messaging app, have a public preview, a general launch, or both? If so, in what year did each happen?" | 1: "Yes. A public preview opened in August 2013." 2: "Both. The public preview opened in 2013 and the general launch was in 2014." | recall | **cannot answer** (the claim's wording fits both milestones) | unchanged; listed as unverified |
| C4 | Slack's shares first traded on a public exchange in 2018. | "Have the shares of Slack Technologies, the company behind the Slack app, traded on a public stock exchange? If so, in what year did they first trade?" | "Yes, in 2019, through a direct listing on the New York Stock Exchange." | recall | **conflict** | flagged unverified with both values |
| C5 | Zoom went public in 2019. | "Have the shares of Zoom, the video-meeting company, traded on a public stock exchange? If so, in what year did they first trade?" | "Yes, in April 2019, on Nasdaq." | recall | agree | unchanged |

None of the five first-pass questions contains a year or an exchange that the paragraph states, offers one among options, or asks for confirmation. Each asks whether the event happened before asking when, so none asserts the paragraph's premise that the company went public or opened to the public. A leaked version of C1 would read "In what year did Dropbox go public on Nasdaq?", which asserts the listing and hands over the exchange that C2 asks for. Screened as a batch, no question names another's answer: C2's question does not give the year, and C1's does not give the exchange.

**The C3 re-ask.** The first answer, a public preview in August 2013, gives a different year from the paragraph's 2014, but it describes a preview, and the paragraph's "opened to the public" could mean the preview or the general launch. A preview date does not contradict a general-launch claim, so it is not yet a conflict. The rewrite was written here, by a context that had seen the paragraph's 2014 and the first answer, so it was tested for leaks again. It contains no year, and it names both readings as things to ask about without supplying either as a given. The second answer gives a year for each milestone. Under one reading the paragraph is contradicted and under the other it is not, and the paragraph supports both, so the ambiguity persists and the verdict is cannot answer. A re-ask can never turn a possible conflict into an agreement.

## Source-required claims (never sent to the blind pass)

| Claim | Why a blind pass cannot answer it | Source that would settle it | Status |
|---|---|---|---|
| "Ledgerly, our closest competitor, launched its own free plan in 2021." | Ledgerly is a small private company, too obscure for general knowledge. | Ledgerly's pricing page history or its public changelog. | unverified |
| "Our trial-to-paid conversion is 11 percent." | It is a Northwind internal metric that no general knowledge holds. | Northwind's billing and subscription analytics export, with its date range. | unverified |

## Not verified (out of scope)

This method is shown only for closed-book factual claims.

- "Free tiers are now the normal way into B2B software." (a judgment and a generalization, not a discrete fact)
- "... on a base built from a free plan." (a causal explanation; the Dropbox listing in C1 and C2 is the checkable part of that sentence)
- "... so a free tier is worth its support cost." (a judgment drawn from the conversion figure)
- "We expect 5,000 free signups a month by the third quarter." (a forecast)

## Unverified after this run

- **C3, the year Slack opened to the public.** The blind answers give a year for each of the claim's two readings, and the paragraph does not say which it means. Settle it against Slack's own launch announcement, and reword the paragraph to say which event it means.
- **C4, the Slack listing year.** The conflict is open until someone checks the exchange's listing record.
- **Ledgerly's free-plan year.** Settle it against Ledgerly's pricing page history or its changelog.
- **The 11 percent conversion figure.** Settle it against the billing and subscription analytics export.

## Changes to the draft

Only C4 changed. The sentence now reads:

> Slack opened to the public in 2014 and listed on the stock exchange in 2018 [unverified: this paragraph says 2018, an independent check says 2019; check the exchange listing record].

No other text was changed. The agree rows C1, C2 and C5, the cannot-answer row C3, the two source-required claims and the four out-of-scope statements all stand as the head of growth wrote them.

---

## Evidence caveat

> This ledger is a structured aid, not a verification. The method's governing evidence tier is **C** (conceptually plausible, under-tested), and it describes people: no study tests a person checking claims blind to their own draft. The agent line is graded **M, narrow**, and under the library's split rule it cannot raise the governing C: one direct ablation (Chain-of-Verification, Llama 65B) shows variants whose answering steps do not see the draft beating the joint variant on closed-book factual recall, with no independent replication. The evidence comes from 2023-era models, not current frontier models. Blinding adds no knowledge the model lacks, so a belief held consistently returns as an agreement. Intrinsic self-correction can hurt on reasoning tasks, and a source outranks these answers. See `evidence/dossier.md`.

---

*Note: a plain prompt on this paragraph ("check the facts in this") would likely re-read it next to the claims and report that it looks accurate, which repeats the paragraph's own errors. This ledger does the part such an answer skips. It asks each question without the paragraph in view, it shows the Slack listing conflict, it refuses to let a re-ask turn the ambiguous Slack launch claim into a pass, it sends Ledgerly and the internal conversion figure to named sources and not to the blind pass, it leaves the judgments and the forecast unverified, and it reports the agreements as "not contradicted".*
