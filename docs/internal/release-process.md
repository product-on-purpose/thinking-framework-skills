# Release process - cutting a version

The repeatable steps to cut a release. This is the hygiene checklist; the [authoring loop](./AUTHORING.md) covers adding a single skill, this covers turning a batch of merged work into a tagged, published version. Keep it in sync with what actually happens; if a step changes, edit it here.

## What a release is

`main` is always green and deployable: every merged PR ships to the live docs site on push (see `.github/workflows/deploy-pages.yml`). A **release** is the separate act of stamping a version on the current `main` - bumping the version, consolidating the changelog, tagging, and re-pinning the marketplace so installers get the new build. Releases happen when a milestone is complete, not on a schedule.

## Versioning (semver)

The version lives in **two files that must match**: `library.json` and `package.json`. Pick the bump by what changed:

- **patch** (`0.3.0 -> 0.3.1`): conformance, docs, or bug fixes; no catalog change. (v0.2.1 was a patch.)
- **minor** (`0.3.0 -> 0.4.0`): new skills, new tools, new platform capability, or a user-visible site change. (v0.2.0, v0.3.0, v0.4.0 were minors.)
- **major** (`0.x -> 1.0`): a breaking change to the install surface or a deliberate 1.0 milestone.

## The gate must be green first

A release may only be cut from a state where the full gate passes. Run, from the repo root, **against the toolkit ref pinned in `.github/workflows/ci.yml`** (`.agent-skills-toolkit` - clone it next to the repo as a worktree if absent):

> **Grade against the pinned ref, not whatever toolkit you happen to have.** This repo declares Standard 0.18 (`library.json` `"standard"`), and the toolkit grows faster than the pin moves. A newer toolkit checkout can report findings the pinned run does not, and an older one can miss findings that it does, so grading against an unpinned sibling checkout produces a number that has nothing to do with what CI will say. If you see findings you do not recognise, check `git -C ../agent-skills-toolkit log -1` before investigating anything else.

```
node scripts/check.mjs          # 0 errors at Standard 0.18, and the warning count that docs/conformance.md states
npm test                        # the node --test suites
npm --prefix site run build     # gen-site + astro build
node scripts/check-rendered-links.mjs site/dist   # no browser-broken internal links
node scripts/check-route-parity.mjs site/dist     # no dropped published route
```

These are the same checks CI runs (`.github/workflows/ci.yml`: `check`, `recommendable-drift`, `site-build`, `guard-tests`). If any is red, fix before cutting.

### Standard re-pin review (once per release, a decision not a task)

Because the conformance claim names a Standard version, the pin is a thing to look at deliberately rather than drift past. At each cut, spend two minutes on:

1. `git -C ../agent-skills-toolkit log --oneline -5` and the `STANDARD.md` version header: how far ahead is the Standard?
2. Is anything in the gap **gating** rather than warning? A check that graduates from `warn` to `error` at a future version is a scheduled cliff, not a surprise.
3. Decide: hold the pin, or re-pin and budget the debt. **Record the decision** in the release's CHANGELOG entry either way, so the next cutter inherits a reason rather than a mystery.

**Current posture (reviewed 2026-12-25, for the v0.27.2 cut):** both dials moved. `library.json` declares Standard 0.18 and no tier, and `askit.config.json` names the house rules this plugin keeps. CI is pinned at toolkit `b703d79`, which is agent-skills-toolkit v1.24.0 and the first release that knows edition 0.18. The earlier pin, `49a03e0` (agent-skills-toolkit v1.22.0), also reports 0 errors and 0 warnings here. Its `gen-manifest`, however, writes `"tier": null` into `manifest.generated.json`, and the drift step in the `check` job rejects that. Both were measured on 2026-12-25.

The next revisit is whichever comes first: a toolkit fix this repo actually needs that sits past the pin, or a new Standard edition with a rule worth adopting.

### Earlier re-pin reviews (dated record)

The text below keeps its original words, so its present tense describes the day each review was written.

**Ahead of the v0.27.1 cut (reviewed 2026-12-24):** both dials held. Toolkit `main` is still at `f243821`, 20 commits past the pin, and its `STANDARD.md` has not changed since 2026-10-25. **At the v0.27.0 cut (reviewed 2026-12-23):** both dials held, with toolkit `main` at the same commit. **At the v0.26.0 cut (reviewed 2026-12-13):** both dials held, with toolkit `main` at the same commit. **At the v0.25.0 cut (reviewed 2026-12-12):** both dials held, with toolkit `main` at the same commit. **At the v0.24.0 cut (reviewed 2026-12-06):** both dials held, with toolkit `main` at the same commit. **At the v0.23.0 cut (reviewed 2026-11-30):** both dials held. Toolkit `main` is still at `f243821`, where the 2026-11-29 review found it, so nothing has moved in the gap. **At the v0.22.0 cut (reviewed 2026-11-29):** both dials held. Toolkit `main` is 20 commits past the pin, at `f243821`, and its `STANDARD.md` has not changed since the pin. **At the v0.21.0 cut (reviewed 2026-11-07):** both dials held. Toolkit `main` had not moved since the v0.20.0 review. **At the v0.20.0 cut (reviewed 2026-11-06):** both dials held. Toolkit `main` is 14 commits past the pin at `a108fbb` (v1.23.0), and its `STANDARD.md` did not change in that gap. Graded against that `main`, this library returned the same warning and tier lines as the pinned run. **At the v0.19.0 cut (reviewed 2026-10-30):** both dials moved. `library.json` declares `0.17` (#217), and CI is pinned at toolkit `49a03e0`, which is agent-skills-toolkit v1.22.0 and the first pin here that can grade edition 0.17. The previous pin, `93da438`, enforces Standard 0.13, so it could not check the 0.17 claim. Measured on 2026-10-30: both toolkits return advanced / 0 errors / 7 warnings (all `U5`) with identical finding lines, and v1.22.0's generators reproduce the committed manifests and `INDEX.md` byte for byte. History: from 2026-08-14 to the v0.18.6 cut the posture was to hold both dials, with CI at `93da438` and `library.json` declaring `0.8`. At v0.18.0, toolkit `main` was 293 commits ahead and at Standard 0.17, and grading against it returned the pinned run's 90 findings line for line.

The original revisit trigger is **retired**. It named Standard 0.15, where the `S3` workflow mirror graduates from warn to error, because this repo had nine undeclared `_workflows/` recipes that would have become nine gating errors. #109 declared them and the pinned run now reports zero `S3` findings, so that cliff no longer exists.

The next revisit is whichever comes first: **a toolkit fix this repo actually needs that sits past the pin** (that is what moved the pin in #110 - ADR 0047 made the recipe commands unshippable until it did), or **the scheduled Standard-debt burn-down**. Toolkit `main` was 142 commits and three Standard minors ahead (0.13 -> 0.16) at the v0.14.0 cut with nothing in the gap blocking a feature here. The debt was kept measured rather than guessed: at the pin declaring `0.8`, the repo returned advanced / 0 errors / 89 warnings, and declaring `0.13` against the same toolkit returns convergent / 84 errors. **Re-pinned to Standard 0.17 (2026-10-25):** that post-0.8 documentation debt is paid off - the last gap was the 74 folder `README.md` files that closed `G8` - and the repo now returns advanced / 0 errors / 7 warnings, all `U5`.

## Cut steps (to the gated line)

These steps are safe to do on a release branch and land in the cutting PR. An agent may prepare all of them; a human authorizes the tag and the marketplace re-pin (the last two steps).

1. **Complete `CHANGELOG.md` `[Unreleased]`.** Every merged-but-unreleased change must have a bullet under Added / Changed / Fixed / Removed, with its `[SP#, #PR]` tag. This is the most-missed step: entries are easy to forget when a PR merges, so reconcile `[Unreleased]` against `git log` since the last tag before cutting.
2. **Bump the version** in `library.json` and `package.json` (they must match).
3. **Regenerate the native manifests + index** via the pinned toolkit, then confirm the diff is **version-only**:
   ```
   node .agent-skills-toolkit/scripts/generators/gen-manifest.mjs . --target=all --write   # manifest.generated.json + .claude-plugin/plugin.json + .codex-plugin/plugin.json
   node .agent-skills-toolkit/scripts/generators/gen-index.mjs . --write                   # INDEX.md
   ```
   (`--target=all` requires `--write`.) A diff with anything other than the version string means the roster drifted - investigate before continuing.
4. **Consolidate the changelog.** Rename `## [Unreleased]` to `## [X.Y.Z] - YYYY-MM-DD`, add a one-line milestone summary under it, leave a fresh empty `## [Unreleased]` above, and update the compare-link footer (`[unreleased]: .../compare/vX.Y.Z...HEAD` and a new `[X.Y.Z]: .../compare/vPREV...vX.Y.Z`).
5. **Write the `RELEASE-NOTES.md` entry** - curated, user-facing highlights for the version (one short section, accessible language, not the technical changelog).
6. **Open the cutting PR.** Title `chore(release): vX.Y.Z - <milestone>`. Re-run the gate; merge when green.

## Gated steps (human authorizes - outward-facing, hard to reverse)

7. **Tag + GitHub release.** After the cutting PR merges to `main`: `git tag vX.Y.Z` (on the merge commit), push the tag, and create the GitHub release from the `RELEASE-NOTES.md` entry.
8. **Re-pin the marketplace.** Open a cross-repo PR on `product-on-purpose/agent-plugins` updating the `thinking-framework-skills` pinned ref to the new release commit and bumping the marketplace metadata version. Installers get the new build only after this merges.
9. **Verify the deploy.** Confirm the docs site redeployed from `main` (the deploy workflow) and the new version shows in the site footer.

## Post-release

- Update `docs/internal/release-plans/` (mark the shipped workstreams done; move the "Now" pointer).
- Record the release in the session log / memory if the project tracks one.

## Notes and footguns

- **Windows line endings.** `.gitattributes` pins LF repo-wide so the byte-exact drift guards compare identically; if a `git checkout` smudges a generated file to CRLF, regenerate to restore LF rather than committing the churn.
- **Pinned toolkit.** The manifests and the gate are generated/validated by the toolkit at the CI-pinned ref. Bump that ref deliberately (in `ci.yml` and your local worktree) when adopting toolkit changes; do not let a drifted local sibling toolkit silently change manifest bytes.
- **Grading against toolkit `main` for the re-pin review.** Check `main` out as a scratch worktree on a short path (`git -C ../agent-skills-toolkit -c core.longpaths=true worktree add --detach E:/tmp/ast-main origin/main`), because a deep path exceeds the Windows limit. The checkout then fails with "Filename too long" but leaves a partial tree behind, and the gate can still run against that tree and print a plausible total. Run `npm ci` in it, since toolkit `main` imports the `yaml` package and the pinned ref does not. Then run `AGENT_SKILLS_TOOLKIT=<worktree> node scripts/check.mjs` and diff its `[warn]` / `[error]` lines against the pinned run. CI already runs `npm ci` in its toolkit clone, so a re-pin needs no CI change for this.
- **The version-only diff rule** (step 3) is the cheap guard that the manifests stayed in sync between releases; if the diff is larger, a skill was added/renamed without regenerating during normal development.
