// =============================================================================
// score-lib.mjs - pure scoring of behavioral eval runs.
//
// what-it-is:   the scoring core shared by both behavioral evals (trigger routing and
//               output quality).
// what-it-does: exports scoreTrigger (joins routed picks against the trigger/anti-case
//               answer key from extract-cases.mjs) and scoreOutput (aggregates per-skill
//               judge results from output.workflow.mjs), each rendering a markdown
//               scorecard plus a companion JSON summary. When the answer key carries the
//               maintainer's `none` split (a `noneMeaning` on a case, from
//               scripts/eval/none-split.json), scoreTrigger also scores those cases; with no
//               such case its output is byte-identical to what it was before the split existed.
// why:          both functions are a pure function of their input (no fs, no randomness) -
//               the eval's non-determinism lives in PRODUCING the routed/results inputs,
//               not in scoring them - so factoring scoring out here is what makes a
//               golden-file regression test possible and keeps score.mjs, score-output.mjs,
//               and finalize.mjs from re-implementing the same math three ways.
// used-by:      scripts/eval/finalize.mjs; scripts/eval/reconstruct-contested-output.mjs;
//               scripts/eval/score-output.mjs; scripts/eval/score.mjs;
//               tests/score-lib.test.mjs
//
// See scripts/eval/README.md for the full harness flow.
// =============================================================================

/**
 * Format a pass ratio as a percentage that NEVER overstates.
 *
 * `100%` is reserved for n === d. Anything short of that FLOORS to one decimal, so 399/400 reads
 * 99.7% and never 100%.
 *
 * This existed as `(100*n/d).toFixed(0)` in two places and rounded any ratio at or above 99.5% up
 * to a flat `100%`. It put "Overall: 100% of checks passed (428/429)" into the committed
 * 2026-06-25 output scorecard and "Anti no-false-fire: 100% (399/400)" into the 2026-09-10
 * skill-selection scorecard - and from the first of those, onto the public trust page, where it
 * read "100% of checks passed" two cards above the card admitting the miss. That is the one
 * rounding direction a library whose entire pitch is honest measurement cannot take, and a
 * generator that takes it will re-introduce the claim on every future run.
 *
 * Floor rather than round, deliberately: for a pass rate, rounding down understates and rounding
 * up overstates, and only one of those is a lie in the direction that matters here.
 */
export function formatPct(n, d) {
  const floored = flooredPct(n, d);
  if (floored === null) return 'n/a';
  // Drop a trailing `.0` so a clean ratio still reads `75%` rather than `75.0%`. The decimal
  // appears exactly when there is one to report, which is also the only case where dropping it
  // could have overstated.
  return Number.isInteger(floored) ? `${floored}%` : `${floored.toFixed(1)}%`;
}

/**
 * The number behind formatPct: a pass ratio as a percentage floored to one decimal, or null when
 * there is no denominator. The scorecard .json files store this number, so the .json and the .md
 * always agree and neither can show more than the counts support.
 *
 * Until 2026-12-12 the .json used `+(100*n/d).toFixed(1)`, which rounds: on 2026-11-30 a framework
 * figure read 97.2 in the .md and 97.3 in the .json. The maintainer decided on 2026-12-12 that both
 * files floor (docs/internal/backlog.md, the rounding item). Committed scorecards are not rewritten.
 *
 * `1000 * n / d` is computed before the floor, rather than `(100 * n / d) * 10`, so that a ratio
 * whose tenth-of-a-percent value is a whole number divides exactly and cannot floor one step low
 * through a floating-point remainder.
 */
export function flooredPct(n, d) {
  if (!d) return null;
  if (n === d) return 100;
  return Math.floor((1000 * n) / d) / 10;
}

export function scoreTrigger(cases, routedRaw, opts = {}) {
  // `gate` cases are excluded from scoring in BOTH directions: the authoring skill is the
  // right tool, only its behavior differs (e.g. ask one clarifying question), which is an
  // OUTPUT contract a routing eval cannot judge. Counting one as an anti-case would report
  // correct behavior as a false fire. The caller reports how many were excluded.
  const scored = (cases || []).filter((c) => c.type !== 'gate');
  const routes = routedRaw.routes || routedRaw;
  const byId = new Map(routes.map((r) => [r.id, r]));
  const per = {};
  const ensure = (s) => (per[s] ||= { trig: 0, trigHit: 0, trigSoft: 0, anti: 0, antiNoFire: 0, antiNamed: 0, antiNamedHit: 0, antiNone: 0, antiNoneDeclined: 0, miss: [], fire: [], noneOther: [] });
  let unrouted = 0;
  const unroutedIds = [];
  // `anySplit` turns on only when a case carries the maintainer's none-split classification. While
  // it is false, no new key or line is emitted, so an unsplit run scores byte-identically to before.
  let anySplit = false;
  const isSplit = (c) => c.noneMeaning === 'no-tool' || ((c.noneMeaning === 'category' || c.noneMeaning === 'either') && Array.isArray(c.noneAccept) && c.noneAccept.length > 0);
  for (const c of scored) {
    const r = byId.get(c.id);
    // A case with no route counts in no figure and no denominator: with nothing routed, an anti case
    // would otherwise score a correct no-fire (top1 undefined is not its source). A row whose top1 is
    // missing or empty is no answer either, so it is unrouted too. The case is counted and listed so
    // the exclusion is visible. The 2026-11-30 selection figure read 421/422 on the old rule.
    // The skill's row is created only after this check, so a skill whose every case is unrouted is
    // not reported as measured.
    if (!r || typeof r.top1 !== 'string' || r.top1 === '') { unrouted++; unroutedIds.push(c.id); continue; }
    const top1 = r.top1;
    const top3 = r.top3 || [];
    const p = ensure(c.source);
    if (c.type === 'trigger') {
      p.trig++;
      if (top1 === c.expected) p.trigHit++;
      else p.miss.push({ kind: 'trigger', id: c.id, want: c.expected, got: top1 ?? '(unrouted)', prompt: c.prompt.slice(0, 72) });
      if (top3.includes(c.expected)) p.trigSoft++;
    } else {
      p.anti++;
      const noFire = top1 !== c.source;
      if (noFire) p.antiNoFire++; else p.fire.push({ id: c.id, got: top1, prompt: c.prompt.slice(0, 72) });
      // `none` here means the bullet names no tool with a think- slug. It does NOT mean that no tool
      // should fire: bullets read "(decision)" or "(risk over time)", and on the 2026-11-04 control a
      // router picked another tool on 99 of 243 such cases, many of them correct redirects. So these
      // picks are neither right nor wrong, and no figure counts them. They are listed because a list
      // compared between runs shows where a router's choice moved when no figure did (c476, C2-4).
      if (c.expected === 'none') {
        p.antiNone++;
        if (top1 === 'none') p.antiNoneDeclined++;
        // A case the maintainer classified in none-split.json is scored below, so it leaves the
        // other-tool list: that list holds only the picks no figure counts.
        else if (r && noFire && !isSplit(c)) p.noneOther.push({ id: c.id, got: top1, prompt: c.prompt.slice(0, 72) });
        if (c.noneMeaning === 'no-tool') {
          anySplit = true;
          p.noneNoTool = (p.noneNoTool || 0) + 1;
          if (top1 === 'none') p.noneNoToolHit = (p.noneNoToolHit || 0) + 1;
          else (p.noneNoToolMiss ||= []).push({ id: c.id, got: top1 ?? '(unrouted)', prompt: c.prompt.slice(0, 72) });
        } else if (c.noneMeaning === 'either' && isSplit(c)) {
          // Declining and an accepted pick are both right. Scored in its own bucket, never merged
          // into the no-tool or category figures.
          anySplit = true;
          p.noneEither = (p.noneEither || 0) + 1;
          if (top1 === 'none' || c.noneAccept.includes(top1)) p.noneEitherHit = (p.noneEitherHit || 0) + 1;
          else (p.noneEitherMiss ||= []).push({ id: c.id, want: `none or ${c.noneAccept.join(' or ')}`, got: top1 ?? '(unrouted)', prompt: c.prompt.slice(0, 72) });
        } else if (isSplit(c)) {
          anySplit = true;
          p.noneCategory = (p.noneCategory || 0) + 1;
          if (c.noneAccept.includes(top1)) p.noneCategoryHit = (p.noneCategoryHit || 0) + 1;
          else (p.noneCategoryMiss ||= []).push({ id: c.id, want: c.noneAccept.join(' or '), got: top1 ?? '(unrouted)', prompt: c.prompt.slice(0, 72) });
        }
      }
      if (c.expected !== 'none') {
        p.antiNamed++;
        // `accept` exists only on a key the maintainer widened ("also accept think-x" in the
        // bullet; see resolveAccepted in selection-lib.mjs); otherwise the single expected slug.
        const accept = Array.isArray(c.accept) && c.accept.length ? c.accept : [c.expected];
        if (accept.includes(top1)) p.antiNamedHit++;
        else p.miss.push({ kind: noFire ? 'anti-soft' : 'anti-fire', id: c.id, want: accept.join(' or '), got: top1 ?? '(unrouted)', prompt: c.prompt.slice(0, 72) });
      }
    }
  }
  const skills = Object.keys(per).sort();
  const sum = (k) => skills.reduce((a, s) => a + per[s][k], 0);
  const tTrig = sum('trig'), tTrigHit = sum('trigHit'), tTrigSoft = sum('trigSoft');
  const tAnti = sum('anti'), tNoFire = sum('antiNoFire'), tNamed = sum('antiNamed'), tNamedHit = sum('antiNamedHit');
  const tNone = sum('antiNone'), tNoneDeclined = sum('antiNoneDeclined');
  const tNoneOther = skills.reduce((a, s) => a + per[s].noneOther.length, 0);
  const pct = formatPct;
  // Either text and keys appear only when at least one case carries the either meaning, so a split
  // without one stays byte-identical to the two-reading output.
  const anyEither = skills.some((s) => per[s].noneEither);
  if (anySplit) {
    for (const s of skills) {
      const p = per[s];
      for (const k of ['noneNoTool', 'noneNoToolHit', 'noneCategory', 'noneCategoryHit']) p[k] ||= 0;
      p.noneNoToolMiss ||= [];
      p.noneCategoryMiss ||= [];
      if (anyEither) {
        for (const k of ['noneEither', 'noneEitherHit']) p[k] ||= 0;
        p.noneEitherMiss ||= [];
      }
    }
  }
  const splitPath = opts.noneSplitPath || 'scripts/eval/none-split.json';
  const splitDraft = splitPath === 'scripts/eval/none-split.json' ? '' : ' (not the committed file)';
  const splitWho = splitDraft ? 'classified' : 'the maintainer classified';
  const tNoTool = anySplit ? sum('noneNoTool') : 0, tNoToolHit = anySplit ? sum('noneNoToolHit') : 0;
  const tCat = anySplit ? sum('noneCategory') : 0, tCatHit = anySplit ? sum('noneCategoryHit') : 0;
  const tEither = anyEither ? sum('noneEither') : 0, tEitherHit = anyEither ? sum('noneEitherHit') : 0;

  let md = `# ${opts.title || 'Trigger eval'} scorecard\n\n`;
  md += `Cases: ${scored.length} (${tTrig} trigger, ${tAnti} anti; ${tNamed} of the anti cases name a specific alternative) across ${skills.length} skills. Unrouted: ${unrouted}.\n\n`;
  if (unrouted) md += `Unrouted cases (${unroutedIds.join(', ')}) are excluded from every figure and denominator below.\n\n`;
  md += `- **Trigger accuracy (top1): ${pct(tTrigHit, tTrig)}** (${tTrigHit}/${tTrig}); soft (in top3): ${pct(tTrigSoft, tTrig)}.\n`;
  md += `- **Anti no-false-fire: ${pct(tNoFire, tAnti)}** (${tNoFire}/${tAnti}) - the skill did NOT grab a wrong-tool / no-tool situation. This is the metric that matters.\n`;
  md += `- Anti right-alternative: ${pct(tNamedHit, tNamed)} (${tNamedHit}/${tNamed}) - of the anti cases naming a specific alternative, how many routed there (the rest mostly answered "none" on a genuinely trivial prompt, still not a false-fire).\n`;
  md += `- Anti cases with no named alternative: ${tNone}. The router declined ${tNoneDeclined} and picked another tool on ${tNoneOther}${anySplit ? ' unclassified ones' : ''}. The key names no right answer for these, so neither outcome is scored.\n`;
  if (anySplit) {
    md += `- Of those, ${splitWho} ${tNoTool + tCat + tEither} in \`${splitPath}\`${splitDraft} (a classification, not derived from the bullets). **No-tool cases: the router declined ${pct(tNoToolHit, tNoTool)}** (${tNoToolHit}/${tNoTool}). **Category cases: the router picked an accepted tool ${pct(tCatHit, tCat)}** (${tCatHit}/${tCat}).${anyEither ? ` **Decline-or-category cases: the router declined or picked an accepted tool ${pct(tEitherHit, tEither)}** (${tEitherHit}/${tEither}).` : ''} These cases are scored, so the other-tool picks below cover only the unclassified ones, which is why that count is lower.\n`;
  }
  md += `\n`;
  md += `| Skill | trigger top1 | top3 | anti no-fire | anti right-alt |\n|---|---|---|---|---|\n`;
  for (const s of skills) {
    const p = per[s];
    md += `| ${s} | ${pct(p.trigHit, p.trig)} (${p.trigHit}/${p.trig}) | ${pct(p.trigSoft, p.trig)} | ${pct(p.antiNoFire, p.anti)} | ${p.antiNamed ? pct(p.antiNamedHit, p.antiNamed) + ' (' + p.antiNamedHit + '/' + p.antiNamed + ')' : 'n/a'} |\n`;
  }
  const fires = skills.flatMap((s) => per[s].fire.map((f) => ({ s, ...f })));
  md += `\n## False-fires (a skill grabbed a wrong-tool situation - the real failure mode): ${fires.length}\n\n`;
  for (const f of fires) md += `- **${f.s}** grabbed \`${f.id}\` (got \`${f.got}\`) - "${f.prompt}"\n`;
  if (!fires.length) md += `_None. No skill triggered on a situation meant for another tool or no tool._\n`;
  const noneOther = skills.flatMap((s) => per[s].noneOther.map((w) => ({ s, ...w })));
  md += `\n## ${anySplit ? 'Unclassified other-tool' : 'Other-tool'} picks on anti cases with no named alternative: ${tNoneOther}\n\n`;
  md += `These are not misses. \`none\` in the key means the case names no tool with a \`think-\` slug, not that no tool should fire, so many of these picks are correct redirects. No figure above counts them. Compare this list between runs to see where a router's choice moved.\n\n`;
  for (const w of noneOther) md += `- \`${w.id}\` (authored by **${w.s}**) got \`${w.got}\` - "${w.prompt}"\n`;
  if (!noneOther.length) md += anySplit
    ? `_None. Every unclassified case was declined, left unrouted or taken by its authoring skill._\n`
    : `_None. Every such case was declined, left unrouted or taken by its authoring skill._\n`;
  if (anySplit) {
    md += `\n## Classified \`none\` cases the router missed (no-tool: ${tNoTool - tNoToolHit}, category: ${tCat - tCatHit}${anyEither ? `, either: ${tEither - tEitherHit}` : ''})\n\n`;
    md += `The split is ${splitDraft ? 'a classification' : "the maintainer's classification"}, kept in \`${splitPath}\`${splitDraft}. A no-tool miss means the router picked a tool where it should have declined. A category miss means it picked a tool outside the accepted list.${anyEither ? ' An either miss means it picked a tool outside the accepted list when declining was also right.' : ''}\n\n`;
    for (const s of skills) {
      for (const m of per[s].noneNoToolMiss) md += `- (no-tool) **${s}** \`${m.id}\` got \`${m.got}\` - "${m.prompt}"\n`;
      for (const m of per[s].noneCategoryMiss) md += `- (category) **${s}** \`${m.id}\` want \`${m.want}\`, got \`${m.got}\` - "${m.prompt}"\n`;
      if (anyEither) for (const m of per[s].noneEitherMiss) md += `- (either) **${s}** \`${m.id}\` want \`${m.want}\`, got \`${m.got}\` - "${m.prompt}"\n`;
    }
    if (tNoTool === tNoToolHit && tCat === tCatHit && tEither === tEitherHit) md += `_None. Every classified case went where the maintainer said._\n`;
  }
  md += `\n## Other misses (trigger top1 wrong, or anti routed to "none"/another instead of the named alternative)\n\n`;
  for (const s of skills) {
    const ms = per[s].miss.filter((m) => m.kind !== 'anti-fire');
    if (!ms.length) continue;
    md += `**${s}**\n`;
    for (const m of ms) md += `- (${m.kind}) want \`${m.want}\`, got \`${m.got}\` - "${m.prompt}"\n`;
    md += `\n`;
  }

  const json = {
    generated: opts.generated || 'TRIGGER eval', cases: scored.length,
    totals: { trigger: tTrig, anti: tAnti, antiNamed: tNamed, unrouted,
      triggerTop1: tTrigHit, triggerTop3: tTrigSoft, antiNoFire: tNoFire, antiRightAlt: tNamedHit,
      triggerTop1Pct: flooredPct(tTrigHit, tTrig),
      antiNoFirePct: flooredPct(tNoFire, tAnti),
      antiRightAltPct: flooredPct(tNamedHit, tNamed),
      falseFires: fires.length,
      antiNone: tNone, antiNoneDeclined: tNoneDeclined, antiNoneOtherPick: tNoneOther,
      ...(anySplit ? { noneNoTool: tNoTool, noneNoToolHit: tNoToolHit, noneCategory: tCat, noneCategoryHit: tCatHit, ...(anyEither ? { noneEither: tEither, noneEitherHit: tEitherHit } : {}) } : {}) },
    perSkill: Object.fromEntries(skills.map((s) => [s, per[s]])),
  };
  if (unrouted) json.totals.unroutedIds = unroutedIds;
  if (opts.provenance) json.provenance = opts.provenance;
  return { md, json };
}

export function scoreOutput(rawResults, opts = {}) {
  const results = (rawResults.results || rawResults).slice().sort((a, b) => a.skill.localeCompare(b.skill));
  const tPassed = results.reduce((a, r) => a + r.passed, 0);
  const tTotal = results.reduce((a, r) => a + r.total, 0);
  const perfect = results.filter((r) => r.passed === r.total).length;
  const pct = formatPct;

  let md = `# Output eval scorecard\n\n`;
  md += `Skills evaluated: ${results.length}. Output checks: ${tTotal}.\n\n`;
  md += `**Overall: ${pct(tPassed, tTotal)} of checks passed** (${tPassed}/${tTotal}). Skills passing every check: ${perfect}/${results.length}.\n\n`;
  md += `| Skill | checks passed | artifact chars |\n|---|---|---|\n`;
  for (const r of results) md += `| ${r.skill} | ${pct(r.passed, r.total)} (${r.passed}/${r.total}) | ${r.artifactChars ?? '?'} |\n`;
  const fails = results.flatMap((r) => (r.perCheck || []).filter((c) => !c.pass).map((c) => ({ skill: r.skill, ...c })));
  md += `\n## Failed checks (${fails.length})\n\n`;
  if (!fails.length) md += `_None. Every artifact satisfied every one of its skill's output checks._\n`;
  for (const r of results) {
    const fs = (r.perCheck || []).filter((c) => !c.pass);
    if (!fs.length) continue;
    md += `**${r.skill}** (${r.passed}/${r.total})\n`;
    for (const c of fs) md += `- FAIL: "${c.check.slice(0, 90)}" - ${c.reason}\n`;
    md += `\n`;
  }

  const json = {
    generated: 'OUTPUT eval', skills: results.length,
    totals: { checks: tTotal, passed: tPassed, passPct: flooredPct(tPassed, tTotal), perfectSkills: perfect, failedChecks: fails.length },
    // artifactChars is carried through deliberately. The harness measures it on every run and the
    // .md has always printed it, but the .json dropped it - so the one machine-readable record of
    // how big each skill's deliverable actually is existed only as a rendered table. It is the
    // signal the subagent-suitability question needs (a subagent earns its keep when the caller
    // wants the deliverable without the derivation), and a measurement taken and then discarded is
    // the cheapest kind of waste.
    perSkill: Object.fromEntries(results.map((r) => [r.skill, {
      passed: r.passed,
      total: r.total,
      ...(r.artifactChars == null ? {} : { artifactChars: r.artifactChars }),
      fails: (r.perCheck || []).filter((c) => !c.pass).map((c) => c.check),
    }])),
  };
  if (opts.provenance) json.provenance = opts.provenance;
  return { md, json };
}
