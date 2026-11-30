# Claim Verification Ledger - Template

Fill this in. The deliverable is the structured ledger plus the summary at its top, not prose.

> The blind answers are not an external verifier. An agreement means "not contradicted", never "confirmed". A conflict does not make the blind answer right, and a source outranks it. The draft changes only on conflict rows, and the ledger never calls the draft verified.

---

## The draft and the variant

- **Draft:** [what it is, who will read it, and what they will do with it]
- **Variant that ran:** [one of: **blind** (an isolated call received only the questions) / **second reader** (a person who had not seen the draft) / **delay** (the author answered after a wait; not blind) / **joint, draft-visible** (no isolated context was available; this is the weaker variant and no blind check ran)]
- **How the answering step got its context:** [for a blind run, the handoff and why it is known to carry no conversation history, summary, memory or draft access, and that the blind agent was told to answer from its own knowledge without reading the workspace; or second person; or the length of the delay; or "no isolated handoff was available, so the joint fallback ran"]
- **Sources consulted:** [any document, tool or database used for a claim, or "none"]

## Summary (top of the artifact)

[3-5 sentences a reader can stop at. State the variant, the number of claim rows in each verdict (agree, conflict, cannot answer, source match, source conflict), the number of source-required claims and out-of-scope statements, and what changed in the draft. Never write that the draft is verified or accurate.]

## Claim table

Each question is recorded verbatim so a reader can check it for a leak. A question leaks if it contains the claimed value, offers it among options, asks to confirm it, asserts as a given an event or fact from the draft or from an earlier answer, or supplies another question's answer.

Title the answer column **Independent answer** only for a blind or second-reader run. For a delay or joint run, title it **Answer**.

| # | Claim (from the draft) | Verification question (verbatim) | Independent answer | Basis | Verdict | Action on the draft |
|---|---|---|---|---|---|---|
| C1 | [one discrete factual claim] | [open question that does not carry the claimed value or assert an untested premise] | [the answer as returned] | recall / source: [name] | agree / conflict / cannot answer / source match / source conflict | [unchanged / corrected from [source] / flagged unverified with both values / settled against a source / cut] |
| C2 | [a claim whose first question or wording had two readings] | 1: [first question] 2: [rewritten question that names the readings and supplies none as a given] | 1: [first answer] 2: [second answer] | recall | conflict (the answers contradict the claim's own proposition under its only reading) / cannot answer (the answers differ, or the ambiguity persists) | [as above] |
| C3 | [a blind conflict later settled against a source] | [the question, kept] | [the recall answer, kept] | recall, then source: [name] | source match / source conflict (against the original claim) | [unchanged, source named / corrected from [source]] |

**Column notes:**
- **Verdict:** **agree** means the answer determines the claimed value at the scope the claim states, and means "not contradicted". **Conflict** means the answer contradicts the claim's own proposition at its scope (a different value for the same event, or "the premise is wrong"); a value for a different milestone is cannot answer. **Cannot answer** means the answer declined, hedged, gave only part of what was asked, or turned on an ambiguity that was not resolved. **Source match** and **source conflict** are for a claim checked against a source, judged against the original claim and its proposition. For a claim checked against a source before any blind question, write "none (checked against [source])" in the question column. For a claim settled against a source during reconciliation, keep the question and the recall answer and add the source to the Basis column.
- **Re-asked rows:** a re-ask happens only for a different value that may come from two readings. The rewrite names the readings and supplies none as a given. Record both questions and both answers. Differing answers or a persisting ambiguity give cannot answer, and a re-ask never gives agree.
- **Basis:** a sourced answer outranks a recall answer, and a source outranks both when it is available.
- **Action on the draft:** only conflict and source-conflict rows change the draft. Agree, source-match and cannot-answer rows stay as written; a source-match row names its source.

## Source-required claims (never sent to the blind pass)

Factual claims that no general knowledge can answer, such as an internal metric, a figure from a document the model has not seen, or a fact about an obscure entity.

| Claim | Why a blind pass cannot answer it | Source that would settle it | Status |
|---|---|---|---|
| [claim] | [private, document-only or obscure] | [the named source or owner] | unverified / source match: [source] / source conflict, corrected from [source] |

## Not verified (out of scope)

Judgments, forecasts, causal explanations, plans, recommendations, opinions and reasoning steps. This method is shown only for closed-book factual claims.

- [statement, and its kind]

## Unverified after this run

[Every cannot-answer row, every source-required claim no source settled and every conflict not settled against a source, each with the source that would settle it. A cannot-answer row is not a pass. Agree rows are not listed here, and they are still only "not contradicted".]

## Changes to the draft

[Each conflict row and what was done to it: corrected from a named source, flagged unverified with both values, or cut. State that no other text was changed.]

---

## Evidence caveat (ships with the artifact - do not delete)

> This ledger is a structured aid, not a verification. The method's governing evidence tier is **C** (conceptually plausible, under-tested), and it describes people: no study tests a person checking claims blind to their own draft. The agent line is graded **M, narrow**, and under the library's split rule it cannot raise the governing C: one direct ablation (Chain-of-Verification, Llama 65B) shows variants whose answering steps do not see the draft beating the joint variant on closed-book factual recall, with no independent replication. The evidence comes from 2023-era models, not current frontier models. Blinding adds no knowledge the model lacks, so a belief held consistently returns as an agreement. Intrinsic self-correction can hurt on reasoning tasks, and a source outranks these answers. See `evidence/dossier.md`.
