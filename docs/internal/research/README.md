# Research

This is where the library's evidentiary foundation is referenced. The raw discovery corpus itself is **deliberately not committed here.**

## Where the discovery corpus lives

The original discovery research (three LLMs across five dimensions: validation, landscape, architecture, portfolio, naming, plus the Claude-Opus meta-analyses, ~106k words) lives only on the maintainer's machine, in two private places:

- **Working tree:** gitignored at `_local/initial-discovery/`.
- **Backup:** a plain copy and a verified git bundle (`discovery-corpus-2026-05-31.bundle`) in `E:/Projects/product-on-purpose/backup/thinking-framework-skills_discovery-corpus/`, outside this repo.

Do not commit the corpus or push it to `origin`. The local branch that once held it, `backup/discovery-corpus-2026-05-31`, was deleted on 2026-11-06. The bundle restores it. Its copy on `origin` was removed on 2026-05-31, before the repo went public.

## Why it is not committed to `main`

The earlier plan (fork 4 of the 2026-05-28 decision sheet) was to relocate the corpus into this committed folder, on the reasoning that the repo was permanently private and "gitignored means no backup." Both premises have since changed:

1. **The repo is public** (the marketplace listing requires it). Committing the corpus to `main` would publish ~106k words of candid competitive and strategic analysis into public git history, which is hard to reverse.
2. **The "no backup" problem is solved** by the copies outside the repo.

So the corpus stays private. Per-skill evidence is carried forward where it belongs: each skill's `evidence/dossier.md` cites its sources and grades them honestly. The raw multi-LLM research is internal scaffolding, not something the public catalog needs.

## If you later decide the research should be public

Move the specific files you want to publish into this folder deliberately (after a fresh secret scan), rather than committing the whole corpus. Anything committed here becomes part of public history once the repo is public.

## Committed research syntheses in this folder

- [`framework-catalog.md`](framework-catalog.md) - the generated master catalog (tables regenerated from `frameworks/registry.mjs`; hand-authored preamble).
- [`2026-06-11-wave3-external-research.md`](2026-06-11-wave3-external-research.md) - wave-3 external deep-research provenance, dedup against the registry, the 14 admissions + 13th family, and the non-admitted leads. Raw platform outputs stay gitignored at `_local/ingest/`.
- [`2026-10-19-wave4-external-research.md`](2026-10-19-wave4-external-research.md) - the wave-4 synthesis: the three runs compared, the dedup against the registry, the first-hand source checks, and the decisions (3 build candidates, 2 documentation candidates and 9 folds). Raw platform outputs stay gitignored at `_local/research/2026-10-19_2.35-wave4/`.
- [`2026-10-17-wave4-research-brief.md`](2026-10-17-wave4-research-brief.md) - the brief pasted into each deep-research tool for wave 4. It is committed because the wave-3 brief lived only in `_local/` and was lost; it had to be rebuilt from the wave-3 synthesis.
- [`2026-12-12-wave5-research-brief.md`](2026-12-12-wave5-research-brief.md) - the wave-5 brief. It names the ten leads that wave 4 held over, the leads that no wave-4 run reached, and the thin families, with the reason each one is thin. It adds six evidence rules from the wave-4 vetting rounds, and a closed list of earlier judgments that the appendix cannot show.
- [`2026-12-12-wave5-research.md`](2026-12-12-wave5-research.md) - the wave-5 synthesis and decisions: how the two blind in-house passes ran, the leads compared look by look, the first-hand source checks, the vetting of five survivors, and the maintainer's 24 decisions (four vetted rows and eight preliminary fold rows admitted). It also records the second vetting round, which admitted three more document-only rows, and the third, which admitted the stakeholder power-interest grid as document only after a second vetting. The verifier reports for the admitted rows are in [`2026-12-12-wave5-verify/`](2026-12-12-wave5-verify/). The raw reports stay gitignored at `_local/research/2026-12-12-wave5/`.
- [`documentation-and-site-plan.md`](documentation-and-site-plan.md) - the original docs/site planning record.

## Running an external research wave

A wave asks several deep-research tools, such as Claude, ChatGPT and Gemini, to find thinking methods the library has not yet evaluated. Two maintainer tools prepare it. Neither one is a gate layer, and both write only to the gitignored `_local/`.

1. **Check the existing sources first.** Run `npm run research:doi-sweep` (`scripts/sweep-crossref.mjs`). It asks CrossRef about every DOI the dossiers and the registry cite, and it reports retractions, corrections and broken DOI references. It needs the network and takes a few minutes. It sends a generic User-Agent and no contact address, and it must stay that way. Each finding becomes a dated decision item in [`../backlog.md`](../backlog.md) after a first-hand check; nothing edits a dossier from the report. `node scripts/sweep-crossref.mjs --doi <doi>` looks up a single DOI.
2. **Generate the dedup appendix.** Run `npm run research:appendix` (`scripts/research-appendix.mjs`). It lists every evaluated method from `frameworks/registry.mjs` by family, with its aliases and its disposition, and each fold names its target. It writes `_local/ingest/<YYYY-MM-DD>_dedup-appendix.md` unless `--out <file>` names another path; wave 4's copy was named `2026-10-17_wave4_dedup-appendix.md`. The aliases matter: wave 3's tools proposed methods the library already held under another name. The public `evaluated.json` carries no aliases, so it cannot stand in for the appendix. The appendix itself has a limit: it lists names, aliases and dispositions only. A judgment can also sit in a row's reasoning text or in an earlier synthesis. So grep `frameworks/registry.mjs` for each lead that a brief names, and list the earlier waves' rejects and screened methods in the brief itself, as the wave-5 brief does.
3. **Write or update the brief,** and commit it here as `YYYY-MM-DD-waveN-research-brief.md`. Paste the brief and then the appendix into each tool, as one message.
4. **Save each tool's output** in one folder per wave, `_local/research/YYYY-MM-DD-waveN/`, as `<platform>.md`. Wave 4 did this: its three outputs are in `_local/research/2026-10-19_2.35-wave4/`. Wave 3 and earlier saved raw outputs under `_local/ingest/`, which still holds the briefs, the appendices and the audit reports. The raw outputs stay local, for the reasons the sections above give.
5. **Synthesize.** Admission follows the wave-3 record: a lead needs agreement from two or more runs and a clean dedup against the registry, and the maintainer decides each admission. An admitted method enters the registry as a candidate, and the `think-research-framework` engine then vets it. A row admitted with a dossier also needs its `/library/<slug>/index.html` line in `scripts/route-manifest.txt`, and the gate fails without it. The synthesis is committed here, as the wave-3 file is.
