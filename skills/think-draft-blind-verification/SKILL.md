---
name: think-draft-blind-verification
description: Checks a draft's factual claims by listing them, writing an open verification question for each, answering those questions in a fresh context that never sees the draft, and revising only where the answers conflict, giving a claim verification ledger. Use when an agent or person is about to hand over a factual summary, briefing or research note (names, dates, counts, attributions, published figures) and no source is to hand. Not for attacking a thesis, labelling claim types, or reasoning and numeric estimates; a source outranks it when one exists.
license: Apache-2.0
metadata:
  id: thinking-framework-skills.draft-blind-verification
  family: assumption-and-belief-challenge
  evidence-tier: "C"
  version: 0.1.0
  standard: "0.8"
---
<!-- thinking-framework-skills | https://github.com/product-on-purpose/thinking-framework-skills | Apache-2.0 -->
# Draft-Blind Verification (claim verification ledger)

A draft that states many facts can be wrong in places its author cannot see, and re-reading it tends to repeat its errors. This skill performs one distinct move: **list the draft's checkable factual claims, write an open verification question for each, answer those questions in a context that never saw the draft, then compare the answers with the draft and revise only where they conflict.** Two parts do the work. A short, targeted question is often answered more accurately than the same fact buried in long-form text, and that part helps even when the checker can see the draft. The second part is blindness: an answering pass that never saw the draft cannot copy the draft's errors. The blind answer is the point of the method. A check that reads the draft alongside the claims is a different and weaker thing, and the output must say which one ran. The output is a **claim verification ledger**, a structured artifact, not prose.

The blind answers are not an external verifier. They come from the same kind of knowledge that wrote the draft, so an agreement means "not contradicted", never "confirmed". Where a source or tool exists, it outranks the blind answers.

## When to Use

- An agent or a person is about to hand a factual summary, briefing, research note or report to someone who will act on it, and the text states many discrete, checkable facts: names, dates, counts, attributions, list members, widely published figures.
- The same agent that wrote the draft is also the one asked to check it, and no source, tool or second person is to hand.
- A draft was written fast from memory and the reader will treat its facts as settled.

## When NOT to Use

- **Blinding adds no knowledge the model lacks.** A belief the model holds consistently comes back the same way in the blind pass, so the ledger shows an agreement that is really a shared error. The move catches inconsistent errors, not confident ones. A claim about something newer than the model's training, or about a private or obscure fact, comes back as cannot answer or as a false conflict. Do not read agreement as truth, and do not call the draft verified.
- **The claims are not factual recall.** The move is shown only for closed-book factual claims. It is not shown for arithmetic, logic, planning, forecasts or opinion, and intrinsic self-correction can hurt (Huang et al. 2024). Self-critique lowered GPT-4's performance on some planning tasks while a sound external verifier raised it (Stechly, Valmeekam and Kambhampati 2025), and prompted self-correction is shown only on tasks suited to it (Kamoi et al. 2024). Do not offer this as a general accuracy check, and leave judgments, forecasts and reasoning steps in the out-of-scope list.
- **No fresh context is available.** If the questions are answered in the draft's own context, the move degrades to the joint, draft-visible variant. The evidence shows that variant is weaker, and it loses what makes this method distinct. Label the output as the joint variant and never present it as a blind result. The blind pass uses a subagent, a new conversation or a separate pass where the host allows it, and Instructions step 3 says what to do when none exists.
- **A source or tool is available.** Check the claim against the source. The blind answers are a fallback for claims no source covers, and they are never an external verifier.
- **A person is running it alone.** An instruction to disregard what you have seen does not remove its influence (Steblay et al. 2006), and no study tests a person who checks claims blind to their own draft. A person needs a second reader who has not seen the draft, or a delay. Without either, a solo check is a re-read, which this method is not.
- **The draft is short or the stakes are low.** A ledger for a three-sentence answer costs more than the check is worth.
- **The task is attacking a thesis.** Building the strongest objections against a position, with the draft in view, is `think-red-team-light`. That skill writes no verification questions and answers nothing independently.
- **The task is labelling the claims.** Sorting statements into evidence, inference and assumption is `think-evidence-vs-inference-sort`, which does not say whether a claim is true. Run it first when the draft mixes facts with conclusions, and take its Evidence rows as this skill's candidate claims instead of typing the claims again.
- **The task is sharpening one number.** A hard one-off numeric estimate, where the second answer is built from the first and the two are averaged, is `think-dialectical-bootstrapping`.

## Instructions

When asked to verify a draft's factual claims, follow these steps:

1. **Scope the draft and sort its statements.** Name the draft, who will read it and what they will do with it. If a `think-evidence-vs-inference-sort` ledger of the draft exists, take its Evidence rows as the candidate claims and do not re-type them, and sort those rows into the first two lists below, because an Evidence row can still be a private figure. Put its Inference and Assumption rows in the third list. Otherwise split the draft into three lists. **Checkable claims** are discrete factual statements a person could answer from general knowledge with no access to the draft: a name, a date, a count, an attribution, a list member, a widely published figure. Split a sentence that holds two facts into two claims, one per fact. **Source-required claims** are factual but private to the draft's owner (an internal metric, a customer count, a figure from a document the model has not seen). They are never sent to the blind pass, because nothing in general knowledge can answer them. **Out of scope** are judgments, forecasts, causal explanations, plans, recommendations, opinions and reasoning steps. Record each out-of-scope statement and do not verify it.
2. **Write one open question per checkable claim.** The question asks for the value and does not carry it. A question **leaks** if it contains the claimed value, offers the claimed value among options, or is a yes or no question that asks for confirmation. Write "In what year did the company file for bankruptcy?", never "Did it file in 2009?". Add only the neutral identifying context the question needs, such as the name of the entity, and nothing from the draft's wording of the claim. Make each question stand alone, so that it makes sense with no draft in view. Test each one by asking whether the claimed value could be read off the question. Record every question verbatim in the ledger so a reader can check for a leak.
3. **Choose the variant, and look for a source.** First, for any claim that an available external source or tool can settle (a document, a database, a search tool, the owner's own records), check that claim against the source directly and record the source. A sourced answer outranks recall. Use the blind pass for the claims no source covers. Then pick the variant for the blind pass:
   - **Blind (the intended variant).** Hand only the question list, and the neutral context, to a fresh context: a subagent, a new conversation or a separate pass, where the host allows it. It must never receive the draft, the claims, the ledger or this conversation. Ask it to answer each question from its own knowledge, and allow it to answer "cannot answer". This applies the library's fresh-context rule (`docs/internal/AUTHORING.md`, "Set-aside material: hand it to a fresh context"), which is not restated here.
   - **Second reader or delay (a person).** A person who has not seen the draft answers the questions, or the author waits before answering them. Never use an instruction to disregard the draft. No study tests either route for self-checking, and no source gives a length for a useful delay, so say that the human form is untested.
   - **Joint, draft-visible (the fallback).** If neither a fresh context nor a second person exists, answer the questions in this context, and label the output **joint (draft-visible)**. This is the weaker variant. Report that no blind check ran and do not describe the result as blind.
4. **Collect the answers verbatim.** Record each independent answer as it came back, and note whether it rested on recall or on a named source.
5. **Compare each answer with its claim, in the context that holds the draft.** This is the only step that sees both. Give each row one verdict. **Agree** means the answer matches the claim on the value asked (a more precise answer that includes the claimed value still agrees), and it means "not contradicted", not "confirmed". **Conflict** means the answer gives a different value. **Cannot answer** means the answer declined, or was too vague to compare. If a difference may come from a question that had two readings, rewrite the question and ask it once more in a fresh pass, instead of counting it as a conflict.
6. **Reconcile, and change only the conflict rows.** A conflict does not make the blind answer right. If a source is available, settle the claim against it and put the sourced value in the draft with the source named. If none is available, mark the claim in the draft as unverified and show both values, or cut it, and do not swap in the blind answer silently. Leave every agree row and every cannot-answer row unchanged in the draft. List each cannot-answer row, each source-required claim and each conflict not settled against a source as unverified in the ledger, with the source that would settle it. Edit nothing else in the draft.
7. **Emit the claim verification ledger.** Follow `references/TEMPLATE.md`. State the variant, the table of claims with every question, answer, verdict and action, the source-required list, the out-of-scope list, the draft's changes, and the evidence caveat. Summarize with the number of rows in each verdict. Do not call the draft verified or accurate.

## Output Format

Use the template in `references/TEMPLATE.md`. The deliverable is the filled claim verification ledger: the variant that ran, the claim table (claim, verbatim question, independent answer, verdict, action), the source-required list, the out-of-scope list, the changes made to the draft, and the evidence caveat. It is not a prose essay, and it never reports a draft as verified.

## Quality Checklist

Before finalizing, verify:

- [ ] The variant is stated (blind, second reader, delay or joint), and a joint run is not described as blind. Where no fresh context existed, the output says so.
- [ ] Every verification question is open and is recorded verbatim, and none contains the claimed value, offers it among options, or asks for confirmation.
- [ ] The blind pass received only the questions and neutral context, never the draft, the claims or the ledger.
- [ ] Every claim is a discrete factual claim. Judgments, forecasts, causal explanations, plans and reasoning steps are in the out-of-scope list and were not verified.
- [ ] Private or internal figures are in the source-required list with a named source, and were never sent to the blind pass.
- [ ] Each answer is marked recall or sourced, and a sourced answer outranks a blind one.
- [ ] "Agree" is reported as "not contradicted", never "confirmed", and the draft is not called verified or accurate.
- [ ] A conflict was settled against a source or marked unverified with both values, and the blind answer was not swapped in silently.
- [ ] The draft changed only on conflict rows. Agree rows, cannot-answer rows and everything else are untouched.
- [ ] The move was not used on arithmetic, logic, planning, forecasts or opinion, and the blind answers were not presented as an external verifier.
- [ ] For a person, a second reader or a delay was named, never an instruction to disregard, and the output says the human form is untested.
- [ ] No overclaiming: the evidence is C, and the agent line is narrow (see `evidence/dossier.md`). The evidence caveat is carried through.

## Evidence

Tier **C** (governing; conceptually plausible, under-tested). The grade describes people: no study tests a person who checks claims blind to their own draft, and an instruction to disregard does not remove influence (Steblay et al. 2006). The agent line is stronger but narrow, graded M, and under the library's split rule it cannot raise the governing grade. It rests on one direct ablation. In Chain-of-Verification on Llama 65B, Wikidata list precision was 0.17 for the baseline, 0.29 for the joint variant whose verifier sees the draft, 0.32 for the factored variant and 0.36 for the two-step variant, whose answering steps do not (Dhuliawala et al. 2024). The same paper's biography scores were 55.9, 60.8, 63.7 and, with factor-and-revise, 71.4. No independent replication was found, none of it tests current frontier models, and it is closed-book factual recall only. Two transferred results, on input context rather than on a draft, show that a separate pass beats an in-context instruction (80.3% against 71.7% for an instruction to ignore a distraction, and 81.0 against 58.75 for a single combined prompt). Three bounds apply: intrinsic self-correction can hurt, self-critique hurt on some planning tasks while a sound external verifier helped, and prompted self-correction is shown only on suited tasks. Almost all of the evidence is agent-native and narrow. Full grading, sources, and caveats: `evidence/dossier.md`.

## Examples

See `references/EXAMPLE.md` for a completed claim verification ledger on a real decision.
