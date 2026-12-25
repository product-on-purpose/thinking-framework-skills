---
title: "Docs folder"
description: "Maps what lives in the repo-facing docs folder, for a contributor browsing or extending the source"
audience: engineer
level: intermediate
---

# docs/

This folder is for people working **with the repo**: anyone browsing the source and anyone contributing to it. It covers install, architecture, contributing, the core concepts, and the per-file sidecars that sit next to code and config.

It is not the learning experience. The rendered guide for end users (quick-facts cards, worked examples, evidence dossiers) lives on the **[live site](https://thinking-framework-skills.productonpurpose.com/)**, and the frameworks themselves are the skills in [`../skills/`](../skills/). The site is a generated view of those skills; it is the source of truth for using the library. This folder deliberately does **not** duplicate the site. It holds the material that has no other home.

## Map

- [getting-started.md](./getting-started.md) - install the plugin, run your first framework, and the cross-agent / clone paths.
- [architecture.md](./architecture.md) - how a skill is laid out, how `library.json` and the `_workflows` recipes feed `scripts/gen-site.mjs`, and why the skills (not the site) are canonical.
- [contributing.md](./contributing.md) - how to propose or change a skill, plus the evals and checks a change has to pass.
- [concepts.md](./concepts.md) - the vocabulary: cognitive-operation families, recipes, IDs (`thinking-framework-skills.<method>`), the evidence tiers (S/M/P/V/A/C/X) including compound grades, plus the tool/meta-skill and contested-lens definitions.
- [conformance.md](./conformance.md) - what `agent-skills-toolkit` checks here, which house rules this plugin keeps and how it meets each, and the fifteen layers of the gate.
- [troubleshooting.md](./troubleshooting.md) - what to do when a skill does not fire, the output is prose instead of an artifact, or a gate layer fails. Keyed to the actual error text so you can search for what you saw.
- [reference/authoring-contract.md](./reference/authoring-contract.md) - for each thing you author, where its contract lives and which gate layer enforces it. An index that links to the sources rather than copying them.
- [tutorials/](./tutorials/) - hands-on walkthroughs, learning by doing one concrete run start to finish (currently: running a recipe end to end).
- [how-to/](./how-to/) - goal-oriented recipes for a contributor who already knows the basics (currently: running the conformance gate locally).
- [explanation/](./explanation/) - understanding-oriented pages, including [architecture-internals.md](./explanation/architecture-internals.md), the detailed companion to [architecture.md](./architecture.md).
- [internal/](./internal/) - **internal** specs, plans, research, the [authoring loop](./internal/AUTHORING.md), and the [release process](./internal/release-process.md). Working notes, not polished docs; expect churn.

## Self-documenting code

Generators, validators, and config files document their what / why / usage in their own header comments (the per-file `.md` sidecars were retired in v0.2.1). When you open an unfamiliar script, read its header: `frameworks/registry.mjs`, `scripts/gen-*.mjs`, and `scripts/check-*.mjs` each carry one.

## Pointers off this folder

- The frameworks: [`../skills/`](../skills/) - 66 graded frameworks across 12 families (59 core + 7 contested lenses), 4 tools (meta-skills), and 9 composable recipes.
- The live docs site: <https://thinking-framework-skills.productonpurpose.com/> - the reading experience, generated from the skills.
- The advisor (front door): pick a framework by describing your situation at <https://thinking-framework-skills.productonpurpose.com/tools/think-framework-advisor/>.
