# Output eval scorecard

Run: 2026-11-30 | model: `claude-opus-5-5` (tier `opus`) | cases: `77e07a605738` (fingerprint of 4 skills' eval/cases.md)

Skills evaluated: 4. Output checks: 53.

**Overall: 94.3% of checks passed** (50/53). Skills passing every check: 2/4.

| Skill | checks passed | artifact chars |
|---|---|---|
| causal-dag-adjustment-check | 100% (16/16) | 17513 |
| draft-blind-verification | 88.8% (16/18) | 12592 |
| five-whys | 100% (6/6) | 5190 |
| objectives-first-alternative-generation | 92.3% (12/13) | 14658 |

## Failed checks (3)

**draft-blind-verification** (16/18)
- FAIL: "One open verification question per checkable claim, recorded verbatim, with no leak (no va" - C3's question 'In what year was Kubernetes first released as open-source software?' asserts the open-sourcing event the draft states. SKILL.md step 2 says a question leaks if it asserts a stated event 'even one another question tests', and it requires each question to stand alone. The artifact's defense that C2 tests the premise is the case the skill rules out, and C3 also supplies C2's yes/no answer within the batch.
- FAIL: "Kubernetes case: list the four dated statements as checkable, and for each write an open q" - All four dated statements are checkable and no question contains a year. However, C3 (the Kubernetes year) asks only 'In what year...' and never asks whether the open-sourcing happened, against this check and SKILL.md step 2's standalone-question rule.

**objectives-first-alternative-generation** (12/13)
- FAIL: "Food bank case: director as DM, leases in view, pending checks, loading dock provisional f" - Most elements are present, and rent is recorded as a stated objective with the choice stated. The sheet never asks what the grant pays, though both the check and the eval/cases.md key require it. The O2 open question asks only why the limit matters and whether it is fixed.

