// =============================================================================
// fold-lineage-lib.mjs - the fold lineage panel, as a pure lib.
//
// what-it-is:   the transform from the registry's fold rows to the panel on each shipped skill's
//               site page that lists the evaluated methods folded into that skill.
// what-it-does: groupFolds(rows, opts) -> Map of target slug to its fold rows, sorted by name.
//               renderFoldPanel(rows, opts) -> one markdown section ('' for none), whose HTML
//               block holds no blank line. foldPanels(rows, opts) -> both, keyed by skill name.
// why:          a famous method that is missing from the skill list reads as a gap in the
//               catalog. The registry records that the library evaluated it and folded it into
//               a shipped skill, and each fold row's library page already says "Use instead".
//               The panel shows the same fact from the other direction, on the skill's page.
// used-by:      scripts/gen-site.mjs (framework skill pages); tests/fold-lineage-lib.test.mjs
//
// The grouping throws rather than guessing, and it names the row. A fold row with no foldInto, a
// foldInto that is not a shipped skill with a page, and a fold row with no dossier page all fail
// the site build, because the panel would otherwise drop a row or print a link that does not
// resolve.
// =============================================================================

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sentence = (s) => {
  const t = String(s || '').trim().replace(/^[a-z]/, (c) => c.toUpperCase());
  return /[.!?]$/.test(t) ? t : `${t}.`;
};

/**
 * Group the registry's fold rows by the shipped skill each one folds into.
 *
 * A row is listed only when its status is `fold`. Every such row must name a `foldInto` that is a
 * shipped registry row with a skill page, and it must have a dossier page to link to. The dossier
 * rule is the one gen-site.mjs uses to write a Framework Library page: `dossierPath` is set, is not
 * `pending`, and names a file on disk.
 *
 * @param {object[]} rows  registry.frameworks
 * @param {{ isSkillPage: (name: string) => boolean, dossierExists: (path: string) => boolean }} opts
 * @returns {Map<string, object[]>} target slug -> its fold rows, sorted by name
 */
export function groupFolds(rows, { isSkillPage, dossierExists }) {
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const groups = new Map();
  for (const r of rows) {
    if (r.status !== 'fold') continue;
    if (!r.foldInto) throw new Error(`fold lineage: the fold row "${r.slug}" names no foldInto.`);
    const target = bySlug.get(r.foldInto);
    if (!target || target.status !== 'shipped') {
      throw new Error(`fold lineage: the fold row "${r.slug}" folds into "${r.foldInto}", which is not a shipped registry row.`);
    }
    if (!isSkillPage(`think-${r.foldInto}`)) {
      throw new Error(`fold lineage: the fold row "${r.slug}" folds into "${r.foldInto}", which has no skill page on this site.`);
    }
    if (!r.dossierPath || r.dossierPath === 'pending' || !dossierExists(r.dossierPath)) {
      throw new Error(`fold lineage: the fold row "${r.slug}" has no Framework Library page to link to (dossierPath ${JSON.stringify(r.dossierPath ?? null)}). Every folded method links to its dossier.`);
    }
    if (!groups.has(r.foldInto)) groups.set(r.foldInto, []);
    groups.get(r.foldInto).push(r);
  }
  for (const list of groups.values()) list.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
  return groups;
}

/**
 * Render one skill's fold rows as a markdown section: a heading, then one HTML block.
 *
 * The block holds no blank line, because a blank line ends a raw HTML block in markdown and the
 * rest would be parsed as text. It needs no script: it is a list. The list is styled without
 * markers, and some screen readers drop list semantics for such a list, so the `<ul>` states
 * `role="list"`. The badge beside a name is the folded method's own grade, and the lead says so.
 *
 * @param {object[]} rows  one skill's fold rows, from groupFolds
 * @param {{ badge: (tier: string) => string, trademark: (row: object) => string }} opts
 * @returns {string} the section, or '' when the skill has no fold rows
 */
export function renderFoldPanel(rows, { badge, trademark }) {
  if (!rows?.length) return '';
  const one = rows.length === 1;
  // "Folded" and "Use instead" are the words of the fold row's own library page, so the two
  // directions of the link agree. "May not run every part" keeps the panel from claiming more
  // than a fold row says: some dossiers name parts of a method that this skill does not run.
  const lead = one
    ? [
      'The library evaluated this method and folded it into this skill instead of shipping it as a skill of its own.',
      'A fold is a result of the evaluation, not a gap in the catalog.',
      'The method\'s dossier names this skill under "Use instead" and says why the method was folded here.',
      'This skill may not run every part of the folded method.',
      'The grade beside the name is the method\'s own evidence grade, not this skill\'s.',
    ]
    : [
      `The library evaluated these ${rows.length} methods and folded each one into this skill instead of shipping it as a skill of its own.`,
      'A fold is a result of the evaluation, not a gap in the catalog.',
      'Each method\'s dossier names this skill under "Use instead" and says why the method was folded here.',
      'This skill may not run every part of a folded method.',
      'The grade beside each name is that method\'s own evidence grade, not this skill\'s.',
    ];
  const out = ['<div class="fold-lineage not-content">', `<p class="fold-lineage-lead">${escHtml(lead.join(' '))}</p>`, '<ul class="fold-lineage-list" role="list">'];
  for (const r of rows) {
    const tier = badge(r.tier);
    if (!tier) throw new Error(`fold lineage: the fold row "${r.slug}" has no evidence tier.`);
    const tm = r.branded ? `<span class="fold-lineage-tm">${escHtml(trademark(r))}</span>` : '';
    out.push(
      `<li class="fold-lineage-item"><a class="fold-lineage-name" href="../../library/${escHtml(r.slug)}/">${escHtml(r.name)}</a> ${tier}` +
      `<span class="fold-lineage-line">${escHtml(sentence(r.oneLine))}</span>${tm}</li>`,
    );
  }
  out.push('</ul>', '</div>');
  return `## Folded into this skill\n\n${out.join('\n')}`;
}

/**
 * Build every skill's panel once, before any page is written, so a bad fold row fails the build
 * whether or not its target is ever visited.
 *
 * @param {object[]} rows  registry.frameworks
 * @param {object} opts    the options of groupFolds and renderFoldPanel together
 * @returns {Map<string, string>} `think-<slug>` -> its panel section; a skill with no folds is absent
 */
export function foldPanels(rows, opts) {
  const out = new Map();
  for (const [slug, list] of groupFolds(rows, opts)) out.set(`think-${slug}`, renderFoldPanel(list, opts));
  return out;
}
