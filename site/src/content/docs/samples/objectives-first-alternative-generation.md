---
title: "Objectives-First Alternative Generation - quick sample"
description: Objectives-First Alternative Generation on a founder's first key hire, run in one turn, so the sheet is provisional, generates only two alternatives, and is mostly the questions that would firm it up.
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

- **Decision:** Which first key hire to make this month.
- **Decision maker:** Mira, the founder.
- **Scope:** One hire's worth of budget at an 8-person seed-stage company.
- **Hard constraints:** A real hire is made this month ("first real hire this month"). Spending is capped at one hire's cost ("we can afford exactly one").
- **Options in view (set aside):** (1) hire a head of sales; (2) hire a second senior engineer.
- **Scope check:** The options are not fixed, the task is not a comparison, and the question is not about altitude or framing. The tool applies.
- **Set-aside method:** No fresh subagent was used. This context saw the options in view. It drafted no candidates, because the recognition check waits on Mira's answer to the warning.
- **Exchange:** one turn, no reply. This sheet is provisional, and so is every alternative on it.

## Summary

The sheet is provisional, because Mira has not yet replied, and so is every alternative on it. It holds 3 objectives, all of which Mira stated. Her own words give a reason for two of them: M1 reads as a means for M3, a link she has not confirmed, and M3's reason ("for the product") names an end that is not on the list, so M3 is deferred. M2 has no reason yet and is provisional fundamental. The warning was given, and the recognition check waits on her reply, so no candidate of the agent's own is shown. Only M2 can generate on this sheet, because M3 is deferred and M1's link is a reading Mira has not confirmed. Two alternatives were generated, one more was dropped for breaking the hire-this-month constraint, and no criteria are proposed yet. That is a thin sheet, and it is the honest output of one turn. Nothing was scored, ranked or chosen.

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

No objective is classed fundamental yet. On this provisional sheet, the provisional fundamental objective generates, and its alternatives are flagged. M3 is deferred, so it generates nothing, and M1's provisional link seeds nothing until Mira confirms it.

| # | Objective that generates | Provenance | Means objectives that seed it |
|---|---|---|---|
| M2 | Do not blow the runway (provisional fundamental) | stated | none |

## Alternatives, by objective

For each objective in turn, the question was: "what alternative would serve this objective best, if it were the only one?" The other objectives and the options in view were set aside.

| # | Alternative | Source objective | Seed | Flag |
|---|---|---|---|---|
| A1 | A hire paid partly in equity, with a lower cash salary, so the monthly burn rises less | M2 | - | provisional |
| A2 | A hire whose salary steps up only when revenue reaches a set level, so cost follows income | M2 | - | provisional |

- **Dropped for a hard constraint:** one alternative from M2, "hold the hire for one quarter and keep the money as runway", was dropped because it makes no hire this month.
- **Repeats skipped:** none.
- **Duplicates merged:** none.
- **Original options (arrived with, not generated):** Orig1, hire a head of sales. Orig2, hire a second senior engineer. Both are unscored.
- **Agent-suggested options (from the strip pass, not generated):** none, because the strip pass has not run.

Count check: A1 and A2 (M2) make 2 generated alternatives. M3 and M1 will generate or seed only once Mira resolves them.

## Hand-off

- **Proposed criteria for `think-decision-option-review`:** none yet. M2 is provisional fundamental and M3 is deferred, so both are withheld until they are classed fundamental. M1 is not a criterion if Mira confirms that it is a means.
- **Wish to combine alternatives:** none stated. Combining alternatives into packages would be `think-morphological-analysis`, and nothing was combined here.
- **Not done here:** nothing was scored, ranked, recommended or chosen.

## Open questions

- **Pending checks:** the warning, "What else do you want from this hire?" The recognition check runs after Mira answers it.
- **Unconfirmed candidates and links:** C1, "is progress on the product something you want from this hire in its own right?" The M1 link: "your reason was 'so I'm not on every call'. We read that as a way of getting your time back for the product (M3). Is that right? If not, which objective does it serve, or does being off every call matter to you for its own sake?"
- **Provisional and deferred objectives:** M2, "why does not blowing the runway matter?" No link to another listed objective is visible. Is it a hard number? If so, say how much, and it becomes a hard constraint that limits the alternatives. M3 is deferred until Mira answers the C1 question.
- **Next generation run:** on Mira's reply, the warning and the recognition check run, M2 gets its single test, M3 and the M1 link are resolved, and each new objective gets its test. The alternatives and criteria are then rebuilt from the updated classes.

*Note: this sheet is a structured aid, not a decision. Its evidence tier is P, with the honest read split by step: objective completeness is moderate, objective-cued generation is moderate at most and leans lower, the means-ends sort is conceptual, and no study shows better final decisions. In four of five studies by the method's own authors, objectives raised the number and quality of the alternatives people created, but the abstract does not say who rated quality. The evidence is transferred from human studies, mostly of personal decisions, and is not agent-validated. The sheet scores and chooses nothing. See the [framework page](../../frameworks/think-objectives-first-alternative-generation/) for the evidence and caveats.*

## Why this framework fits

Mira's two options came from the roles she happened to be thinking about, and her prompt already holds three things she wants, including her own time. Run in one turn, the skill does not pretend to know what she wants beyond what she said. It reads the reasons she gave, without inventing any, and it does not generate from a goal whose reason points past it. It holds its own suggestions until she answers the warning, and it says plainly that one turn yields a thin, provisional sheet. Unaided, the usual answer would be a pros-and-cons list for the two roles, with criteria picked afterwards. This sheet gives Mira two hire shapes that start from her runway goal and a short list of questions. Her answers decide which goals generate the rest.
