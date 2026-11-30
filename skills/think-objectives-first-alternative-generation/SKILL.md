---
name: think-objectives-first-alternative-generation
description: Produces an objectives-to-alternatives sheet - challenges the decision maker's own list of objectives for completeness before any option exists, sorts means from fundamental objectives with one test each, then generates alternatives from each fundamental objective in turn. Use when a consequential choice has only the options already on the table, feels like the least bad of two, or when criteria are about to be picked for options nobody questioned. Never scores, chooses or combines alternatives. Not for climbing a ladder of purposes, comparing existing options, or building configurations.
license: Apache-2.0
metadata:
  id: thinking-framework-skills.objectives-first-alternative-generation
  family: decision-and-option-evaluation
  evidence-tier: "P"
  version: 0.1.0
  standard: "0.8"
---
<!-- thinking-framework-skills | https://github.com/product-on-purpose/thinking-framework-skills | Apache-2.0 -->
# Objectives-First Alternative Generation (objectives-to-alternatives sheet)

Most decisions start from the options that happen to be on the table, and the criteria are chosen afterwards to compare them. This skill reverses the order, in two halves. **First, challenge the decision maker's list of objectives for completeness before any option exists**: warn them that people usually leave out objectives they hold, then run a recognition check against category names or a master list. **Second, use each fundamental objective, alone, as a generator of alternatives.** A fundamental objective is one valued for its own sake in this decision. A means objective matters only because it serves another objective on the list, and it becomes a seed for alternatives, not a generator. The decision maker's own list comes before any suggestion from a model, and a separate pass strips means objectives from the model's suggestions, because model-generated objective sets include them even when told not to. The skill never scores or chooses between the alternatives, and it never combines them into packages. The output is an **objectives-to-alternatives sheet**, a structured artifact, not prose. The method is Ralph Keeney's, documented here under a descriptive name.

## When to Use

- A consequential decision has only the options that were already at hand, and the choice feels like "the least bad of two".
- Someone is about to pick criteria to compare options that nobody questioned, and the real question is what the decision maker wants from the decision.
- A decision opportunity is on the table, not a problem, and no one has yet said what a good result would be.
- Several people must state what they want from a decision before planning starts, and each could name objectives that the others would not.

## When NOT to Use

- **The options are genuinely fixed.** A ratification vote or a forced binary choice leaves no room to create alternatives. Comparing the options is `think-decision-option-review`, and setting how deeply to deliberate over a binary choice is `think-one-way-vs-two-way-door`.
- **The task is to score, rank or choose.** This skill never weighs, scores or picks. Comparison is `think-decision-option-review`, which runs afterwards and can take the fundamental objectives as its criteria.
- **The real question is the problem's altitude or framing.** Climbing or descending a ladder of purposes to choose a working level is `think-abstraction-laddering`, and generating rival framings of the problem is `think-problem-restatement`. This skill takes the decision as framed and asks what the decision maker wants from it. Its means-ends sort is one test per listed objective and never becomes a ladder.
- **The solution is a configuration.** Choosing one value on each of several semi-independent dimensions, and pruning the combinations that cannot coexist, is `think-morphological-analysis`. This skill hands its alternatives to that skill and does not combine them.
- **The decision is trivial or cheaply reversible.** The ceremony costs more than a missed objective.
- **The real issue is a conflict of values between parties.** Separating positions from interests in a negotiation is `think-interest-based-negotiation`, and weighing duties to several affected parties is `think-ethical-matrix`.
- **The goal is a large pool of ideas with no objectives behind them.** Provoking ideas freely is an ideation skill such as `think-brainwriting`.
- **An agent would supply the objectives in place of the decision maker.** A model's objective set is a prompt for the decision maker's recognition, never a substitute. If no one will say what they want, there is nothing to generate from. Say so and stop.
- **The claim is better decisions, or more ideas.** No study shows that the move improves final decisions, and one independent study found fewer ideas under the objective-first condition. The skill claims a more complete objective set and a wider option set, nothing more.

## Instructions

When asked to generate alternatives from objectives, follow these steps:

1. **Name the decision and set the options aside.** Write the decision in one sentence, who is deciding (the decision maker, whose objectives these are), the scope, and any hard constraint, meaning a limit that cannot be traded away. A hard constraint limits the alternatives later and generates nothing. List the options already in view in a separate set-aside box. If the options are genuinely fixed, the task is a comparison, or the question is about altitude or framing, stop and route per When NOT to Use. This applies the library's set-aside rule: the options must not shape the objective list, since the one independent study that compared the two found that starting from alternatives gave a less inclusive objective list (León 1999, seen only through a secondary summary). Where the host allows a fresh subagent, hand steps 2 to 5 to one that receives the decision statement, the scope, the constraints and the decision maker's own statements of what they want, and never the options in view. Without one, do these steps here, do not consult the box, and say that this context saw the options. The fresh pass has not been shown better for this task.
2. **Take the decision maker's unaided list.** The list is the objectives the decision maker states in their own words, whether as a list or scattered through the request. Quote each one, or mark it as paraphrased, and tag it **stated**. Add none of your own at this step. If the decision maker has stated no objective, ask for a list and stop. Do not draft one for them.
3. **Warn, then ask again.** Tell the decision maker that the list is probably incomplete, because people usually leave out objectives they hold: in the human studies, nearly half of the objectives people later recognized as relevant were missing from their first list (Bond, Carlson and Keeney 2008). Ask them to add what comes to mind. Tag each addition **recovered (warning)**.
4. **Run the recognition check, with a separate strip pass.** Draft candidate objectives against category names suited to this kind of decision (for example money, time, the people affected, risk, reversibility, reputation, learning, fairness) and against a master list for this decision type when a real one exists. Never invent a master list. The two studies that tested these prompts disagree on whether category names help, so offer both and claim neither is stronger. Then run the strip pass: a separate pass, in a fresh subagent where the host allows it, that sees the decision statement, the decision maker's list and the drafted candidates but not the reasoning that produced them. It applies the step 5 test to every candidate and removes any candidate that is a means for a listed objective, and any candidate that duplicates a listed one. Record each removed candidate with its reason and the objective it serves, since a removed means is still a seed for step 6. Without a fresh subagent, write the test result for each candidate before offering any, and say that this context also drafted them. Offer the remaining candidates to the decision maker as recognition questions ("is this something you want from this decision?"), never as examples to copy. A candidate the decision maker accepts is **recovered (category)** or **recovered (master list)**, a rejected one is recorded as rejected, and a candidate with no reply is **agent-suggested, unconfirmed**. An unconfirmed candidate stays on the sheet as a question and is never used in step 6.
5. **Sort means from ends, one test per objective.** Ask each objective on the list one question, once: "why does this matter?" Classify by the answer.
   - The answer is another objective already on the list: this one is a **means objective**. Record a link to that objective, and nothing more.
   - The answer names an objective that is not on the list, and the decision maker holds it: add it, tag it **recovered (sort)**, record the objective you were testing as a means linked to it, and test the added objective once in the same way (if that answer also names an unlisted objective, record it under open questions and mark the added objective **provisional fundamental**). If the decision maker does not hold it, or has not answered, record it under open questions, add nothing, and mark the objective you were testing **provisional fundamental**.
   - The answer is that it matters for its own sake in this decision: this one is a **fundamental objective**.
   - No answer is available yet, as in a single turn with no reply: mark the objective **provisional fundamental** and flag every alternative that comes from it.

   Never ask "why" of an answer. A link joins two objectives that are already on the list, so a means can link to a means that links to a fundamental objective, and no rung is ever added. A wish to climb further or to choose a working altitude is `think-abstraction-laddering`.
6. **Generate from each fundamental objective, alone.** Use only objectives the decision maker owns: tagged stated, or recovered and confirmed. Take them one at a time, with the other objectives set aside, and ask: "what alternative would serve this objective best, if it were the only one?" Use the means objectives linked to that objective, including the removed candidates from step 4, as seeds, and record which seed produced which alternative. Stop for that objective when the next alternative would restate one already listed under it. Tag every alternative with exactly one source objective. Do not drop an alternative because it serves the other objectives badly, because weighing that is the next skill's job. Do drop one that breaks a hard constraint, and list it under dropped for constraint. This applies the set-aside rule again: where the host allows, give each fundamental objective to its own fresh subagent, which receives the decision statement, the constraints, that objective and its seeds. Without that, write the alternatives for one objective before reading the next. The fresh pass has not been shown better for this task.
7. **Hand off, and emit the sheet.** Return the options the decision maker arrived with to the pool, tagged **original**, without generating or scoring them. Remove duplicates: where two objectives produced the same alternative, keep it once under the first and note the second source. Do not merge different alternatives and do not form packages. If the decision maker wants to combine alternatives into configurations, name that as a handoff to `think-morphological-analysis`. Give the fundamental objectives as the proposed criteria for `think-decision-option-review`. The means objectives are not criteria, because carrying them would double count. List the open questions: unconfirmed candidates, provisional objectives, and any link the decision maker has not confirmed. State what the sheet does not do: it has not scored, ranked or chosen anything. If the decision maker cannot reply in this turn, the sheet is provisional. Issue it with the unconfirmed items as questions, and generate later from any objective the decision maker confirms, using step 6 for that objective alone. Emit the sheet per `references/TEMPLATE.md`, with the evidence caveat.

## Output Format

Use the template in `references/TEMPLATE.md`. The deliverable is the filled objectives-to-alternatives sheet: the decision and its set-aside options, the decision maker's unaided objectives, the completeness log with provenance, the means-ends sort, the fundamental objective set, the alternatives each with one source objective, the hand-off, and the open questions. It is not a prose essay, and it contains no score, no ranking, no recommendation and no package.

## Quality Checklist

Before finalizing, verify:

- [ ] The decision maker's unaided list came first, quoted or marked as paraphrased, and no objective on it was written by you.
- [ ] Every objective carries a provenance tag: stated, recovered (warning, category, master list or sort), or agent-suggested unconfirmed. No unconfirmed candidate generated an alternative.
- [ ] The warning was given before the recognition check, and the candidates were offered as recognition questions, never as examples. No master list was invented, and neither prompt type is called the stronger.
- [ ] A separate strip pass tested every agent-drafted candidate and removed the means objectives and duplicates, with each removal recorded and its reason given. The same-context fallback is named if no fresh subagent was used.
- [ ] Every objective got exactly one test, and no answer was questioned again. No rung beyond the objectives already on the list was added, so there is no ladder.
- [ ] Each fundamental objective generated its own alternatives, with the others set aside, and each alternative names exactly one source objective and any seed. No alternative was dropped for serving another objective badly.
- [ ] Hard constraints were applied to alternatives and generated nothing. Any alternative dropped for a constraint is listed.
- [ ] The options the decision maker arrived with are in the pool, tagged original, unscored.
- [ ] Nothing was scored, ranked, recommended or chosen, and no alternatives were merged into a package.
- [ ] The means objectives are kept out of the proposed criteria.
- [ ] The sheet's counts match its tables, and every provisional item is flagged.
- [ ] The output is the sheet, not prose, and the evidence caveat is carried through.
- [ ] No overclaiming: no claim of better decisions, no claim that the fresh pass is better for this task, and no figure that the dossier does not hold.

## Evidence

Tier **P** (practitioner), narrow. The honest read is split by step. Objective completeness is M and independently replicated: people omitted nearly half of the objectives they later recognized as relevant, a warning plus category names helped, and a master list helped in a public-planning field study. Objective-cued generation is M at most and leans lower: objectives raised the number and quality of the alternatives people created in five studies by the method's own authors, a creativity study found the same direction, and a third found fewer ideas under the objective-first condition. The abstract of the main study does not say who rated quality, so the grade stays at P until that is read. The means-ends sort is C, because no study isolates it, and better final decisions are not shown. The evidence is transferred from human studies, mostly of personal decisions. For agents, one study found that model objective sets are individually viable but flawed as sets and include means objectives even when told not to, which is why the strip pass and the owned list exist. Full grading, sources and caveats: `evidence/dossier.md`.

## Examples

See `references/EXAMPLE.md` for a completed objectives-to-alternatives sheet.
