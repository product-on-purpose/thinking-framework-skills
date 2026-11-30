---
title: "Draft-Blind Verification - folder guide"
---

# think-draft-blind-verification

Checks a draft's factual claims by listing them, writing an open verification question for each, answering those questions in a fresh context that never sees the draft, and revising only where the answers conflict. It produces a claim verification ledger, reports an agreement as "not contradicted" and never as "confirmed", and defers to a source whenever one exists.

This folder is one method under [`skills/`](../) in the thinking-framework-skills plugin. It is loaded by its installable skill name, `think-draft-blind-verification`, which matches the folder name.

## Inventory

- `SKILL.md` - the skill definition agents load: frontmatter `name`/`description` (the trigger text), when to use and not use it, and the step-by-step instructions.
- `eval` - trigger and near-miss eval cases (`cases.md`). Trigger eval: `not-run`, output eval: `not-run` (skill.meta.yml `quality`).
- `evidence` - the evidence dossier (`dossier.md`), the single source of truth this skill's claims, evidence tier, and confidence derive from.
- `references` - the worked `EXAMPLE.md` (the quality bar a generated run should meet) and the fill-in `TEMPLATE.md` the skill's output follows.
- `skill.meta.yml` - the rich sidecar: classification (family, thinking modes, problem contexts), evidence tier, and provenance metadata, hand-summarized from `evidence/dossier.md`.
