---
title: "think-interest-based-negotiation skill"
---

# skills/think-interest-based-negotiation

`think-interest-based-negotiation` (Interest-Based Negotiation) is one of the `think-*` skills in `skills/` (67 in this plugin). It separates both sides' positions from their underlying interests, anchors the accept-or-walk decision on a named best alternative inside the mapped zone of possible agreement, and invents options for mutual gain before dividing value against objective criteria, producing a **negotiation preparation map**.

## Inventory

- `SKILL.md` - the skill definition: frontmatter (`name`, `description`, `metadata`), when to use and not use it, and the step-by-step instructions an agent follows to produce the negotiation preparation map.
- `skill.meta.yml` - the rich sidecar summarizing `SKILL.md` and `evidence/dossier.md` for the catalog: classification, interface, relationships to other skills, evidence tier, and implementation paths.
- `eval/` - `cases.md`, the trigger/output eval cases for this skill (gate layer 2, `scripts/eval-cases.mjs`, checks that the file is well formed and names only real frameworks); trigger eval: `measured-2026-11-07`, output eval: `measured-2026-10-20` (skill.meta.yml `quality`).
- `evidence/` - `dossier.md`, the sourced evidence backing this skill's evidence tier and known failure modes.
- `references/` - the templates and worked example the skill's instructions point to when producing the negotiation preparation map.
