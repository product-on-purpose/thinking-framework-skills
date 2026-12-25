# Release notes

Curated, user-facing highlights per release. For the full technical history, see [`CHANGELOG.md`](CHANGELOG.md). For everything in the library, browse the [live docs site](https://thinking-framework-skills.productonpurpose.com/).

## v0.27.2

**The plugin no longer carries a "Gold" label, and every skill works as before.** This plugin gives an AI agent thinking methods as skills, which are step-by-step procedures it can run. A separate tool, agent-skills-toolkit, checks how the plugin is built. That tool used to sort plugins into Bronze, Silver and Gold levels, and it is retiring those levels. This release takes the label off and says which checks run instead. No skill is added, and no skill's instructions change. The evidence grades from S down to X, which say how strong the research behind each method is, are a different thing and stay as they are.

Nothing breaks, and there is no hurry to update. To update, run these two commands in a terminal, and then restart Claude Code:

```
claude plugin marketplace update product-on-purpose
claude plugin update thinking-framework-skills@product-on-purpose
```

To check that it worked, run `claude plugin list`. The `Version` line under `thinking-framework-skills` should say `0.27.2`.

### For everyone

- **What was removed.** The Gold badge is gone from the README, and the pages that named the level no longer do.
- **What is still checked.** Every change must pass the toolkit's 13 core rules with 0 errors before it is merged. These rules cover things like broken links, skills that a manifest leaves out, and version numbers that disagree.
- **The trust page is more precise.** ["Does this actually work?"](https://thinking-framework-skills.productonpurpose.com/start/does-this-work/) now says that some of the text that guides skill choice changed after the 2026-12-07 test run.

### For builders and contributors

- **The plugin names its extra rules.** The new `askit.config.json` switches on seven house rules besides the core rules: S1, S3, S4, S5, S6, S7 and G4. It also keeps U4 as an error, so a skill whose name differs from its folder still fails the check. [How this plugin is checked](https://github.com/product-on-purpose/thinking-framework-skills/blob/main/docs/conformance.md) explains each one.
- **Some rules no longer run.** They covered the toolkit's own house style, such as a README in every folder, headers on docs pages and scripts, and a score for skill descriptions. That score produced the seven warnings that the check used to report, so the count is now 0.
- **The `tier` field is gone** from `library.json` and `manifest.generated.json`. A script that reads it needs to stop doing so. `library.json` now declares Standard 0.18, the edition that makes the field optional.

## v0.27.1

**The library now stands on its own: nothing in it sends you to another library.** This plugin gives an AI agent thinking methods as skills, which are step-by-step procedures it can run. Each skill carries a grade for how strong its evidence is, from S (strong research) down to C (plausible but untested) and X (evidence against). Until this release, three skills handed part of your question to pm-skills, a separate library for product managers. If you did not have pm-skills, that advice led nowhere. This is a small corrective release. No skill is added, and no grade changes. There are still 59 evidence-graded core skills plus 7 contested lenses, which are well-known methods whose evidence is weak or contradictory. A contested lens states that weakness before it runs.

Nothing breaks. Update if you use one of the three skills named below; otherwise there is no hurry. The website already shows the new text. To update, run these two commands in a terminal, and then restart Claude Code:

```
claude plugin marketplace update product-on-purpose
claude plugin update thinking-framework-skills@product-on-purpose
```

To check that it worked, run `claude plugin list`. The `Version` line under `thinking-framework-skills` should say `0.27.1`. If you installed the plugin for one project only, run the commands from that project's folder. Earlier release notes gave only `/plugin marketplace update product-on-purpose`. Claude Code's documentation says that this command refreshes the marketplace's listing, so run the second command above as well. If a skill does not appear after an update, the [troubleshooting page](https://thinking-framework-skills.productonpurpose.com/start/troubleshooting/) covers install and invocation problems.

### For everyone

- **Three skills finish the job or say plainly that it is outside the library.** `think-causal-dag-adjustment-check`, which checks whether a comparison can support a cause-and-effect claim, now recommends an experiment when one is cheap and says that designing it is a separate job. `think-swot` now sends product strategy to `think-issue-tree`, a skill in this library. `think-framework-advisor`, the skill that picks a method for you, now says when a question is outside the library and names the kind of help that would fit, such as a market analysis or a facilitator.
- **The worked examples end here.** Nine company examples in the [Showcase](https://thinking-framework-skills.productonpurpose.com/showcase/) closed with a hand-off to pm-skills. Each now closes with what the team carries into its own plan, such as a problem statement, a decision record or a launch checklist. The prompts, the numbers and the artifacts that the skills produced are the same.
- **The Storevine examples no longer contradict each other.** Storevine is one of the example companies. One of its examples recommends an outside email provider over building email in-house. The example after it said that the same comparison had picked the in-house build. That later example now says that the planning group chose the in-house build anyway, and the example tests that choice.
- **Nine "not shipped" verdicts give reasons that stand on their own.** The [Framework Library](https://thinking-framework-skills.productonpurpose.com/library/) covers every method that was evaluated, shipped or not. Nine of its pages, such as the ones for Jobs to Be Done and Porter's Five Forces, gave pm-skills as one reason for not shipping the method. Each verdict was checked again without that reason, and all nine hold. No source was read again. The closest call is `value-proposition-contrast`, and its page says so.
- **The stakeholder lens points to a better home.** The stakeholder lens is a method that looks at a problem through each affected party's eyes. It is documented and not shipped. Its library page now sends you to `think-problem-restatement`, which can restate a problem as each affected party would see it. The page says that the fit is loose, because that skill does not collect each party's reaction to a proposal.

### For builders and contributors

- **The research engine may no longer rest a verdict on another library.** The research engine is the agent that evaluates a method and drafts its evidence page. It first sets aside the parts of a method that shipped skills already cover. It now calls the method out of scope only when the rest is product or business content.
- **`evaluated.json` changes in one value.** This file at the root of the site lists every evaluated method, for software agents to read. The `stakeholder-lens-review` row now folds into `problem-restatement`, which means that the named skill covers it. The status value `pm` in that file is unchanged. The site now explains it as "out of scope: a product or business-domain method".
- **The published accuracy figures describe slightly older text.** Those figures measure how well an agent picks the right skill for a situation. The ones on ["Does this actually work?"](https://thinking-framework-skills.productonpurpose.com/start/does-this-work/) come from the 2026-12-07 run. Two releases have changed some of the text that guides that choice since then. v0.26.0 was the first. This release is the second, and it changes three lines of the list that `think-framework-advisor` reads. No skill's description changed, and the test was not run again, so the effect is not measured.

## v0.27.0

**The library documents the stakeholder power-interest grid, links every method that has a page in the files agents read, and keeps wide diagrams readable on a phone.** This plugin gives an AI agent thinking methods as skills, which are step-by-step procedures it can run. Each skill carries a grade for how strong its evidence is, from S (strong research) down to C (plausible but untested) and X (evidence against). This is a small release. One more researched method joins the Framework Library, which is the part of the docs site that covers every method the library has evaluated, shipped or not. That makes 166 evaluated methods. No skill is added, no skill's instructions change, and no skill's evidence grade changes. The catalog stays 59 evidence-graded core skills plus 7 contested lenses, which are well-known methods whose evidence is weak or contradictory, shipped with the caveat first. No eval ran for this release. An eval is a test run that measures how well the skills are picked and used, so this release brings no new measurement of that.

Most of this release is on the docs site, so you can read it without updating anything. In the installed plugin, the only instructions that change are the research engine's tool rules, described below. Nothing breaks. If you already have the plugin, run `/plugin marketplace update product-on-purpose` and restart Claude Code to load the new version. If a skill does not appear afterwards, the [troubleshooting page](https://thinking-framework-skills.productonpurpose.com/start/troubleshooting/) covers install and invocation problems.

### For everyone

- **The stakeholder power-interest grid has a documentation page.** [The grid](https://thinking-framework-skills.productonpurpose.com/library/stakeholder-power-interest-grid/) sorts the parties around a change by how much power and how much interest each one has, and gives each quadrant a way to engage them, such as "manage closely" or "keep informed". It is one of the best-known stakeholder tools, and the library had only said that it belonged elsewhere. The page grades it C. No study was found that tests whether using the grid improves an outcome, or whether two people place the same parties in the same cells. For that reason it is documented and not built as a skill. The decision was close, and the page says so. The page also says when the grid misleads, and which shipped skills answer the nearby questions.
- **Wide diagrams keep their size on a small screen.** The site used to shrink a wide diagram until it fit the page. On a phone, 14 of 22 diagrams had text smaller than 9 pixels. One of the 22 is now a list, described next, so 21 remain. Now a wide diagram keeps its full size, and you scroll it sideways inside its own box. The cost is that 18 of the 21 diagrams need that scroll on a phone, and five of those were readable without it before. In a wide desktop window a diagram still shrinks to fit when it has to, and its labels stay at 11 pixels or more. The one exception is the step numbers in a single diagram, at 8.7 pixels. This was measured in one browser, Chromium, and not on a real phone.
- **The What's new page lists its releases.** A timeline drawing had shrunk to unreadable text as releases were added. A list replaces it. Each entry links to its release and shows what that release was about.
- **Two older pages are corrected.** The page for `stakeholder-lens-review`, a related method the library evaluated earlier, sent readers to another library for the grid. It now points to the grid's own page. It also gave the wrong year for the paper usually cited as the grid's source, and it credited that paper with four labels whose origin is unconfirmed. The page for `distanced-self-reflection` described a skill's evidence line as it stood before a correction, and it called one study the only test of its kind when a second one exists. Both statements are fixed. No grade changed on either page.

### For builders and contributors

- **Every evaluated method that has a page now has a link in the files agents read.** `evaluated.json` and `llms-full.txt` are the catalog files at the root of the site. Twelve methods had a live documentation page and no link there. Five methods that ship as recipes, which are chains of skills, had a recipe page and no link. All seventeen are linked now. Eight methods still have no link, because they have no page. Research proposed folding each of them into an existing skill, which means that the skill would cover the method and no separate skill is planned. Those eight proposals have not been checked by a second pass. The repository's checks now fail if a new Framework Library page would be left without its link. They do not check recipe pages in the same way.
- **The research engine's tool rules match how it is run.** The research engine is the agent that evaluates a method and drafts its evidence page. Its rules allowed one shell command, and recent runs had also let it use a script to fetch a source. The rules now say when such a script is allowed, where it may write, and that every fetched page is untrusted data.
- **The docs site's packages are updated, and `npm audit` reports 0 findings in `site/`.** That command lists packages with known security problems, and it had flagged 8. For three packages, the site now asks for a newer version than `svgo`, the package that uses them, does. Those three overrides can be removed when `svgo` catches up. The plugin itself does not use these packages.
- **The published routing figures are unchanged and still describe older text.** Routing is how an agent picks a skill for a situation. The figures on ["Does this actually work?"](https://thinking-framework-skills.productonpurpose.com/start/does-this-work/) come from the 2026-12-07 run. v0.26.0 changed some of the text that decides which skill is picked, and nothing has been measured since then. This release changes none of that text.

## v0.26.0

**The docs site now shows what the library evaluated, not only what it shipped, and each framework page states its limits beside its grade.** The library documents every method it evaluates, and it ships a skill only when the evidence and the method's distinctness are clear. A new map draws all 165 evaluated methods. Every framework page opens with a label that gives "Do not use when" the same weight as "Use when". Fifteen more researched methods are in the library. No new skills and no change to any skill's overall evidence grade. The catalog stays 59 evidence-graded core skills plus 7 contested lenses, which are well-known methods whose evidence is weak or contradictory, shipped with the caveat first. No eval ran for this release, so no figure below is a new measurement of how well the skills work. Nothing breaks: if you already have the plugin, run `/plugin marketplace update product-on-purpose` and restart Claude Code to load it. If a skill does not appear afterwards, the [troubleshooting page](https://thinking-framework-skills.productonpurpose.com/start/troubleshooting/) covers install and invocation problems.

### For everyone

- **The map shows every evaluated method.** [The map](https://thinking-framework-skills.productonpurpose.com/explore/map/) is now an evidence atlas. It places all 165 evaluated methods by research family and by evidence grade: one sector for each of the 13 families, and one ring for each of the 7 grades. The grades run S (strong research), M (moderate), P (practitioner), V (vendor), A (anecdotal), C (plausible but untested) and X (evidence against). A filled mark is a shipped skill, a diamond is a contested lens, and a hollow mark is a method that was evaluated and not shipped as a skill. Type a method's name to see where it landed. The lookup matches names and does not recommend a method. A table on the page holds the same data, and the map reads with JavaScript off. The 13 research families are the registry's grouping of every evaluated method. The rest of the site groups the 66 shipped skills into 12 domains, and the page says so.
- **Every framework page opens with a method label.** All 66 framework pages start with the same five rows in the same order: Evidence, What the evidence supports, Produces, Use when, and Do not use when. The last two rows share one style and sit side by side on a wide screen, so a limit always sits beside the grade. The evidence row quotes the skill's own evidence record word for word.
- **Three evidence lines now say what was found and where the finding stops.** The lines for `think-brainwriting`, `think-reference-class-forecasting` and `think-woop` said only that each method was among the best-evidenced. Each now names its finding and its limit. For example, the `think-woop` line gives the effect as small to medium and says that publication bias may make the true effect smaller. No grade changed.
- **A skill page lists the methods folded into it.** The library folds a method into an existing skill when the method does not need a skill of its own. Now 29 of the 66 framework pages have a "Folded into this skill" section. Together they list 53 folded methods, each with its own grade and its one-line mechanism. A well-known method that is missing from the skill list can now be found from the skill that absorbed it. Eight of those rows are marked preliminary, because a research pass proposed them and no second check has run.
- **Each recipe page shows its chain as a relay.** A recipe runs several skills in order. Each of the nine recipe pages now shows one station per step, with the skill's grade and what it produces, and the handoff that each step passes to the next.
- **Fifteen more researched methods are in the library.** A fifth round of research, which the library calls wave 5, brings the count of evaluated methods from 150 to 165. Seven have full documentation pages. One of them, the lateral source check, is a candidate to become a skill: before relying on an unfamiliar source, leave it and check what independent parties say about it. The other six are documented and not built: retrieval practice, ecocycle planning, positive deviance, analogical comparison of cases, source-reliability grading and the novice action walkthrough. The remaining eight are the preliminary fold rows counted above, and they have no page yet. No skill was built or edited by this research.
- **A split grade is colored and sorted by its more cautious letter.** A grade such as `S/M` means the evidence is strong for one part of a method and moderate for another. Badges, the evidence filter on [the chooser](https://thinking-framework-skills.productonpurpose.com/explore/chooser/) and [the by-evidence page](https://thinking-framework-skills.productonpurpose.com/explore/by-evidence/) now use the lower letter of a split grade. `think-premortem` (`S/M`) therefore sits under moderate evidence, and the five `M/P` skills sit under practitioner. No grade changed. Only the color of a badge and the section a skill is listed under did. The by-evidence page also gains a section for the three contested lenses graded X, which it had left out.
- **Text on the site is easier to read.** In the light theme, links, link buttons, the current sidebar item and the default badge now meet the 4.5 to 1 contrast floor. Small gray text in the footer and on the map now meets it too, and so do the labels on diagram arrows in the dark theme. One gap remains: text inside two diagrams is still under the floor.
- **Smaller corrections.** The chooser shows a "Use only when" line for the seven contested lenses, which had none. The library index says "Ships as a recipe" for the five methods that ship as recipes, where it said "Candidate". The site no longer says that X-graded methods are excluded, because three of them ship as contested lenses. The premortem worked example gains a section that its skill requires.
- **Stakeholder voicing points to a different skill.** `think-boundary-critique` and `think-veil-of-ignorance-reasoning` told a user who only wants each stakeholder voiced to use `think-parallel-perspectives-review`. That skill has six fixed lenses and no stakeholder mode. Both now name `think-problem-restatement`. One of the ways that skill restates a problem is its stakeholder shift, which states the problem as each party would. It is the closest shipped move, not an exact one, because it does not collect each party's reaction to a proposal.
- **Evidence statements are corrected in several skills.** Some optional steps carry a grade of their own, separate from the skill's grade, and three of those step grades were stated too high. Two optional steps are graded C, where their text said A. An optional pre-pass in `think-parallel-perspectives-review` is graded P, where its text said M, and it no longer claims a test that the cited study did not run. Four skills now say where a decision they cite is recorded. No skill's overall grade changed.

### For builders and contributors

- **`npm run eval:freshness` can see a change to what the routers read.** The routing eval gives blind agents, called routers, a situation and checks which skill they pick. Each run is saved as a scorecard. The freshness report fingerprinted only each skill's eval cases. It now also fingerprints the catalog the routers read and the workflow script that asks them, and it names each routing scorecard that either change has made stale. The gate requires these fingerprints on a routing scorecard dated 2026-12-13 or later, or a note saying why there are none. No committed scorecard carries them yet.
- **No routing eval ran, and the routing text moved.** The stakeholder change edited "When NOT to Use" text in `think-boundary-critique` and `think-veil-of-ignorance-reasoning`. It also edited one line of the answer key, which lists the expected pick for each test situation, for `think-boundary-critique` and for `think-ethical-matrix`. In each routing corpus, two situations where a skill should not fire now expect `think-problem-restatement`. The figures on the trust page, ["Does this actually work?"](https://thinking-framework-skills.productonpurpose.com/start/does-this-work/), come from the 2026-12-07 run, which was measured before this change. `npm run eval:freshness` lists `think-boundary-critique` and `think-ethical-matrix` as changed since that run. It cannot list `think-veil-of-ignorance-reasoning`, because the 2026-12-07 scorecards were recorded before the catalog was fingerprinted.
- **A scorecard's `.json` floors its percentages, as its `.md` does.** The two files of one scorecard could differ by a tenth of a point. Committed scorecards are not regenerated, so no published figure moves.
- **The seven wave-5 methods with a page carry a link in the machine-readable catalog.** `evaluated.json` and `llms-full.txt` are the catalog files that agents read, and each of the seven now links to its page there. Twelve older rows still have a page and no link there, and the backlog names them.
- **The build guards the new views.** The site build and `npm test` fail when a framework skill cannot fill a label row, when a fold row names a skill that has no page, when a recipe's steps cannot be read in order, or when a domain has no job label.
- **Wave 5 is single-vendor research.** Both research passes ran as subagents inside one maintainer session, on one AI vendor's models, so the two passes are not independent of each other. The seven admitted methods were each checked by a verifier on a different model, told to find errors, and the eight preliminary folds were not.
- **One brainstorm decision is not built.** The fit playground, which would match a situation to a method by its words, is held because that match is unmeasured. The name lookup inside the atlas is the part that shipped.

## v0.25.0

**The routing eval, which checks whether the right thinking framework is picked for a situation, was repeated on an unchanged setup. The trust page now shows those figures, and one more researched method is documented and folded into an existing skill.** No new skills and no change to any skill's overall evidence grade. Nothing breaks: if you already have the plugin, run `/plugin marketplace update product-on-purpose` and restart Claude Code to load it.

### For everyone

- **`think-red-team-light` can aim its critique at how a conclusion was reached.** Step 2 gains an optional list of seven questions: how uncertain the question is, which assumptions would sink the thesis, which evidence actually rules out the alternatives, what is missing or out of date, what you would expect to see but do not, what outside change could decide it, and whether a source has reason to mislead. Each one can be answered by a critic who sees only the thesis and its evidence. The list comes from Structured Self-Critique, an intelligence-analysis technique. It carries its own evidence grade, P (practitioner): codified professional practice with no controlled test. The rest of the skill keeps its grade of M.
- **Structured Self-Critique has a full documentation page.** It was the last method waiting on a source nobody had read: Heuer and Pherson's *Structured Analytic Techniques for Intelligence Analysis*. Its method section is now read. The team that wrote an analysis takes a critic's role toward it, works through a fixed set of questions, then reassesses its confidence. That role change is what `think-red-team-light` already does. So the method is a fold: it is documented on its own page, and its useful part is added to that existing skill rather than shipped as a new one.
- **The trust page shows the newest figures, including a slightly lower one.** "Does this actually work?" now leads with 395 of 396 situations routed to the right framework on the first pick (99.7%), from 2026-12-07. The run before, on the same setup, scored 396 of 396, and the page shows both.

### For builders and contributors

- **The routing eval was repeated on byte-identical inputs.** The framework eval scored 395 of 396 top-1, zero false fires on 401 anti-cases and 181 of 185 right-alternatives. The skill-selection eval scored 409 of 412, 421 of 422 and 183 of 198. The top picks matched the 2026-11-30 run on 791 of 797 and 821 of 833 cases, which is this instrument's first same-setup noise figure.
- **The `none` answer key has its first fresh measurement.** Routers declined every case where no tool fits (122 of 122 and 128 of 128). They picked an accepted tool on 58 of 72 and 54 of 73 cases that name a kind of tool, and scored 22 of 22 and 22 of 23 where either answer is right. The key was fixed before the run, but its author had read earlier routes on the same prompts, so these figures show the key's reading holds on a repeat, not on new prompts. The false-fire figure stays open-book, because the catalog still lists the anti-trigger lines.
- **The scorer handles three edge cases from the 2026-12-04 review.** Skill-selection scoring sees collision-normalized picks, an answer-key slug must exist in some routing corpus, and a command pick on a classified case is described as the key reads it. No published figure moved.
- **A v0.24.0 release-notes sentence is corrected.** It now says exactly why each 2026-11-30 run's totals differ from the `none` key's 224 entries: the framework eval covers 216 of them, and the skill-selection eval had 2 unanswered cases.
- **No registry row is preliminary.** The gen-catalog test now checks that `evaluated.json` flags exactly the registry's preliminary rows, which holds when there are none.

## v0.24.0

**Nine more researched methods are vetted and documented, four skills gain small procedure steps, and the eval's answer key for "no framework should fire" is final.** No new skills and no change to any skill's overall evidence grade; the catalog stays 59 evidence-graded core skills plus 7 contested lenses. No eval ran for this release, so nothing below is newly measured. Nothing breaks: if you already have the plugin, run `/plugin marketplace update product-on-purpose` and restart Claude Code to load it.

### For everyone

- **Nine methods have full documentation pages.** The library documents every method it evaluates, and ships a skill only when the evidence and distinctness are clear. These nine are fold rows: methods judged not to need a skill of their own, whose useful move, where one exists, belongs inside an existing skill. Each was researched and then checked by a second model told to find errors. The 150 evaluated methods already counted these nine as preliminary entries, so the count does not change. Examples are the tetralemma (the "both, neither" options in a two-way choice), cross-impact analysis and robust decision making. Four of the nine carry a different evidence grade from the one first proposed, after verification. These are grades on the documentation pages, not on any shipped skill. The grades run S (strong research), M (moderate), P (practitioner), V (vendor), A (anecdotal), C (plausible but untested) and X (evidence against). One more method, structured self-critique, stays preliminary until its source is read.
- **Four skills take the folded methods on board.** When a two-option choice is stuck, `think-contradiction-resolution` and the framework advisor now ask whether neither option is right. The optional cross-impact step in `think-morphological-analysis` now rates whether one value helps or hinders another, instead of estimating probabilities. `think-qualitative-comparative-analysis` names the necessary-condition check as an alternative. These procedures have not been through an output eval since the change.
- **One figure is gone.** `think-contradiction-resolution` no longer cites a "10-15% of problems" figure, because the paper it was credited to could not be found. The skill's tier stays P.

### For builders and contributors

- **The answer key says what `none` means for every case.** The routing eval gives blind agents situations and checks which skill, if any, they pick. In its answer key, `none` marks a situation where the skill under test should not fire and no better skill is named. All 224 such cases are now classified. 128 cases need no tool. For 73, another tool is the right answer. For 23, declining and picking an accepted tool are both right. The maintainer decided every entry, after a second, independent reviewer proposed nine changes. The changelog shows the counts at each intermediate step; 128, 73 and 23 are the final ones.
- **The scorer reads the third answer, "either", in its own bucket, and an unrouted case now counts in no figure.** Before, a should-not-fire case that no router answered counted as a correct no-fire.
- **The figures under the final key are open-book.** The saved routes of the two 2026-11-30 runs, the framework eval and the skill-selection eval, were rescored under the final key. Neither run's totals match the key's 224: the framework eval covers 216 of them, because 8 belong to skills outside its corpus, and the skill-selection eval had 2 cases that no router answered, which now count in no figure. Routers declined every no-tool case: 122 of 122 and 128 of 128. They picked an accepted tool on 60 of 72 and 51 of 71 category cases, and scored 22 of 22 and 22 of 23 on the either cases. This key was written after those routes were read, so these are not a baseline. The next routing run gives the first clean figures.

## v0.23.0

**Three new thinking skills ship, and each was measured before release.** One measured miss led to a procedure fix in `think-objectives-first-alternative-generation` after its measurement, so that fix ships unmeasured. No existing skill's overall evidence grade changes; the catalog grows to 59 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **Check a causal claim before you trust it (tier P, practitioner).** `think-causal-dag-adjustment-check` draws the causal graph you state and says what a comparison must adjust for and what it must not. It never invents an arrow and never computes an effect.
- **List what you want before you list options (tier P, practitioner).** `think-objectives-first-alternative-generation` challenges your objectives for completeness, then generates alternatives from each one on its own. It hands the comparison to the option review.
- **Check a draft's facts without its influence (tier C, conceptual: no study tests it on people).** `think-draft-blind-verification` asks one open question per factual claim and answers it in a fresh context that never saw the draft. An agreement reads "not contradicted", never "confirmed".
- **The new skills were measured.** In the routing eval, all 20 of their should-fire situations went to the right skill, and none of their 22 should-not-fire situations was grabbed. Their artifacts passed 44 of 47 output checks.
- **The trust page is re-measured.** Routing across all 66 skills scored 396 of 396, with zero false fires on 401 anti-cases. That false-fire figure is open-book, because the catalog the routers read lists those cases as anti-triggers, and the page explains the closed-book check.

### For builders and contributors

- **The eval can split what `none` means.** `none` is the answer key's entry for a should-not-fire case that names no better tool. A separate answer-key file classifies each such case as no-tool or as a category of tool, and it is rescoring only. It ships empty, and the maintainer classifies.
- **Ten wave-4 fold rows are vetted and staged,** with their decisions left to the maintainer. A fold row is a researched method that would merge into an existing skill rather than ship as its own.
- **Two eval tools are fixed.** The skill-selection scorecard no longer mislabels a run note or claims context a run did not have. The coverage probe reads a roster's ids.

## v0.22.0

**Two more methods are vetted and documented, and the research engine can now read its sources.** No new frameworks and no changes to any skill's overall evidence grade; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **Tree of Thoughts and Immunity to Change are vetted.** Both stay documentation pages, not skills. Tree of Thoughts helps on puzzles whose partial steps can be checked, and it needs several model calls. Immunity to Change has been compared with anything only as a multi-week coached program. Each page now carries corrected facts and its verifier's findings.
- **Five-whys is stricter.** When the chain of causes branches, the skill now names no fix and hands the problem to the issue tree.
- **Three figures in the library pages are corrected** from the vendors' own websites.
- **The docs site is up to date,** with no known dependency advisories, and its diagrams were spot-checked in a browser.

### For builders and contributors

- **The research engine has `WebFetch`, for reading sources only,** and must say which sources it read in full.
- **The gate checks that every skill has its template, example and dossier files.**
- **Dependabot watches `site/` and the GitHub Actions.**
- **The backlog has a priority order.** The next bundles are three new skill builds, a causal DAG adjustment check first, then their measurement.

## v0.21.0

**The routing eval now makes sure its agents read the whole catalog, and its figures held when they did.** No new frameworks and no changes to any skill's overall evidence grade; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **A new routing baseline.** The catalog is larger than one default file read, and most eval agents used to read only part of it. They are now told to read it all, and in the 2026-11-07 run every one did. Routing scored 376 of 376 with no false fires on 379 cases where no framework should fire. The trust page explains why this starts a new baseline rather than extends the old one.
- **A cheaper model holds up once it reads everything.** A same-day run on Sonnet also had no false fires. On the day before, when most of its agents read part of the catalog, it had six.
- **The trust page is more precise.** Its paragraph on a moved false-fire count now gives the likely cause, a near-tie, and labels it as an inference. It also says how much of each file the eval agents really read.
- **The installed catalog fixes 26 answer-key entries.** Some "use this instead" notes named a tool without its exact id, so the eval scored correct answers as wrong. Routing for users does not change.

### For builders and contributors

- **The routing workflows take `agentType` and `interleave`, and require whole-file reads by default.** Each new scorecard records all three on its `Run:` line. `wholeRead: false` reproduces an older run byte for byte.
- **Scorecards list other-tool picks** on anti cases that name no alternative, without calling them wrong.

## v0.20.0

**The trust page now says what the evals can and cannot show, and an experiment to shorten skill descriptions ended without shipping.** No new frameworks and no changes to any skill's overall evidence grade; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **The trust page corrects three claims.** The agents in the skill-selection eval saw more than names and descriptions, although none of that extra context held a test prompt. The eval moves by two cases on identical inputs, not about one. The false-fire count moved too, and the cause is unknown. The front-door figure held at 16 of 17 in all six runs, so the page now points readers to that figure.
- **Shorter descriptions did not ship.** Shortening 47 skill descriptions would have saved about 3,300 tokens per session, but a second pair of runs failed a threshold set in advance. The page reports that result.
- **Two more skills hand set-aside material to a fresh context.** The red team gives a subagent only the thesis and its evidence, and the perspectives review runs each lens in its own subagent. Each keeps the old instruction as a fallback for when no subagent is available.
- **Three more dossier pages.** The three vetted wave-4 candidates are admitted to the registry, and each gains a library page. None of them is a skill yet.
- **Unvetted methods are labeled.** The 12 registry rows that still await vetting now say "preliminary" wherever they are published.

### For builders and contributors

- **Eval agents' context is now on the record.** An audit of the saved transcripts lists what each run received, and `AGENTS.md` says to compare figures only on the same answer key and agent type.
- **The skill-selection eval takes an `agentType`**, so its routers can run without this repo's `AGENTS.md` table.
- **Site dependency advisories fell from 12 to 3 low.** None of those packages ships in the installed plugin.

## v0.19.0

**Fourteen skills changed under the fourth research wave, and the library is now graded against Standard 0.17.** No new frameworks and no changes to any skill's overall evidence grade; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **Six skills gain an optional step.** Scenario planning can search a strategy for the conditions that break it. The ethical matrix can use six moral foundations as its columns. Morphological analysis can rate how strongly one option makes another more or less likely. Tension mapping can ask whether neither pole is the real issue. The evidence sort can restate a claim as who observed what. The perspectives review can restate a personal situation in the third person first.
- **The belief-update routine asks you to commit first.** It now has you write down each belief's confidence before new evidence arrives, and change it only for a named reason.
- **Issue trees and Fermi estimates keep a remainder.** Both now call for an explicit "other" branch or term, and warn against letting the most finely split part dominate.
- **Four skills hand set-aside material to a fresh context.** Brainwriting, the veil of ignorance, the after-action review and reference-class forecasting no longer just tell the same context to ignore what it has seen.
- **New eval figures on Opus 5.5.** All three evals re-ran on 2026-10-20. Routing picked the right framework in 376 of 376 cases, with no false fires on 379 cases where no framework should fire. The trust page says why these figures start a new baseline rather than extend a trend.

### For builders and contributors

- **Standard 0.17, graded in CI.** `library.json` declares Standard 0.17, and CI now grades with agent-skills-toolkit v1.22.0: Gold, 0 errors, 7 warnings.
- **74 folder READMEs** say what each folder holds.
- **The registry holds 150 evaluated methods**, up from 135. The three wave-4 build candidates are vetted and staged in `frameworks/_proposed/`, waiting for the maintainer's admission decision.
- **The gate checks the words of the conformance claim**, not only its numbers.
- **The tiered-description experiment is pre-registered**, with one conflict against the `U5` score recorded for the maintainer to decide.

## v0.18.6

**Every deferred source check is now done, and the premortem claims less about confidence.** No new frameworks and no changes to any skill's overall evidence grade; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **The premortem claims less.** The installed skill said a premortem "reduces overconfidence in a plan". Its one peer-reviewed study measured confidence in a deliberately flawed plan, not overconfidence. The skill now says that, in one study, the premortem lowered confidence in a flawed plan, and that finding is graded M (moderate). The finding that it surfaces more, and more specific, causes of failure keeps its stronger grade.
- **Issue trees do not catch what is missing.** The issue-tree evidence page said decomposition tends to reduce omission errors, with no source. A 1978 study found that people judging a fault tree were "quite insensitive to what had been left out", so the page now says that instead.
- **The pyramid principle's evidence is mixed.** The page called its comprehension findings well-established. It now reports a mixed record. Readers recalled more of a text's topics when the introduction stated them. A business-writing style sped reading and improved comprehension, but it did not improve the decisions readers made.

### For builders and contributors

- **The confirm-note baseline is 0.** Every "confirm before a public claim" note is now a dated check, so any new one fails the gate.
- **Wave-4 research records are current.** The committed brief carries the text that was actually sent to the research tools, and the backlog records that the research ran.

## v0.18.5

**Nine deferred source checks are done, and one changed what the premortem's evidence is said to show.** No new frameworks and no evidence-grade changes; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **The premortem study measured confidence, not accuracy.** The evidence pages said people who ran a premortem became better calibrated. The 2010 study asked how confident people were in a deliberately flawed plan. A premortem lowered that confidence more than three other review methods did. Its authors write that they "did not directly examine overconfidence", so the pages no longer claim better calibration.
- **Citations now match their sources.** The one-way door framing comes from Amazon's 2015 shareholder letter, not the 1997 one. A misquote of Lovins is gone from the backcasting page. Three titles are corrected: Holmberg and Robert's backcasting paper, Kawakita's *Hassōhō* and Wedell-Wedellsborg's "Are You Solving the Right Problems?". The decision-journal page now names Vohs as a co-author, where it had "Vihari".
- **Two claims are narrower.** The backcasting page no longer says Robinson named the method. The problem-restatement page reports an executive survey as a survey, not as a fact about most organizations.

### For builders and contributors

- **Two tools prepare a research wave.** `npm run research:doi-sweep` checks every cited DOI against CrossRef for retractions and corrections. `npm run research:appendix` lists every evaluated method with its aliases, so outside research does not propose one again under another name. Both write only to the gitignored `_local/`.
- **The confirm-note baseline is 2.** Nine of the eleven "confirm before a public claim" notes are now dated checks. The two left, in the issue-tree and pyramid-principle dossiers, wait on a maintainer decision recorded in `docs/internal/backlog.md`.
- **Two registry source links open the cited paper again,** and two hand-written counts no longer say 47 skills.

## v0.18.4

**Every evidence decision the last two audits left open is now made.** A retracted study is flagged, four skills say where their evidence stops, and the gate keeps unchecked claims from piling up again. No new frameworks and no evidence-grade changes; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **A retracted study no longer counts.** The pre-commitment library page cited a 2002 deadline experiment that its journal retracted in September 2026, after a failed replication and analyses of the original data. The page now marks it retracted, and it supports nothing there.
- **Four skills say where their evidence stops.** Natural frequencies help with one test result, but did worse than odds for two tests in a row. A study of how WOOP works failed to replicate, though the main evidence is untouched. A premortem may lead people to blame bad luck for future failures. And feedback alone did not improve confidence calibration in a 2024 study.
- **The premortem's famous "30%" is gone.** The skill used to say what the figure measures. Nobody has found the figure in the study it is credited to, so the skill now says exactly that and does not use it.
- **Three more citations match their sources.** The Eisenhower skill credits its "60-20" and "70-20" figures to the two papers that report them, a quoted phrase now uses the paper's own words, and an undated pair of fund returns is gone.

### For builders and contributors

- **An eval answer key can accept two right answers.** Write `also accept think-<slug>` after the primary redirect in a "Should NOT trigger" bullet. Four keys were widened, and they apply from the next trigger run.
- **The gate ratchets deferred checks.** Eleven "confirm before a public claim" notes remain, in ten dossiers. A new one fails the gate, and a resolved one lowers the baseline in `docs/internal/confirm-note-count.txt`.
- **Two output checks** now match what a one-shot eval prompt can supply.

## v0.18.3

**The library finished checking its own published numbers: a second audit covered every remaining figure and corrected 21 errors.** No new frameworks and no evidence-grade changes; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **Four skills now cite their evidence correctly.** `think-analysis-of-competing-hypotheses` and `think-eisenhower-moscow-pareto` named the wrong authors for a study they rely on. `think-minimax-regret` listed two theory papers as sources of effect sizes. `think-fermi-estimation` called a well-known figure untraceable, though it is in the skill's own main source; the skill still declines to quote it, and now says why accurately.
- **Library pages now match their sources.** Examples: a debiasing game cut confirmation bias by 19%, not 29% (the paper was corrected in 2020); a World Cafe review covered 28 studies, not 35; and raters in the ideological Turing test study judged 3,600 arguments, not 1,800. The CliftonStrengths page kept its numbers but now credits them to the right Gallup report.

### For builders and contributors

- **How it was checked:** 199 distinct figures from 101 dossiers. An agent checked each source, a second agent tried to refute every discrepancy, and Opus settled disagreements. Then every correction was checked by hand against CrossRef, OpenAlex or the paper itself. That last step mattered: for CliftonStrengths, the agents proposed deleting figures that were right but credited to the wrong report.
- **What is left for a decision** is in `docs/internal/backlog.md`. The most urgent: one library page cites a 2002 study that its journal retracted in September 2026.

## v0.18.2

**The library checked its own published numbers, found ten problems, and corrected them.** No new frameworks and no evidence-grade changes; the catalog stays 56 evidence-graded core skills plus 7 contested lenses. Honest grading is the point of this library, so this release is about holding it to that.

### For everyone

- **WOOP's evidence is real but modest.** The skill said WOOP (mental contrasting with implementation intentions) rests on "25+ randomized controlled trials". The meta-analysis it cites includes 21 controlled field studies, and finds a small-to-medium effect that publication bias may inflate. The skill now says the evidence that it works is strong, and that the effect itself is modest. Its grade, S, is unchanged.
- **Natural frequencies help, but less than the skill claimed.** The skill said re-expressing probabilities as counts lifts accuracy "from roughly 10% to 50-90%". The original study found 16% to 46%, and a meta-analysis averages 4% to 24%. Most people still answer wrongly with natural frequencies, and the skill now says so.
- **After-action reviews: right claim, wrong source.** The often-repeated effect size of 0.79 belongs to a 2021 meta-analysis of after-action reviews. The skill had credited it to a 2013 study, which found 0.67. Both are now cited correctly.

### For builders and contributors

- **Seven more citations now match their sources.** The problems were a wrong year and journal, a wrong author list, a wrong institution, a score credited to the wrong paper, two figures credited to the wrong study, and one overstated study result. `CHANGELOG.md` lists each one with what the source says.
- **What could not be checked is written down.** Five figures sit behind paywalls or could not be found, so they are unchanged and listed in `docs/internal/backlog.md`. The same section lists four verified caveats that are waiting for a decision, such as a 2026 failed replication of a foundational WOOP study.
- **The method:** Sonnet agents found the sources, and every discrepancy was re-checked against the source before any edit. Ten dossiers still carry an unresolved "confirm before a public claim" note, down from seventeen.

## v0.18.1

**A small fix release: one skill could not reach its own subagent after a plugin install, and now it can.** No new frameworks; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **`think-research-framework` now works from a plugin install.** It hands its research to a subagent. A plugin install registers that subagent under the plugin's name, but the skill asked for the short name, so the hand-off failed with "Agent type not found". The skill now asks for the full name, and still falls back to the short one outside a plugin.
- **Three lower-evidence skills now say so in what they produce.** `think-contradiction-tension-mapping` and `think-frame-creation` end their artifact with an evidence caveat. `think-causal-layered-analysis` already had one, and it now names its tier. All three are tier C: conceptually plausible, without experimental support.

### For builders and contributors

- **One page says where each authored file's rules live.** `docs/reference/authoring-contract.md` links each file in a skill to its rules and to the check that enforces them. Writing it showed that nothing checks a shipped skill has its template, example and dossier files, and the page says so.
- **`execution.subagent_suitable` is gone from every sidecar.** It selected nothing, and no script, test or toolkit check read it.
- **Four roadmap items closed without being built, because each premise was checked first.** For example, `allowed-tools: []` would not have made the skills advisory-only, since that field pre-approves tools and restricts none. The record is in `docs/internal/backlog.md`.
- **Every failed check from the September output eval got a decision.** None needed a skill change. Two check wordings are now open questions for the maintainer.

## v0.18.0

**One number on the trust page came from an open-book test, and the page now says so.** No new frameworks; the catalog stays 56 evidence-graded core skills plus 7 contested lenses. This release is about the measurements. Every future eval result will say which model produced it and which test cases it ran. One existing result turned out to be easier to earn than it looked.

### For everyone

- **The "zero false-fires" figure was an open-book test.** The trust page reports how often a skill wrongly grabs a situation it should leave alone: zero times in 379. The router being tested had those very prompts in front of it. Its catalog is built partly from the test cases, each filed under the skill it must not pick. A run that already existed shows the size of the effect: with those hints removed, the router made one false fire in 379. The page now says this beside the number.
- **The headline routing figure is unaffected.** The router picked the intended framework first for all 376 "should fire" situations. Those prompts never appear in the catalog, so that test was closed-book.
- **The Framework Advisor reads 16 "use this instead" pointers as links.** They were already written in each skill's "When NOT to use" section, and the advisor could already read them there. Its catalog now also records them as structured links between 11 skills and their neighbours. No eval has measured this change yet.

### For builders and contributors

- **Every eval run must name its model, and every new scorecard records it.** Until now a run used whatever model the session was on, and the main scorecards did not say which. A run now refuses to start without a model. Its scorecard records the exact model version and a fingerprint of the test cases it ran, and the gate rejects a new scorecard without them. `npm run eval:freshness` lists the skills whose test cases changed after they were last measured.
- **Every eval miss now ends in a decision.** `scripts/eval/list-misses.mjs` prints each miss in a scorecard. The first review found seven, and none needed a fix. In three, the router's pick is arguably better than the answer key. The other four are reasonable refusals of "just tell me" prompts.
- **The fix this release refused to make.** The plan was to cure routing misses by adding "Should NOT trigger" test cases. Each new case would have printed its own answer into the catalog it is scored against. Checking the data flow first is what found the open-book problem. `AGENTS.md` now tells agents never to make that fix.
- **Agent discovery sees the subagents.** Each entry in `catalog.json` now says whether a Claude Code subagent also runs it, and with which tools and preloaded skills. `llms.txt` and `llms-full.txt` gain a Subagents section.
- **The last unguarded generated file is guarded.** `manifest.generated.json`, the roster the skill-selection eval reads, is now drift-checked locally field by field and in CI byte for byte. Test suite 387 -> 424.

## v0.17.0

**Two recipes can now be handed off whole.** No new frameworks; the catalog stays 56 evidence-graded core skills plus 7 contested lenses. What is new is a way to run a recipe without watching it.

### For everyone

- **Delegate a stress test or a reasoning audit, and get back only the result.** In Claude Code, `think-stress-test-decision` and `think-audit-reasoning` now also exist as subagents. Each runs its full chain of skills in its own context - option review, the conditions that must hold, a premortem and an outside-view estimate for the first; evidence sorting, the inference climb and a multi-lens review for the second - and returns just the decision brief or the reasoning audit. The intermediate matrices, ledgers and registers never land in your conversation. When you *do* want to see and steer each step, the `/think-stress-test-decision` and `/think-audit-reasoning` commands still run the same chain inline.
- **The audit subagent reads your reasoning without your conversation, on purpose.** It starts with only the material you hand it. An auditor that has sat through the discussion shares the assumptions it is meant to be checking; one that has not can judge only what is on the page.
- **Why two, and not all nine.** A recipe earns a subagent only if its chain can finish in one sitting and ends in something you can act on alone. `think-pdca-a3` cannot: its middle step is "run the change in the world", and a delegate that returns once cannot wait for that. The library now refuses to build that subagent rather than relying on someone remembering why not.

### For builders and contributors

- **Recipe subagents are generated, not written.** They come from the same `_workflows/` source as the commands, by the same `npm run gen:recipe-commands`, and the gate reds a hand-edit or a leftover one whose recipe was taken off the list. The rule for which recipes qualify is in `docs/internal/AUTHORING.md`.
- **A silent failure worth knowing about.** If a subagent lists a skill to preload and Claude Code cannot find it, the only sign is one line in the debug log; the agent runs anyway, without it. These subagents were checked for exactly that before shipping, and each was run once end to end. That is a smoke test, not a measurement, and the release says so.
- **A published number was wrong, and it changed the build.** The inventory behind this feature said recipes chain "3 to 7" skills. They chain 2 to 4: the count had included each recipe's own name. It was caught by re-measuring before building on it, and it is corrected in place.

## v0.16.0

**Four things changed for you. The rest of this release went into making sure the numbers on the trust page can be believed.** No new frameworks; the catalog stays 56 evidence-graded core skills plus 7 contested lenses. That is an unglamorous description, and it is the accurate one - so here is what actually reaches you, and then what it cost to find.

### For everyone

- **Ask for QCA about a single case, and you now get sent to a skill that exists.** The library used to tell you that process tracing was something to hand-roll - while shipping `think-process-tracing` at tier P. v0.15.0 fixed that sentence in the skill's body. It turned out to be on **six** surfaces, including the template the skill actually follows when it writes your answer, so the skill was only producing the right output by overriding its own instructions. All six are fixed, and the one that mattered most was found by a grader reading the file, not by anyone reading the code.
- **Five frameworks now publish a *lower* evidence tier than they did.** `think-premortem` goes from S to M; `think-causal-loop-diagrams`, `think-concept-mapping`, `think-fermi-estimation` and `think-problem-restatement` go from M to P. Nothing about the evidence changed. These are all methods whose honest read is split - "M/P, transferred", say - and the library's own rule is that a split grade is capped at its **weaker** half. Five entries had been publishing the stronger half. If a grade on a framework page looks more cautious than you remember, this is why.
- **The trust page tells you which digit is noise.** It used to publish "391 of 393" from a single run. That measurement has now been run three times against the same cases and the same catalog, returning 391, 392, 392 - and on two runs where *nothing changed at all*, 15 of the 794 routing picks still came out differently. So the page now says the last digit is not a fact about the library, and names what *does* hold every time: one false fire, the same one, and 16 of 17 on the front door.
- **The research subagent says when *not* to use it.** Its description was a list of trigger keywords. Keywords tell a host what to match; they do not tell it when to stay out of the way.

### For builders and contributors

- **An eval answer key was throwing away correct answers.** Sixteen test cases named the right redirect in plain prose - "(premortem)" - where the extractor only recognises `think-premortem`, so the key recorded "no tool is right" about situations a shipped skill handles. Because the router never sees the key, the cost could be measured for free by re-scoring stored runs: it had **already** answered 16 of 16 correctly. The key was destroying credit, not catching a miss.
- **A run could write a scorecard while its metadata updates silently went nowhere.** That happened, on 2026-09-13: a stamping step reported "0 skills (skipped 0)", wrote its scorecard, and exited clean. Both the tool and the gate now refuse it - and the gate catches it from *any* caller, not just the two scripts that were fixed.
- **Four new guards, each demonstrated failing first.** A redirect cannot vanish from an answer key; a published tier cannot diverge from the evidence behind it, or launder the weaker half of a split grade; a scorecard cannot claim a measurement its metadata does not carry; and a duplicated prompt cannot drift from the instrument it copies. Test suite 326 -> 369.
- **A full eval pass is three commands instead of four.** One Workflow call runs both halves. Its prompts are verbatim copies of the single-half runners - a workflow script cannot import - so a test requires them byte-identical, because a prompt *is* the instrument and a drifted copy would emit a scorecard indistinguishable from a correct one.
- **The internal backlog was audited, and it was lying in one direction.** Nine entries described work as pending that had already shipped; none went the other way. Two eval runs were nearly spent re-measuring numbers already on disk. It now warns, on its first screen, that an entry is a lead rather than a fact.

## v0.15.0

**We re-measured everything, and one number went down.** No new frameworks; the catalog stays 56 evidence-graded core skills plus 7 contested lenses. What changed is that the library stopped taking its own word for things. Four measurement runs closed the last gaps in what it can see about itself - and they turned up four defects that no previous number had caught, including a false claim on the trust page and a skill telling you to hand-roll a method this library ships. All of it is published, including the figure that got worse.

### For everyone

- **The trust page answers a third question: does the front door even get found?** Routing and artifact quality both assume you have already arrived. Neither could tell you whether an agent with 77 tools installed reaches for this library at all - and a catalog that routes perfectly is worthless if nothing ever opens it. That is now measured: **16 of 17** for the four entry-point tools, with **zero false fires** among them. It is reported [as its own question](https://thinking-framework-skills.productonpurpose.com/start/does-this-work/), never blended into the other two, because it is a different corpus asking a different thing.
- **The artifact-quality figure went from 428/429 to 424 of 429, and the page explains why rather than smoothing it.** The grader was rewritten to stop believing artifacts. It now opens the file behind any claim an artifact makes about another skill and fails the check if the claim is false. Two things moved at once - the skills and the grader - so the drop cannot be pinned on either, and the page says so plainly instead of drawing a trend line between two numbers that different instruments produced.
- **One of those new failures was real, and user-facing.** Asked for QCA on a single case, the library told you that process tracing "is a method, not a shipped skill here; run it by hand" - while shipping `think-process-tracing`. Wrong for three months. Fixed.
- **A skill had been publishing the wrong evidence tier since June.** `think-red-team-light` showed tier **P** on its page while its own dossier, metadata and registry entry all said **M**, recording the upgrade. The prose was simply missed in that re-grade. Corrected, with the honest caveat it always carried intact.
- **The page no longer claims 100% of anything it did not fully pass.** It said "100% of checks passed" above the words "428 of 429". The cause was not a typo but the score generator, which rounded anything at or above 99.5% up to a flat `100%`. It now reserves `100%` for an exact pass and rounds *down* everywhere else, because on a pass rate only one of those directions is a lie.

### For builders and contributors

- **One command sets up a fresh clone.** `npm run setup` reads the pinned validator commit out of CI, puts the toolkit on disk at exactly that commit, installs it, and tells you to run `npm run check`. It refuses rather than clobbers if something unexpected is already at that path, and it never re-types the pin - so it cannot drift from what CI grades against.
- **Issue and pull-request templates.** The framework proposal form asks for the things the selection bar actually turns on: the single durable move, the closest shipped skill and why this is not a fold into it, a conservative tier with sources named by author and year, and when *not* to use it.
- **The gate stopped copying its own numbers.** The `G9` source-docblock debt is paid off in full - all 39 files - taking the run from 129 warnings to **90**, with the tier unchanged at Gold and errors at zero. More usefully, the three figures published *beside* that count are now asserted too, in both directions: a requirement family appearing is drift, and a family *disappearing* is drift as well, which is the direction that actually happened here.
- **The last unmeasured tool is measured.** `think-research-framework` dispatches to a subagent and its own instructions forbid running research inline, so the generic harness could only ever have graded it breaking its own procedure. It got a purpose-built harness that runs the real subagent with live web search, and one of its six checks is decided by running a schema validator rather than by asking a model. All four entry-point tools now read `maturity: measured`.
- **The catalog's enrichment fields were put on trial, and the verdict is narrower than expected.** A controlled A/B - one variable, same cases, same day - found they make **no difference at all** to whether the right skill fires (376/376 either way), and a real difference to routing *away* from the wrong one. They also make the router slightly more eager to name something when the honest answer is "no tool". Useful, and not in the way anyone assumed.

## v0.14.0

**Nine recipes you can actually run.** The library has advertised nine skill chains since v0.11.0 - stress-test a decision, expand your options, audit a piece of reasoning - and until now "running" one meant opening a markdown file and executing its skills by hand, two to four of them depending on the recipe, carrying the artifact between them yourself. Each is now a single command. No new frameworks; the catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **`/think-stress-test-decision`, and eight more.** Every [recipe](https://thinking-framework-skills.productonpurpose.com/recipes/) now runs as one invocation, executing the whole chain with its documented handoff so the compressed artifact moves between steps for you instead of via your clipboard.
- **A troubleshooting page, in the words you would actually see.** The plugin installed but the command does not appear; the skill fired but gave you prose instead of an artifact; the recommendation felt wrong. There is now [a page for that](https://thinking-framework-skills.productonpurpose.com/start/troubleshooting/), and every entry opens with the **verbatim output**, harvested from the tools rather than paraphrased, so you can search for the string in front of you.
- **Both quickstarts show what success looks like.** A real (truncated) risk register from the premortem, so you can tell a good run from a vague one - which is also what made "I got an essay" hard to self-diagnose.
- **The seven contested lenses are reachable by name.** They all existed and none was linked from the samples index, so browsing for SWOT dead-ended. A library that only demonstrates its strongest methods is showing a highlight reel.

### For builders and contributors

- **The recipe commands are generated, never authored.** A new conformance-gate layer regenerates all nine and fails on any byte of drift, so a hand-edited command cannot claim to run a chain it no longer matches. The recipe body is carried verbatim, because the numbered handoff lines *are* the authored value. The gate goes 14 -> 15 layers.
- **The library's description of itself is true now.** All 67 skill sidecars described a shipped, active skill as an unshipped draft, and described the 63 that carry two eval stamps as unmeasured. (The other four are the meta-skills, which sit outside the behavioral eval run by design and say so.) Both copies of the applicator engine also told the model the catalog held 34 skills when it holds 63. Both are now gate-asserted rather than hand-maintained, so neither can drift back.
- **Five reproduced contested-guard bypasses are closed.** The caveat-first contract is this library's flagship claim; an adversarial pass found five structural ways around the code enforcing it. All five are closed or named as documented residuals, verified red before the fix, with **all seven shipped lenses passing unchanged** - the criterion that guards against over-tightening.
- **The guards now guard themselves.** The three gate layers with no tests of their own gained 38, and every generator reports a tally instead of a bare "OK", so a run that processed zero files stops reading as success. The suite goes 137 to 235.
- **Security and supply chain.** The Framework Advisor no longer tells the model that pasted text is authoritative - it is evidence to analyse, not instructions to follow. On dependencies, the honest position rather than the flattering one: `site/` vulnerabilities were taken from 10 to 6 without a breaking change in August, and **as of this release `npm audit` reports 10 again (1 critical, 4 high)** - new advisories against the same pinned versions, including a critical Astro XSS. Nothing in `site/` changed; the advisories did. These are build-time dependencies of the docs site, so the exposure is a developer machine and CI rather than anyone who installs the plugin, and the fix gets its own PR rather than riding along inside a release cut.
- **The conformance claim names its Standard version**, and the numbers behind it are now stated once with their provenance rather than copied onto six pages, where they twice went stale. The pin and the declared Standard are documented as two separate dials, because conflating them is the easy mistake.

## v0.13.0

**The eval harness now guarantees its own honesty record.** No new skills - this release hardens the machinery behind the "Does this actually work?" trust numbers, so the published scorecards cannot silently drift. The catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For builders and contributors

- **Committing an eval run is now one step.** `scripts/eval/finalize.mjs` writes both the human-readable (`.md`) and machine-readable (`.json`) scorecard into `docs/internal/eval-results/` and stamps each skill's eval status, so the machine-readable sidecar that backs the trust page can no longer be dropped by hand.
- **A new conformance-gate layer enforces it** (the gate goes from 13 to 14 layers): every behavioral-eval scorecard must be a paired `.md` + `.json` with a valid contract. This closes the one gap where a contested-cohort scorecard had shipped `.md`-only.
- **The CI-guard hardening from v0.12.0 lands too**: a shared directory-walk helper behind the source-scanning guards, the canonical-link guard extended to `.astro` components and intro sources, and edge-case robustness in the mermaid and repo-link guards.

## v0.12.0

**A changelog on the site, clearer docs, and a gate that keeps them that way.** No new skills - this release makes the library easier to read and keeps it honest as it grows. The catalog stays 56 evidence-graded core skills plus 7 contested lenses.

### For everyone

- **A changelog on the site.** A new [What's new](https://thinking-framework-skills.productonpurpose.com/changelog/whats-new/) page gives the curated highlights for each release, opening with a visual release timeline, and a full [Changelog](https://thinking-framework-skills.productonpurpose.com/changelog/full/) page carries the complete history. Both are generated from the source files, so they never drift.
- **More accurate docs.** The "Does this actually work?" trust page now reflects the full 63-skill catalog (the 56 evidence-graded core skills plus the 7 contested lenses, reported as separate cohorts). A new FAQ explains why famous-but-weak methods like SWOT and Five Whys now ship as contested lenses, and the evidence model now defines the compound grades (like M/P) you see across the catalog.
- **Eight diagrams that make the dense parts visual.** The blind eval harness (how "nothing grades itself"), the recipe handoff, the decision stack, the conformance gate, and the evidence-tier landscape are now diagrams, not just prose.

### For builders and contributors

- **Four new CI guards keep the docs correct as the library grows** (the conformance gate goes from 9 to 13 layers): broken or unrenderable mermaid diagrams, internal links that lean on a compatibility redirect, broken relative links in the repo docs, and release-version drift are now all caught automatically.
- **The machine-readable discovery surfaces are linked for builders**: `llms.txt`, `llms-full.txt`, `catalog.json`, and `evaluated.json`.

## v0.11.0

**Contested lenses: we now run the famous-but-weak frameworks, and tell you the truth about them.** The library is built on honest evidence grading, so for years it refused to ship famous methods the research does not support (SWOT, Five Whys, ACH, and friends) and instead published a why-not dossier. People kept asking for them by name. v0.11.0 adds a better answer than a flat "no": **56 evidence-graded core skills, plus 7 contested lenses we grade honestly and hand you caveat-first.**

### For everyone

- **Seven famous frameworks, run honestly.** SWOT, Five Whys, Eisenhower / MoSCoW / Pareto, a descriptively-named Cynefin sort, Reflective Equilibrium, Analysis of Competing Hypotheses, and QCA now run when you ask for them by name. Each one **leads with its weak evidence**, then either produces the artifact with the discipline it usually lacks (a SWOT that prunes, tags, and matches into options; a Five Whys that stops honestly when the problem is multi-cause) or, for the methods testing found actively harmful (ACH, QCA), warns you and routes you to a better-grounded move instead of reproducing the discredited artifact.
- **They never get in the way.** A contested lens is **explicit-request-only**: the Framework Advisor will never reach for one on a generic prompt. A trigger eval confirms it - 0 false-fires, every generic prompt routed to the stronger core skill.
- **Honest framing, not catalog padding.** The headline is still the 56 evidence-graded core skills. The 7 contested lenses are counted and reported as their own cohort, clearly marked, so "honest grading" stays honest.

### For contributors

- A new conformance-gate layer (`check-contested.mjs`, the 9th) makes "caveat-first" a **checked contract**, not an authoring style: the deficiency must lead the skill and every artifact, a branded lens must carry its trademark attribution, and tier X may now ship *only* as a contested lens.
- `Cynefin` ships under a descriptive name (`think-complexity-domain-sort`) to keep the trademark out of the invocation; the old `/library/cynefin/` URL redirects.

## v0.10.0

**Find it by example, and let agents find it at all.** A worked example for every framework, a cross-library Showcase that hands off to pm-skills, the agent-discovery index switched on, and the behavioral-eval numbers refreshed across the full 56-skill catalog. No new frameworks; the catalog stays 56.

### For everyone

- **A quick worked example for every framework.** The new [Samples](https://thinking-framework-skills.productonpurpose.com/samples/) shelf gives each of the 56 skills one compact, end-to-end example - a real situation, the prompt, and the full artifact - so you can scan the whole library by example. Example coverage is now 56 of 56.
- **A cross-library Showcase: tfs decides, pm-skills delivers.** Three companies (Storevine, Brainshelf, Workbench) each take one feature from a raw decision to a launch call, then hand the reasoning artifact off to the matching pm-skills delivery artifact - so you can follow one company across both libraries. See the "Browse by company" section of the [Showcase](https://thinking-framework-skills.productonpurpose.com/showcase/).
- **The trust page is current.** Both behavioral evals were re-run across all 56 skills (routing: 99% top-1, 0 false-fires across 673 cases; artifact quality: 99% of 389 checks, 53 of 56 skills perfect), and the [Does this actually work?](https://thinking-framework-skills.productonpurpose.com/start/does-this-work/) page now reflects the full catalog, not the earlier 47-skill run.

### For builders

- **The agent-discovery index is switched on.** v0.9.0 published a machine-readable catalog; this release makes it discoverable - `llms.txt` is now linked from `robots.txt` and every page, and a new `llms-full.txt` inlines the whole catalog (every component plus the 79 not-shipped methods) so an agent can ingest it in one fetch.
- **`red-team-light` re-graded P -> M (transferred).** Its core move - construct the strongest contrary case - is the well-studied "consider the opposite" debiasing technique (Lord, Lepper & Preston 1984; Mussweiler et al. 2000; Hirt & Markman 1995), so its grade rises a notch, with the honest caveats kept: group-dissent research does not transfer, and the evidence is human-subject, not AI-validated.

## v0.9.0

**Discoverable by agents: the library now publishes a machine-readable index other AI agents can read to find and route to the right thinking skill.**

This release makes the library legible to other software, not just people. An agent (or a crawler) can fetch a single index and learn every skill, what each produces, when to use it, and how to chain it - no scraping, no guessing. It also folds in the measurement loop and the example-coverage gate that landed after v0.8.0. No new frameworks; the catalog stays at 56.

### For everyone

- **An `llms.txt` index at the site root.** Following the [llmstxt.org](https://llmstxt.org) convention, the site now serves a clean, linked index of every skill, tool, and recipe, grouped by cognitive job, plus the key getting-started pages. Point an AI assistant at it and it can discover and route to the library on its own.
- **A "Was this page helpful?" prompt on every docs page.** A lightweight feedback widget (no tracking by default, no backend) that offers a one-click signal or a pre-filled GitHub issue, so the docs improve from real use.

### For builders

- **Two machine-readable catalogs.** `catalog.json` lists the 69 invokable components (56 skills + 4 tools + 9 recipes) with the fields an agent needs to route and chain - mechanism, when-to-use, the artifact each produces, evidence tier, recipe membership, likely companions, and a live URL. `evaluated.json` projects all 135 graded methods, so the 79 the library evaluated and chose not to ship are available in context, each linking to its dossier. Both are generated from the existing sources of truth and validated against the live route set, so every link resolves.
- **Drift-gated like everything else.** A new 8th conformance-gate layer regenerates the three artifacts and reds CI if the committed copies are stale, so the catalog can never silently fall behind the registry. The manifest diff for this release is version-only.
- **Example-coverage ratchet.** Every shipped skill must now have a worked example (a Showcase appearance or a sample) or be explicitly grandfathered; a new skill with no example reds the build.

## v0.8.0

**Learn by example: watch the frameworks work on real decisions, and see the numbers behind the claims.**

This release adds the part a newcomer most wants - proof. You can now watch real decisions worked end to end, see real prompts in the styles people actually type, and read the measured evidence that the library routes and produces what it promises. No new frameworks; the catalog stays at 56. This is a documentation and trust release.

### For everyone

- **A Showcase of real decisions, prompt to finished artifact.** Three people work hard problems start to finish: a founder deciding fast, an engineer making an architectural call, and a policy analyst deliberating on paper. Each page shows the exact prompt typed and the full artifact it produced - a ranked risk register, a weighted option matrix, an argument map, a stakeholder trade-off grid - so you can judge the quality before you run anything. Sixteen worked journeys, including full recipe chains and runs done entirely by hand.
- **"Does this actually work?" - we measured it.** A new page publishes the behavioral-eval results: the catalog routes the right framework for a situation 99% of the time with zero false-fires across 561 cases, and the artifacts meet their own quality bar on 99% of 315 checks. It also says plainly what the numbers do not prove. Most thinking-tool collections ask for faith; this one shows the scorecard.
- **A prompt gallery, so your messy prompt is fine.** Real prompts in three styles: a one-line casual ask, a structured block, or just describing the mess to the advisor. The lesson - a sparse prompt produces the same complete artifact as a polished one, because the framework does the structuring.
- **An operating guide.** "Using the frameworks" takes you from running one framework to chaining several like a power user.

### For builders

- **The example surfaces are hand-authored pages** wired into the existing Astro Starlight site; nothing about the install surface, the skills, or the manifests changed (the manifest diff is version-only).
- **The behavioral-eval harness is reproducible and runs without an API key** ([`scripts/eval/`](https://github.com/product-on-purpose/thinking-framework-skills/tree/main/scripts/eval)); every number on the new trust page traces to a committed JSON you can audit.
- **Catalog-count drift is now a hard CI failure.** The count gate (`scripts/check-counts.mjs`) was extended to the repo-facing docs and the README prose counts, closing the gap that let a stale "31 frameworks" linger in the getting-started doc for six releases.

## v0.7.1

**The Framework Library is now complete: every method we evaluated and chose not to ship has an honest, browsable page.**

- **+30 documented "no"s (the library now holds 75 dossiers).** The famous methods the library considered and did not ship as standalone skills - because they fold into something already shipped, carry a trademark or weak-evidence caveat, or do not survive on the merits - each now has a sourced page explaining the call. Among them: **SWOT**, **Five Whys**, **Cynefin**, **Wardley Mapping**, **Jobs-to-be-Done**, **Porter's Five Forces**, **Blue Ocean**, **OODA**, **MECE**, **Multi-Criteria Decision Analysis**, **Key Assumptions Check**, **Double-Crux**, **Devil's Advocacy**, **How Might We**, and more. "We considered it and said no, and here is exactly why" is now the rule, not the exception - documentation only, with no method's verdict changed.

## v0.7.0

**The library now measures its own behavior, and ships its largest catalog jump yet (now 56) with a new ethics family.**

- **+9 frameworks (now 56), including a new family: Ethics & Values Deliberation.** Three new methods take a moral trade-off as the input and reason to a defensible position across everyone affected: **Veil-of-Ignorance Reasoning** (decide as if you had an equal chance of being any affected party), the **Ethical Matrix** (grid the stakeholders against wellbeing, autonomy, and fairness), and **Speculative Harms & Anti-Goals** (assume your success and name who it harms). The other six: **Dialectical Bootstrapping** (improve an estimate by disagreeing with yourself and averaging), **Interval Calibration Check** (test whether your confidence intervals are really as wide as your certainty), **Consider the Unknowns** (weigh what you cannot see before you commit), **Process Tracing** (test rival causes of a single case by the diagnostic weight of each clue), **Argumentation Schemes** (name the argument pattern, then ask its standard critical questions), and **Interest-Based Negotiation** (the library's first method for a decision with a counterparty).
- **The library now measures its own behavior.** Two evals run across every skill: a **trigger eval** (does the right skill fire for a situation - 561 cases, zero false-fires, 99% top-1) and an **output eval** (does a skill, once run, produce an artifact that meets its own bar - 99% of checks passed). They are model-executed and reproducible. The four skills the output eval flagged were tightened so the evidence caveat now ships with the artifact by construction, and re-scored 100%.
- **Twenty new documented "no"s, including the famous personality tests.** The candidates that did not clear the bar are each published in the [Framework Library](https://product-on-purpose.github.io/thinking-framework-skills/library/) with their reasoning - among them honest, sourced "why we do not ship this" pages for **MBTI**, **CliftonStrengths**, **DISC**, the **Enneagram**, and **learning styles**, graded on what the psychometric evidence actually shows.
- **Honesty held at scale.** Of 30 candidates researched and adversarially re-checked, 9 became skills (a 70% fold/recipe/reject rate); independent research and verification agreed on all 30, with three grades knocked down to stop an adjacent claim's evidence from inflating the method's own. One new skill ships at an openly anecdotal grade, and says so on its face.

## v0.6.0

**Catalog expansion, phase 2: seven new methods (now 47), and the rest of the candidate field honestly resolved.**

- **+7 frameworks (now 47).** Four practitioner-grade: **Role-Storming** (generate ideas as someone else, to get past your own self-censorship), **Morphological Analysis** (lay a solution's choices out as a grid and recombine them), **Pairwise Comparison** (rank options head-to-head when you cannot score them on a scale), and **Minimax Regret** (choose under deep uncertainty by minimizing your worst-case regret). Three honest C-tier methods (conceptually strong, not yet study-backed): **Three Horizons**, **Causal Layered Analysis**, and **Contradiction / Tension Mapping**.
- **Two recipes.** **Kepner-Tregoe** and **PDCA / A3** ship as workflow chains of existing skills rather than as new methods, because that is honestly what they are.
- **Seventeen documented "no"s.** The candidates that did not clear the bar - folded into a method that already covers them, or rejected on the merits - are each published in the [Framework Library](https://product-on-purpose.github.io/thinking-framework-skills/library/) with their reasoning. The Library now holds 25 such dossiers, so "we considered it and said no" stays browsable.
- **Honesty held at scale.** Of 26 candidates researched and adversarially re-checked, only 7 became skills (a 73% fold/reject rate). Breadth never trumped the grade - the rejections are as much the product as the additions.

## v0.5.0

**Catalog expansion: six new thinking methods, a new family, and four documented "no"s you can actually read.**

- **+6 frameworks (now 40).** Three are problem-framing methods the research engine discovered, graded, and the library built end to end: **Contradiction Resolution** (dissolve a trade-off instead of splitting the difference), **Boundary Critique** (audit who a frame includes and excludes), and **Frame Creation** (reframe the problem by analogy). Three come from the latest shortlist: **Theory of Constraints** (find and exploit the single binding bottleneck), the **Expected-Value Decision Tree** (price the uncertainty and see what would flip the call), and **Scenario Planning** (stress-test a strategy against a set of divergent futures).
- **A new family: Strategy & Opportunity.** Scenario Planning opens the library's 11th cognitive-operation family.
- **Four honest "no"s, each with a full dossier.** Inversion and FMEA-lite fold into Premortem; a generic cognitive-bias checklist and the PR-FAQ decision memo are rejected on the merits. Every one is published in the [Framework Library](https://product-on-purpose.github.io/thinking-framework-skills/library/) with its sources and the reasoning, so "we considered it and said no" is browsable, not buried.
- **Honest grading, visibly enforced.** Two methods that arrived looking like "moderate evidence" were downgraded to "practitioner" once the research was read closely - the strong studies measured an adjacent claim, not the move itself. The library would rather under-claim than launder a grade.

## v0.4.0

**The Framework Library platform: a trustworthy catalog you can browse, plus tools that put it to work.**

- **A published Framework Library.** Every thinking method the library has evaluated now lives in one honest catalog, with per-method learning dossiers - what the evidence does and does not show, with graded sources - browsable by family on the site.
- **Tools, kept honestly separate from the methods.** The Framework Advisor, Top-3, and Random-Frameworks now live in their own [Tools](https://product-on-purpose.github.io/thinking-framework-skills/tools/) section: they help you choose or apply the frameworks rather than masquerading as graded methods, so they no longer carry an evidence badge a router has no business showing.
- **A research engine that grades honestly.** A new `think-research-framework` tool researches a candidate method, grades its evidence conservatively on a seven-tier model, checks it for overlap with what already ships, and proposes a catalog entry for review - it never auto-adds. It is how the catalog grows without diluting the honesty bar.
- **A more trustworthy advisor.** The advisor's gate for thin requests was rewritten and re-measured so it stops over-asking and never names an answer and then asks a clarifying question anyway. Its routing sub-grade stays an honest C (the C in its `M/C` grade).
- **Clearer evidence badges.** A method's library badge now shows its full grade (for example `S/M`) to match its dossier, instead of a single letter that could read as overstating the evidence.
- **Refreshed documentation** for readers and contributors alike: a new architecture overview, a repeatable release process, and a plain-language explainer of frameworks vs tools vs recipes.

## v0.3.0

**The advisor gets more trustworthy, plus a new reflection skill and recipe.**

- **The Framework Advisor now knows what NOT to recommend.** Each framework in the advisor's set now carries its own anti-triggers, when-not-to-use notes, and nearest-neighbor overlaps, so the advisor's "what to avoid, and use instead" guidance rests on real per-skill signal instead of improvisation. It is derived automatically from each skill's own pages, so it stays in sync.
- **The behavioral test cases are now enforced.** Every skill ships trigger / anti-trigger / output-check cases; a new validator runs in CI to guarantee each is well-formed and never names a framework that does not exist. The conformance gate also now runs cleanly from a git worktree.
- **+1 framework (now 35):** [Belief-Update Routine](https://product-on-purpose.github.io/thinking-framework-skills/frameworks/think-belief-update-routine/) - re-score your standing beliefs against new evidence on a cadence, with an explicit update size and a next-review trigger. Graded P, with its thin evidence stated plainly.
- **+1 recipe (now 6):** an idea-quality audit that scores a batch of ideas, then pressure-tests the strongest few.

## v0.2.1

**Docs-site link and route integrity, and the family site-standard convergence.** A maintenance release: no catalog changes, but the live site is now guarded and a batch of pre-existing broken links is fixed.

- **43 broken links fixed.** A new build-aware link checker found 43 internal links that were silently 404ing on the live site (most from a single generator bug on the bibliography page) - all fixed, and now guarded so they cannot come back.
- **The docs site is link- and route-guarded in CI.** Every pull request and every deploy runs a rendered-link check (including `#anchors`) and a route-parity check against a committed route manifest, so a browser-broken internal link or a silently dropped page fails the build (family Astro site standard, clause 14.11).
- **"Edit" links on generated pages resolve.** Each generated page now points its Edit link at its true source (a framework page to its skill's `SKILL.md`) instead of a gitignored build path that 404s.
- **Site-standard convergence.** The docs site CI/deploy aligned to the Product on Purpose family Astro standard: the GitHub Pages artifact flow, `.nvmrc`-pinned Node across every job, a single-sourced base path, and no per-file config sidecars.

## v0.2.0

**Three new skills and a recipe, a more visual docs site, and a self-validating repo.**

- **+3 frameworks (now 34):** [Concept Mapping](https://product-on-purpose.github.io/thinking-framework-skills/frameworks/think-concept-mapping/), [Causal Loop Diagrams](https://product-on-purpose.github.io/thinking-framework-skills/frameworks/think-causal-loop-diagrams/), and [Fermi Estimation](https://product-on-purpose.github.io/thinking-framework-skills/frameworks/think-fermi-estimation/) - each graded M/P with an honest transferred-evidence flag, each clear about which existing skill to use instead. They were vetted against the catalog first; three other candidates were rejected for overlapping shipped skills.
- **+1 recipe (now 5):** a first-principles recipe that chains decomposition and assumption-stripping (the honest home for a move with no separable mechanism of its own).
- **A more visual docs site:** the README and the all-frameworks map are now legible (no more squished horizontal diagrams); six hard-to-grasp methods gained beginner concept diagrams (a frequency tree for Bayesian reasoning, inside/outside view for reference-class forecasting, example feedback loops, and more); getting-started and how-to-read-a-page are now interactive.
- **A self-validating repo:** every pull request now runs the agent-skills-toolkit conformance gate in CI, and the repo ships a generated `INDEX.md` and these release notes (the Gold-tier hardening).

## v0.1.0

**First public release.** An evidence-graded library of 31 agent-executable thinking-method skills plus 4 composable recipes.

- Every skill is reduced to its working mechanism, graded honestly on how strong its evidence is (S/M/P/V/A/C/X), and produces a concrete artifact rather than prose.
- The [Framework Advisor](https://product-on-purpose.github.io/thinking-framework-skills/frameworks/think-framework-advisor/) is the front door: describe a situation, get a prioritized Thinking Plan.
- A full Astro Starlight docs site with per-framework pages, learning tracks, five exploration lenses, an interactive chooser, and a graded bibliography.
- Installable via the Product on Purpose marketplace: `/plugin install thinking-framework-skills@product-on-purpose`. Apache-2.0.
