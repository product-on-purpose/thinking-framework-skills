---
title: "Objectives-First Alternative Generation - quick sample"
description: Objectives-First Alternative Generation on a founder's first key hire, run in one turn, so the sheet and all its alternatives are provisional and the completeness checks wait on her reply.
sidebar:
  label: objectives-first-alternative-generation
---

> A compact worked example of [Objectives-First Alternative Generation](../../frameworks/think-objectives-first-alternative-generation/) on a realistic situation. For full end-to-end narratives see the [Showcase](../../showcase/); for the evidence behind the method see its [framework page](../../frameworks/think-objectives-first-alternative-generation/).

## Situation

Mira runs an 8-person company that ships a scheduling tool. She can afford exactly one real hire, it has to happen this month, and the choice has narrowed to a head of sales or a second senior engineer. Both feel like the least-bad option, and every conversation with her advisor has been about which of the two to pick. She runs the skill in a single turn, so she cannot answer the warning or the sort questions until the sheet comes back.

## Prompt

```text
/think-objectives-first-alternative-generation
first real hire this month and we can afford exactly one: head of sales or a 2nd senior engineer, both feel least-bad. I want someone who can close the next 10 customers so I'm not on every call, I can't blow the runway, and I want my own time back for the product - what am I missing before I pick?
```

## The artifact

## The decision

- **Decision:** Which first key hire to make this month, or whether to meet the need another way.
- **Decision maker:** Mira, the founder.
- **Scope:** One hire's worth of budget at an 8-person seed-stage company.
- **Hard constraints:** The step is taken this month ("first real hire this month"). Spending is capped at one hire's cost ("we can afford exactly one").
- **Options in view (set aside):** (1) hire a head of sales; (2) hire a second senior engineer.
- **Scope check:** The options are not fixed, the task is not a comparison, and the question is not about altitude or framing. The tool applies.
- **Set-aside method:** No fresh subagent was used. This context saw the options in view. It drafted no candidates, because the recognition check waits on Mira's answer to the warning.
- **Exchange:** one turn, no reply. This sheet is provisional, and so is every alternative on it.

## Summary

The sheet is provisional, because Mira has not yet replied, and so is every alternative on it. It holds 3 objectives, all of which Mira stated. Her own words give a reason for two of them: M1 reads as a means for M3, a link she has not confirmed, and M3's reason ("for the product") names an end that is not on the list, so M3 is deferred. M2 has no reason yet and is provisional fundamental. The warning was given, and the recognition check waits on her reply, so no candidate of the agent's own is shown. Six alternatives were generated from M2 and M3, one more was dropped for breaking the this-month constraint, and nothing was scored, ranked or chosen.

## The decision maker's unaided objectives

| # | Objective | Source |
|---|---|---|
| M1 | Close the next 10 customers without Mira on every call | stated - "someone who can close the next 10 customers so I'm not on every call" |
| M2 | Do not blow the runway | stated - "I can't blow the runway" |
| M3 | Get her own time back for the product | stated - "I want my own time back for the product" |

## Completeness log

| # | Objective or candidate | How it arose | Provenance | Outcome |
|---|---|---|---|---|
| C1 | Progress on the product | sort answer to M3 ("for the product") | unconfirmed (sort answer) | offered as a recognition question, no reply yet |

- **Warning:** "This list is probably incomplete. In the studies behind this method, people left out nearly half of the objectives they later recognized as relevant. What else do you want from this hire?" Pending: Mira has not replied.
- **Recognition check:** pending until Mira answers the warning. No candidate was drafted or shown. When it runs, it will use category names (money, time, the people on the team, risk and reversibility, reputation, learning), because no master list for hiring decisions was supplied, and none will be invented. The two studies that tested these prompts point different ways, and one of them only implies its result, so no claim is made about either.
- **Strip pass:** not run yet, because no candidate was drafted.

## Means-ends sort

| # | Objective | Answer to the single test | Whose answer | Class | Serves |
|---|---|---|---|---|---|
| M1 | Close the next 10 customers without Mira on every call | "so I'm not on every call" | decision maker (own words in the request) | means | M3, provisional: the link is a reading of her words |
| M2 | Do not blow the runway | none yet | none yet | provisional fundamental | - (no link to a listed objective is visible) |
| M3 | Get her own time back for the product | "for the product" | decision maker (own words in the request) | deferred | progress on the product, which is not on the list (C1) |

No reason was invented. M1's reason and M3's reason are Mira's own words, quoted, and neither answer was questioned again. If Mira says progress on the product is hers, it joins the list, gets its own single test, and M3 becomes a means linked to it.

## Fundamental objective set

On this provisional sheet, the generators are the provisional fundamental and deferred objectives. Their alternatives are flagged.

| # | Objective that generates | Provenance | Means objectives that seed it |
|---|---|---|---|
| M2 | Do not blow the runway (provisional fundamental) | stated | none |
| M3 | Get her own time back for the product (deferred) | stated | M1 (provisional link) |

## Alternatives, by objective

For each objective in turn, the question was: "what alternative would serve this objective best, if it were the only one?" The other objectives and the options in view were set aside.

| # | Alternative | Source objective | Seed | Flag |
|---|---|---|---|---|
| A1 | A hire paid partly in equity, with a lower cash salary, so the monthly burn rises less | M2 | - | provisional |
| A2 | A three-month contract-to-hire, so the cost can stop if the role does not pay off | M2 | - | provisional |
| A3 | A commission-only sales contractor, paid only on closed deals | M3 | M1 | provisional |
| A4 | Record two of Mira's demos as a playbook, have a trained teammate run first calls, and keep Mira for the closing call only | M3 | M1 | provisional |
| A5 | An operations hire who takes over scheduling, admin and recruiting coordination | M3 | - | provisional |
| A6 | An executive assistant for ten hours a week to take the inbox and calendar | M3 | - | provisional |

- **Dropped for a hard constraint:** one alternative from M2, "hold the hire for one quarter and keep the money as runway", was dropped because it breaks the this-month constraint.
- **Repeats skipped:** none.
- **Duplicates merged:** none.
- **Original options (arrived with, not generated):** Orig1, hire a head of sales. Orig2, hire a second senior engineer. Both are unscored.
- **Agent-suggested options (from the strip pass, not generated):** none, because the strip pass has not run.

Count check: A1 and A2 (M2), and A3 to A6 (M3) make 6 generated alternatives.

## Hand-off

- **Proposed criteria for `think-decision-option-review`:** M2 and M3, both provisional. M1 is not a criterion if Mira confirms that it is a means for M3. If she accepts C1, C1 takes M3's place among the criteria once its test classes it fundamental.
- **Wish to combine alternatives:** none stated. Combining alternatives into packages would be `think-morphological-analysis`, and nothing was combined here.
- **Not done here:** nothing was scored, ranked, recommended or chosen.

## Open questions

- **Pending checks:** the warning, "What else do you want from this hire?" The recognition check runs after Mira answers it.
- **Unconfirmed candidates and links:** C1, "is progress on the product something you want from this hire in its own right?" The M1 link, "does closing the next 10 customers matter mainly because it gets you off sales calls and gives you time back for the product (M3)? If not, why does it matter?"
- **Provisional and deferred objectives:** M2, "why does not blowing the runway matter?" No link to another listed objective is visible. Is it a hard number? If so, say how much, and it becomes a hard constraint that limits the alternatives. M3 is deferred until Mira answers the C1 question.
- **Next generation run:** each objective that Mira adds after the warning, or accepts in the recognition check or at C1, gets its single test first, and generates only once it is classed fundamental.

*Note: this sheet is a structured aid, not a decision. Its evidence tier is P, with the honest read split by step: objective completeness is moderate, objective-cued generation is moderate at most and leans lower, the means-ends sort is conceptual, and no study shows better final decisions. In four of five studies by the method's own authors, objectives raised the number and quality of the alternatives people created, but the abstract does not say who rated quality. The evidence is transferred from human studies, mostly of personal decisions, and is not agent-validated. The sheet scores and chooses nothing. See the [framework page](../../frameworks/think-objectives-first-alternative-generation/) for the evidence and caveats.*

## Why this framework fits

Mira's two options came from the roles she happened to be thinking about, and her prompt already holds three things she wants, including her own time. Run in one turn, the skill does not pretend to know what she wants beyond what she said. It reads the reasons she gave, without inventing any, so her customer goal becomes a seed for her time goal rather than a second generator. It holds its own suggestions until she answers the warning, and it marks the sheet and every alternative on it as provisional. Unaided, the usual answer would be a pros-and-cons list for the two roles, with criteria picked afterwards. This sheet gives Mira six options that start from what she said, including ways to meet the need without either hire, and a short list of questions that would firm it up.
