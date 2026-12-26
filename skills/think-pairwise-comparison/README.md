---
title: "think-pairwise-comparison skill"
---

# skills/think-pairwise-comparison

`think-pairwise-comparison` (Pairwise Comparison) is one of the `think-*` skills in `skills/` (67 in this plugin). It judges every pair of options head to head, derives a ranking from the binary votes, and runs a consistency check, without any criteria axis or absolute scoring, producing a **pairwise comparison matrix**.

## Inventory

- `SKILL.md` - the skill definition: frontmatter (`name`, `description`, `metadata`), when to use and not use it, and the step-by-step instructions an agent follows to produce the pairwise comparison matrix.
- `skill.meta.yml` - the rich sidecar summarizing `SKILL.md` and `evidence/dossier.md` for the catalog: classification, interface, relationships to other skills, evidence tier, and implementation paths.
- `eval/` - `cases.md`, the trigger/output eval cases for this skill (gate layer 2, `scripts/eval-cases.mjs`, checks that the file is well formed and names only real frameworks); trigger eval: `measured-2026-11-07`, output eval: `measured-2026-10-20` (skill.meta.yml `quality`).
- `evidence/` - `dossier.md`, the sourced evidence backing this skill's evidence tier and known failure modes.
- `references/` - the templates and worked example the skill's instructions point to when producing the pairwise comparison matrix.
