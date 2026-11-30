# Objectives-to-Alternatives Sheet - Worked Example

A completed run of the `think-objectives-first-alternative-generation` skill on a real, consequential decision. This is the quality bar a generated sheet should meet.

> Uses the shared recurring scenario (Northwind, a B2B SaaS weighing a self-serve free-tier launch) so examples across skills read as one coherent product. Where `think-decision-option-review` would compare "launch a free tier" with "stay sales-led" on criteria, this skill asks the earlier question: what does Northwind want from the decision, and what other options would serve each of those wants? The run has two turns. The growth lead (the decision maker) wrote the unaided list, then replied to the warning, the recognition questions and the sort questions. Replies are quoted or marked as paraphrased. This is one worked example, not evidence that the method works.

> Every objective below is the growth lead's, and none was written for them. The sheet never scores, ranks, recommends or chooses.

---

## The decision

- **Decision:** How Northwind opens a self-serve entry route for small teams over the next two quarters.
- **Decision maker:** The growth lead, whose objectives these are.
- **Scope:** Teams of up to 10 seats. Enterprise accounts and the enterprise sales motion are out of scope.
- **Hard constraints:** Enterprise contract terms stay unchanged. Engineering cannot start before next quarter.
- **Options in view (set aside):** (1) launch a permanent free tier open to every visitor; (2) stay sales-led only.
- **Scope check:** The options are not fixed (the growth lead is open to others), the task is not a comparison, and the question is not about altitude or framing. The tool applies.
- **Set-aside method:** No fresh subagent was used. This context saw the options in view and also drafted the candidates in the recognition check, so the strip pass ran in the same context, and the result should be read with that in mind.

## Summary

The sheet holds 8 objectives. The growth lead stated 5 unaided, 1 came back after the warning, 1 was accepted from a category prompt, and 1 was added at the sort. Three are fundamental: grow paid revenue from small teams (O1), keep the launch reversible (O7) and keep service dependable for paying customers (O8). The other five are means that link to them. Only O1 was on the unaided list, so two of the three fundamental objectives were absent until the challenge and the sort. Eleven alternatives were generated, one more was dropped for breaking a hard constraint, and the two original options were returned to the pool. Nothing was scored, ranked or chosen, and nothing is provisional or unconfirmed.

## The decision maker's unaided objectives

| # | Objective | Source |
|---|---|---|
| O1 | Grow paid revenue from small teams | stated - "what I want is more paid revenue from small teams" |
| O2 | More small-team signups | stated - "a lot more small teams signing up" |
| O3 | Do not cannibalise current paid plans | stated - "I don't want to train paying customers to drop to free" |
| O4 | Keep support load flat | stated - "support can't get buried by free users" |
| O5 | Get there before the competitor's self-serve launch | stated - "we need to be there before they launch" |

## Completeness log

| # | Objective or candidate | How it arose | Provenance | Outcome |
|---|---|---|---|---|
| O6 | Find out what small teams actually need before building the whole thing | warning pass | recovered (warning) | added. "Oh, one more: I want to learn what they need before we build all of it." |
| C1 | Increase brand awareness among small teams | category: customers | agent-suggested | removed by the strip pass: means for O2 (matters because it brings signups) |
| C2 | Offer a 14-day trial | category: customers | agent-suggested | removed by the strip pass: means for O2 (matters because it brings signups) |
| C3 | Get more small-team signups | category: customers | agent-suggested | removed by the strip pass: duplicate of O2 |
| O7 (candidate C4) | Be able to withdraw the entry route without harming existing customers | category: risk and reversibility | recovered (category) | offered and accepted. "Yes, that's a real one. I want out cheaply if it doesn't work." |
| C5 | Keep the sales team motivated about the new funnel | category: people | agent-suggested | offered and rejected by the growth lead: "not a goal of mine on this decision" |
| O8 | Keep service dependable for paying customers | the sort, from the test on O4 | recovered (sort) | added. The growth lead holds it. |

- **Warning given:** "This list is probably incomplete. In the studies behind this method, people left out nearly half of the objectives they later recognized as relevant. What else do you want from this decision?"
- **Prompts used:** category names (customers, money, time, the people on the team, risk and reversibility, reputation, learning). No master list for this kind of decision was supplied, and none was invented. The studies disagree on which prompt helps more, so no claim is made about either.
- **Strip pass:** five candidates were tested, three were removed (C1 and C2 as means for O2, C3 as a duplicate of O2), and two were offered. The removed means are kept as seeds for O1. The two offered candidates passed because neither matters only as a way of serving a listed objective, and the growth lead, not the strip pass, decided whether each was theirs.

## Means-ends sort

| # | Objective | Answer to the single test | Whose answer | Class | Serves |
|---|---|---|---|---|---|
| O1 | Grow paid revenue from small teams | "That is what this segment is for. I am not weighing it for another reason." | decision maker | fundamental | - |
| O2 | More small-team signups | "Because paying accounts come out of signups." | decision maker | means | O1 |
| O3 | Do not cannibalise current paid plans | "Because it cuts paid revenue." | decision maker | means | O1 |
| O4 | Keep support load flat | "Because a swamped support team gives slower, worse answers to paying customers." This names an objective that was not on the list. The growth lead holds it, so it was added as O8. | decision maker | means | O8 |
| O5 | Get there before the competitor's self-serve launch | "Because the first product a small team signs up with tends to keep them." | decision maker | means | O2 |
| O6 | Find out what small teams need | "Because what we learn decides what small teams will pay for." | decision maker | means | O1 |
| O7 | Be able to withdraw the entry route without harming existing customers | "I want out cheaply if it doesn't work, whatever the revenue." | decision maker | fundamental | - |
| O8 | Keep service dependable for paying customers | "It is our promise to paying customers. Nothing else on this list sits above it." | decision maker | fundamental | - |

Each objective got one test, and no answer was questioned again. The links join objectives already on the list: O5 links to O2, and O2 links to O1, so O5 reaches O1 only through O2. No rung was added.

## Fundamental objective set

| # | Fundamental objective | Provenance | Means objectives that seed it |
|---|---|---|---|
| O1 | Grow paid revenue from small teams | stated | O2, O3, O5 (through O2), O6; removed candidates C1 and C2 (through O2) |
| O7 | Be able to withdraw the entry route without harming existing customers | recovered (category) | none |
| O8 | Keep service dependable for paying customers | recovered (sort) | O4 |

## Alternatives, by objective

For each objective in turn, the question was: "what alternative would serve this objective best, if it were the only one?" The other objectives and the options in view were set aside.

| # | Alternative | Source objective | Seed | Flag |
|---|---|---|---|---|
| A1 | A free tier capped at 3 seats and 2 projects, so teams that grow must pay | O1 | O3 | - |
| A2 | A 14-day full-feature trial with no card and no permanent free plan | O1 | C2 (through O2) | - |
| A3 | A low-priced self-serve plan for up to 5 seats, with no free plan | O1 | O2 | - |
| A4 | A priced pilot with 20 small teams that sales selects, run before any self-serve build | O1 | O6 | - |
| A5 | A minimal self-serve checkout for one plan, shipped first, with features added later | O1 | O5 (through O2) | - |
| A6 | A 12-month pilot of the free tier with a published end date, after which accounts convert or export their data | O7 | - | - |
| A7 | Launch the entry route in one region first | O7 | - | - |
| A8 | Sell the entry route as a separate plan line whose terms carry a sunset clause | O7 | - | - |
| A9 | A free tier with community-only support, labelled best-effort | O8 | O4 | - |
| A10 | A waitlist that admits free accounts in monthly cohorts sized to what support can serve | O8 | O4 | - |
| A11 | Free accounts get a help centre only, and paying accounts keep a priority support queue | O8 | O4 | - |

- **Dropped for a hard constraint:** one alternative from O1, "fold the self-serve plans into the enterprise renewal terms", was dropped because it changes enterprise contract terms.
- **Duplicates merged:** "launch to one region first so the support load can be measured" came up under O8 and repeats A7. It is kept once as A7, under O7, and the second source (O8) is noted here.
- **Original options (arrived with, not generated):** Orig1, a permanent free tier open to every visitor. Orig2, stay sales-led only. Both are unscored.

Count check: A1 to A5 (5), A6 to A8 (3) and A9 to A11 (3) make 11 generated alternatives.

## Hand-off

- **Proposed criteria for `think-decision-option-review`:** the three fundamental objectives, O1, O7 and O8. The means objectives (O2 to O6) are not criteria, because carrying them would count paid revenue and service quality twice.
- **Wish to combine alternatives:** the growth lead said A3 and A10 "might work together". That is a configuration question for `think-morphological-analysis`. Nothing was combined here.
- **Not done here:** nothing was scored, ranked, recommended or chosen.

## Open questions

- **Unconfirmed candidates:** none. Every candidate was either removed by the strip pass or answered by the growth lead.
- **Provisional objectives and unconfirmed links:** none provisional. The O5 to O2 link rests on the growth lead's belief that the first product a team adopts tends to stay, which is not backed by a source.
- **For the comparison step:** whether "paid revenue from small teams" is measured gross or net of any cannibalised revenue. That is a criteria question for step 2 of `think-decision-option-review`.

---

## Evidence caveat

> This sheet is a structured aid, not a decision. The method's governing evidence tier is **P (practitioner)**, with the honest read split by step: objective completeness is moderate, objective-cued generation is moderate at most and leans lower, the means-ends sort is conceptual, and better final decisions are not shown by any study. The evidence is **transferred from human studies, mostly of personal decisions, and is not agent-validated**. People left out nearly half of the objectives they later recognized as relevant, and objectives raised the number and quality of the alternatives people created, but one independent study found fewer ideas. Model-generated objective sets include means objectives even when told not to, so the decision maker's own list comes first and a separate pass strips the means. The sheet scores and chooses nothing. See `evidence/dossier.md`.

---

*Note: a plain prompt on this decision would likely return a pros-and-cons list for the free tier, or a few more options invented from general knowledge, with the criteria chosen afterwards. This sheet does the part such an answer skips. It asks the growth lead what they want before any option is weighed, challenges that list as probably incomplete, shows that the five stated objectives were mostly means for objectives that appeared only at the challenge and the sort, and gives each fundamental objective its own set of alternatives, each tagged with its source.*
