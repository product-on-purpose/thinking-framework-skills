# Claim Verification Ledger - Template

Fill this in. The deliverable is the structured ledger plus the summary at its top, not prose.

> The blind answers are not an external verifier. An agreement means "not contradicted", never "confirmed". A conflict does not make the independent answer right. The draft changes only on conflict rows, and the ledger never calls the draft verified.

---

## The draft and the variant

- **Draft:** [what it is, who will read it, and what they will do with it]
- **Variant that ran:** [one of: **blind** (a fresh context received only the questions) / **second reader** (a person who had not seen the draft) / **delay** (the author answered after a wait) / **joint, draft-visible** (no fresh context was available; this is the weaker variant and no blind check ran)]
- **How the blind step got its context:** [subagent, new conversation, separate pass, second person, or "none was available, so the joint fallback ran"]
- **Sources consulted:** [any document, tool or database used for a claim, or "none"]

## Summary (top of the artifact)

[3-5 sentences a reader can stop at. State the variant, the number of claim rows in each verdict (agree, conflict, cannot answer), the number of source-required claims and out-of-scope statements, and what changed in the draft. Never write that the draft is verified or accurate.]

## Claim table

Each question is recorded verbatim so a reader can check it for a leak. A question leaks if it contains the claimed value, offers it among options, or asks for confirmation.

| # | Claim (from the draft) | Verification question (verbatim) | Independent answer | Basis | Verdict | Action on the draft |
|---|---|---|---|---|---|---|
| C1 | [one discrete factual claim] | [open question that does not carry the claimed value] | [the answer as returned] | recall / source: [name] | agree / conflict / cannot answer | [unchanged / flagged unverified with both values / settled against a source / cut] |

**Column notes:**
- **Verdict:** **agree** means the answer matches the claim on the value asked and means "not contradicted". **Conflict** means a different value. **Cannot answer** means the answer declined or was too vague to compare.
- **Basis:** a sourced answer outranks a recall answer, and a source outranks both when it is available.
- **Action on the draft:** only conflict rows change the draft. Agree rows and cannot-answer rows stay as written.

## Source-required claims (never sent to the blind pass)

Factual claims that no general knowledge can answer, such as an internal metric or a figure from a document the model has not seen.

| Claim | Why a blind pass cannot answer it | Source that would settle it | Status |
|---|---|---|---|
| [claim] | [private or internal] | [the named source or owner] | unverified |

## Not verified (out of scope)

Judgments, forecasts, causal explanations, plans, recommendations, opinions and reasoning steps. This method is shown only for closed-book factual claims.

- [statement, and its kind]

## Unverified after this run

[Every cannot-answer row, every source-required claim and every conflict not settled against a source, each with the source that would settle it. A cannot-answer row is not a pass.]

## Changes to the draft

[Each conflict row and what was done to it: settled against a named source, flagged unverified with both values, or cut. State that no other text was changed.]

---

## Evidence caveat (ships with the artifact - do not delete)

> This ledger is a structured aid, not a verification. The method's governing evidence tier is **C** (conceptually plausible, under-tested), and it describes people: no study tests a person checking claims blind to their own draft. The agent line is graded **M, narrow**: one direct ablation (Chain-of-Verification, Llama 65B) shows variants whose answering steps do not see the draft beating the joint variant on closed-book factual recall, with no independent replication and no test on current frontier models. Blinding adds no knowledge the model lacks, so a belief held consistently returns as an agreement. Intrinsic self-correction can hurt on reasoning tasks, and a source outranks these answers. See `evidence/dossier.md`.
