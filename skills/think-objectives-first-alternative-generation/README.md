---
title: "Objectives-First Alternative Generation - folder guide"
---

# think-objectives-first-alternative-generation

Produces an objectives-to-alternatives sheet. It challenges the decision maker's own list of objectives for completeness before any option exists, sorts means from fundamental objectives with one test each, then generates alternatives from each fundamental objective in turn. It never scores, chooses or combines the alternatives.

This folder is one method under [`skills/`](../) in the thinking-framework-skills plugin. It is loaded by its installable skill name, `think-objectives-first-alternative-generation`, which matches the folder name.

## Inventory

- `SKILL.md` - the skill definition agents load: frontmatter `name`/`description` (the trigger text), when to use and not use it, and the step-by-step instructions.
- `eval` - trigger and near-miss eval cases (`cases.md`). Trigger eval: `not-run`, output eval: `not-run` (skill.meta.yml `quality`).
- `evidence` - the evidence dossier (`dossier.md`), the single source of truth this skill's claims, evidence tier, and confidence derive from.
- `references` - the worked `EXAMPLE.md` (the quality bar a generated run should meet) and the fill-in `TEMPLATE.md` the skill's output follows.
- `skill.meta.yml` - the rich sidecar: classification (family, thinking modes, problem contexts), evidence tier, and provenance metadata, hand-summarized from `evidence/dossier.md`.
