---
title: "Objectives-First Alternative Generation - quick sample"
description: Objectives-First Alternative Generation on a founder's first key hire, run in one turn, so the sheet is provisional and the unconfirmed candidates stay questions.
sidebar:
  label: objectives-first-alternative-generation
---

> A compact worked example of [Objectives-First Alternative Generation](../../frameworks/think-objectives-first-alternative-generation/) on a realistic situation. For full end-to-end narratives see the [Showcase](../../showcase/); for the evidence behind the method see its [framework page](../../frameworks/think-objectives-first-alternative-generation/).

## Situation

Mira runs an 8-person company that ships a scheduling tool. She has money for exactly one real hire this month, and the choice has narrowed to a head of sales or a second senior engineer. Both feel like the least-bad option, and every conversation with her advisor has been about which of the two to pick. She has a nagging sense that she has not said what she actually wants from the hire. She runs the skill in a single turn, so she cannot answer the recognition questions until the sheet comes back.

## Prompt

```text
/think-objectives-first-alternative-generation
we're 8 people, seed stage, and I have to make our first real hire this month. it's either a head of sales or a 2nd senior engineer and honestly both feel like the least-bad option. what I want: someone who can close the next 10 customers so I'm not on every call, and I can't blow the runway. also I want my own time back for the product. I keep thinking I'm missing something. can we figure out what I actually want before I pick?
```

## The artifact

## The decision

- **Decision:** Which first key hire to make this month, or whether to meet the need another way.
- **Decision maker:** Mira, the founder.
- **Scope:** One hire's worth of budget at an 8-person seed-stage company.
- **Hard constraints:** None stated. Whether the runway limit is a hard number is a question below.
- **Options in view (set aside):** (1) hire a head of sales; (2) hire a second senior engineer.
- **Scope check:** The options are not fixed, the task is not a comparison, and the question is not about altitude or framing. The tool applies.
- **Set-aside method:** No fresh subagent was used. This context saw the options in view and also drafted the candidates, so the strip pass ran in the same context.

## Summary

The sheet is provisional, because Mira has not yet replied. It holds 3 objectives, all of which Mira stated, and none is confirmed as fundamental yet: the prompt gives no reason for any of them, so all three are marked provisional fundamental. Five candidates were drafted from category prompts, the strip pass removed three, and the two that remain (the risk of a bad hire, and the team's culture) are questions for Mira, not objectives. Six alternatives were generated from Mira's three stated objectives, and every one is flagged provisional. Nothing was scored, ranked or chosen.

## The decision maker's unaided objectives

| # | Objective | Source |
|---|---|---|
| M1 | Close the next 10 customers without Mira on every call | stated - "someone who can close the next 10 customers so I'm not on every call" |
| M2 | Do not blow the runway | stated - "I can't blow the runway" |
| M3 | Get her own time back for the product | stated - "I want my own time back for the product" |

## Completeness log

| # | Objective or candidate | How it arose | Provenance | Outcome |
|---|---|---|---|---|
| C1 | Limit the damage if the hire does not work out | category: risk and reversibility | agent-suggested, unconfirmed | offered as a question, no reply yet |
| C2 | Keep the team's way of working intact | category: the people on the team | agent-suggested, unconfirmed | offered as a question, no reply yet |
| C3 | Learn what a good sales process looks like before paying for one | category: learning | agent-suggested | removed by the strip pass: means for M1 (matters because it gets customers closed) |
| C4 | Fill the role quickly | category: time | agent-suggested | removed by the strip pass: means for M3 (matters because it frees Mira's time) |
| C5 | Close more customers | category: customers | agent-suggested | removed by the strip pass: duplicate of M1 |

- **Warning given:** "This list is probably incomplete. In the studies behind this method, people left out nearly half of the objectives they later recognized as relevant. What else do you want from this hire?" Mira has not replied, so no objective was recovered by the warning.
- **Prompts used:** category names (customers, money, time, the people on the team, risk and reversibility, reputation, learning). No master list for hiring decisions was supplied, and none was invented. The studies disagree on which prompt helps more, so no claim is made about either.
- **Strip pass:** five candidates were tested, three were removed, and two were offered. The removed means are recorded as seeds: C3 for M1 and C4 for M3.

## Means-ends sort

| # | Objective | Answer to the single test | Whose answer | Class | Serves |
|---|---|---|---|---|---|
| M1 | Close the next 10 customers without Mira on every call | none in the prompt | - | provisional fundamental | - |
| M2 | Do not blow the runway | none in the prompt | - | provisional fundamental | - |
| M3 | Get her own time back for the product | none in the prompt | - | provisional fundamental | - |

No reason was given for any of the three, so none was invented. The test for Mira is below. If she says M1 matters because it gives her time back, M1 becomes a means that links to M3 and stops generating on its own, and its alternatives stay as seeds for M3.

## Fundamental objective set

| # | Fundamental objective | Provenance | Means objectives that seed it |
|---|---|---|---|
| M1 | Close the next 10 customers without Mira on every call | stated, provisional | removed candidate C3 |
| M2 | Do not blow the runway | stated, provisional | none |
| M3 | Get her own time back for the product | stated, provisional | removed candidate C4 |

## Alternatives, by objective

For each objective in turn, the question was: "what alternative would serve this objective best, if it were the only one?" The other objectives and the options in view were set aside.

| # | Alternative | Source objective | Seed | Flag |
|---|---|---|---|---|
| A1 | A commission-only sales contractor, paid only on closed deals | M1 | - | provisional |
| A2 | Record two of Mira's demos as a playbook, have a trained teammate run first calls, and keep Mira for the closing call only | M1 | C3 | provisional |
| A3 | Hold the hire for one quarter and put the money into runway | M2 | - | provisional |
| A4 | A part-time senior engineer on contract for six months instead of a second full-time engineer | M2 | - | provisional |
| A5 | An operations hire who takes over scheduling, admin and recruiting coordination | M3 | - | provisional |
| A6 | An executive assistant for ten hours a week to take the inbox and calendar | M3 | - | provisional |

- **Dropped for a hard constraint:** none, because no hard constraint was stated.
- **Duplicates merged:** none.
- **Original options (arrived with, not generated):** Orig1, hire a head of sales. Orig2, hire a second senior engineer. Both are unscored.

Count check: A1 and A2 (M1), A3 and A4 (M2), A5 and A6 (M3) make 6 generated alternatives.

## Hand-off

- **Proposed criteria for `think-decision-option-review`:** M1, M2 and M3, all provisional until Mira answers the questions below. The removed means (C3 and C4) are not criteria.
- **Wish to combine alternatives:** none stated. Combining alternatives into packages would be `think-morphological-analysis`, and nothing was combined here.
- **Not done here:** nothing was scored, ranked, recommended or chosen.

## Open questions

- **Unconfirmed candidates:** C1, "is limiting the damage if the hire does not work out something you want from this decision?" C2, "is keeping the team's way of working intact something you want?" Neither generated anything.
- **Provisional objectives and unconfirmed links:** for each of M1, M2 and M3, "why does this matter?" Is M2 a hard number? If so, say how much, and it becomes a hard constraint that limits the alternatives. If you confirm C1 or C2, or add anything the warning brings to mind, run the generation step again for that objective alone.
- **Next generation run:** C1 and C2 would each generate once confirmed.

*Note: this sheet is a structured aid, not a decision. Its evidence tier is P, with the honest read split by step: objective completeness is moderate, objective-cued generation is moderate at most and leans lower, the means-ends sort is conceptual, and no study shows better final decisions. The evidence is transferred from human studies, mostly of personal decisions, and is not agent-validated. The sheet scores and chooses nothing. See the [framework page](../../frameworks/think-objectives-first-alternative-generation/) for the evidence and caveats.*

## Why this framework fits

Mira's two options came from the roles she happened to be thinking about, and the prompt itself holds three things she wants that neither role obviously serves, including her own time. Run in one turn, the skill does not pretend to know what she wants beyond what she said. It generates only from her three stated objectives, keeps the two objectives it could only suggest as questions, and says which parts are provisional. Unaided, the usual answer would be a pros-and-cons list for the two roles, with criteria picked afterwards. This sheet gives Mira six options that start from what she said, including ways to meet the need without either hire, and a short list of questions that would firm it up.
