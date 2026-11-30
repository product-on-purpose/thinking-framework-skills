---
title: "Causal DAG Adjustment Check - folder guide"
---

# think-causal-dag-adjustment-check

Audits an observational causal claim by drawing the user's stated causal graph as an edge list, giving each variable a role (confounder, mediator, collider), and deriving both what the comparison must adjust for and what it must not, including a sample filtered on a collider. It stops at the adjustment set and the assumptions it rests on, and it never certifies the claim or computes an effect.

This folder is one method under [`skills/`](../) in the thinking-framework-skills plugin. It is loaded by its installable skill name, `think-causal-dag-adjustment-check`, which matches the folder name.

## Inventory

- `SKILL.md` - the skill definition agents load: frontmatter `name`/`description` (the trigger text), when to use and not use it, and the step-by-step instructions.
- `eval` - trigger and near-miss eval cases (`cases.md`). Trigger eval: `not-run`, output eval: `not-run` (skill.meta.yml `quality`).
- `evidence` - the evidence dossier (`dossier.md`), the single source of truth this skill's claims, evidence tier, and confidence derive from.
- `references` - the worked `EXAMPLE.md` (the quality bar a generated run should meet) and the fill-in `TEMPLATE.md` the skill's output follows.
- `skill.meta.yml` - the rich sidecar: classification (family, thinking modes, problem contexts), evidence tier, and provenance metadata, hand-summarized from `evidence/dossier.md`.
