// =============================================================================
// method-label-lib.mjs - the method label at the top of each framework page, as a pure lib.
//
// what-it-is:   the transform from one framework skill's own files to the fixed-format label on
//               its site page: five rows in one order with one wording for every skill (Evidence,
//               What the evidence supports, Produces, Use when, Do not use when).
// what-it-does: useWhenClause(description), confidenceLine(dossier) and whenNotToUse(skillBody)
//               read the three pieces of authored text. buildLabel(input) fills the five rows or
//               throws, naming the skill. renderLabel(label, opts) -> one HTML block with no blank
//               line in it.
// why:          decision D5 of the 2026-12-12 visual brainstorm. A pharmacy label gives "do not use
//               when" the same weight as "use for", and the page's old "Quick facts" card showed
//               when to use a skill but not when to avoid it. Every row is read from text that
//               already exists, so the label cannot say something the skill does not, and a
//               caveat always sits beside the grade.
// used-by:      scripts/gen-site.mjs (framework pages, and useWhenParts for the chooser data);
//               tests/method-label-lib.test.mjs
//
// The readers throw rather than guess. A skill with no "Use when" clause, no dossier Confidence
// line, no artifact, or a "When NOT to Use" section that holds anything but whole top-level bullets
// fails the site build, because a label with a silent gap would drop a caveat without saying so.
// =============================================================================

import { inlineMd } from './relay-lib.mjs';

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => s.replace(/^[a-z]/, (c) => c.toUpperCase());

/**
 * Inline markdown to HTML for label text, through relay-lib's inlineMd. One difference: bold or
 * emphasis may wrap a code span here ("**... go to `think-issue-tree`.**" in a "When NOT to Use"
 * bullet). inlineMd splits on code spans before it reads bold, so it would print the asterisks.
 * Code spans are held out as placeholders while bold and emphasis are read, then put back.
 */
export function labelMd(text, hrefFor = () => null) {
  const codes = [];
  const held = String(text || '').replace(/`[^`]+`/g, (m) => { codes.push(m); return `\u0000${codes.length - 1}\u0000`; });
  return inlineMd(held, hrefFor).replace(/\u0000(\d+)\u0000/g, (_, i) => inlineMd(codes[Number(i)], hrefFor));
}

/** The id Starlight gives the "## When NOT to Use" heading, which the label links to. */
export const WHEN_NOT_ANCHOR = 'when-not-to-use';

/** The label shows this many "When NOT to Use" bullets in full, then counts the rest. */
export const DEFAULT_SHOWN = 3;

/**
 * The "Use when" clause of a skill's description, without the words the row heading already says.
 *
 * "Use when X" becomes "X". A contested lens says "Use only when X", and that becomes "Only when
 * X": the word "only" is the restriction, so it stays. Everything after the clause stays too,
 * including any "Not for ..." sentence. Returns null when the description has neither form.
 */
export function useWhenClause(description) {
  const p = useWhenParts(description);
  if (!p) return null;
  return cap(p.only ? `only when ${p.rest}` : p.rest);
}

/**
 * The same clause in two parts, for a reader that prints its own lead words (the chooser prints
 * "Use when ..." in a sentence, where the label prints a row heading).
 *
 * `only` is true when the description says "Use only when", which is how a contested lens states
 * its restriction, so no reader may drop it. `rest` is everything after the clause, as authored.
 * Returns null when the description has neither form, or when nothing follows the clause. A
 * lower-case "use when" inside a sentence is not the clause.
 */
export function useWhenParts(description) {
  const d = String(description || '');
  const m = d.match(/\bUse (only )?when\b\s*/);
  if (!m) return null;
  const rest = d.slice(m.index + m[0].length).trim();
  if (!rest) return null;
  return { only: Boolean(m[1]), rest };
}

/**
 * The dossier's own "Confidence" line, from the header table at the top of `evidence/dossier.md`
 * (`| **Confidence** | ... |`). It is the dossier's one-line answer to "what does the evidence
 * support, and where does it stop?", so it is shown verbatim. Returns null when there is none.
 */
export function confidenceLine(dossierMd) {
  const m = String(dossierMd || '').match(/^\|\s*\*\*Confidence\*\*\s*\|\s*(.+?)\s*\|\s*$/m);
  return m && m[1].trim() ? m[1].trim() : null;
}

/**
 * The bullets of the skill's "## When NOT to Use" section, each as its own markdown text.
 *
 * Only whole top-level bullets are read. A wrapped bullet's continuation lines join it. Anything
 * else in the section (a paragraph, a nested list) throws, because the label shows whole bullets
 * and would otherwise drop that text without saying so. Returns null when there is no section.
 */
export function whenNotToUse(skillBody) {
  const lines = String(skillBody || '').split(/\r?\n/);
  const start = lines.findIndex((l) => /^##\s+When NOT to Use\s*$/.test(l));
  if (start === -1) return null;
  const bullets = [];
  let open = false; // the previous line belongs to a bullet, so a lazy continuation joins it
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (/^#{1,2}\s/.test(line)) break;
    if (!line.trim()) { open = false; continue; }
    const top = line.match(/^[-*]\s+(.*\S)\s*$/);
    if (top) { bullets.push(top[1]); open = true; continue; }
    if (/^\s+[-*+]\s/.test(line) || /^\s*\d+[.)]\s/.test(line)) {
      throw new Error(`"When NOT to Use" holds a nested or numbered list at "${line.trim().slice(0, 50)}". The label shows whole top-level bullets only.`);
    }
    // A subheading, quote, fence, HTML block or rule starts a new block in markdown rather than
    // continuing a bullet, so it is text the label would drop.
    if (/^\s{0,3}(#{3,6}\s|>|```|~~~|<|(?:-\s*){3,}$|(?:\*\s*){3,}$)/.test(line)) {
      throw new Error(`"When NOT to Use" holds text that is not a bullet ("${line.trim().slice(0, 50)}"). The label shows whole bullets only, so this text would be dropped.`);
    }
    if (bullets.length && (open || /^\s+\S/.test(line))) {
      bullets[bullets.length - 1] += ` ${line.trim()}`;
      open = true;
      continue;
    }
    throw new Error(`"When NOT to Use" holds text that is not a bullet ("${line.trim().slice(0, 50)}"). The label shows whole bullets only, so this text would be dropped.`);
  }
  return bullets;
}

/**
 * Fill the five rows for one skill, or throw naming it.
 *
 * @param {object} input
 * @param {string} input.name        the installable name, e.g. "think-premortem"
 * @param {string} input.grade       the full grade the page prints, e.g. "S/M"
 * @param {string} input.badge       the tier badge HTML (tierBadge in gen-site.mjs)
 * @param {string} input.tierName    the governing tier's name, e.g. "Moderate evidence"
 * @param {string} input.artifact    `primary_artifact_type` from skill.meta.yml
 * @param {string} input.description the SKILL.md frontmatter description
 * @param {string} input.skillBody   the SKILL.md body
 * @param {string} input.dossier     the skill's evidence/dossier.md
 * @param {boolean} [input.contested] a caveat-first contested lens
 * @param {{label: string, href: string}} [input.domain] the domain link under the rows
 */
export function buildLabel(input) {
  const { name, grade, badge, tierName, artifact, description, skillBody, dossier, contested = false, domain = null } = input;
  const fail = (row, why) => { throw new Error(`label: ${name || 'a skill'} cannot fill the "${row}" row: ${why}`); };
  if (!grade || !badge) fail('Evidence', 'it has no evidence grade.');
  if (!tierName) fail('Evidence', `its grade "${grade}" has no tier name.`);
  const supports = confidenceLine(dossier);
  if (!supports) fail('What the evidence supports', 'evidence/dossier.md has no "| **Confidence** | ... |" header line.');
  if (!String(artifact || '').trim()) fail('Produces', 'skill.meta.yml has no primary_artifact_type.');
  const use = useWhenClause(description);
  if (!use) fail('Use when', 'the description has no "Use when" or "Use only when" clause.');
  let avoid;
  try { avoid = whenNotToUse(skillBody); } catch (err) { fail('Do not use when', err.message); }
  if (!avoid) fail('Do not use when', 'SKILL.md has no "## When NOT to Use" section.');
  if (!avoid.length) fail('Do not use when', 'its "## When NOT to Use" section has no bullets.');
  return {
    name,
    evidence: { grade, badge, tierName, split: grade.includes('/'), contested: Boolean(contested) },
    supports,
    artifact: String(artifact).trim(),
    use,
    avoid,
    domain,
  };
}

/**
 * Render a built label as one HTML block.
 *
 * The block holds no blank line, because a blank line ends a raw HTML block in markdown and the
 * rest would be parsed as text. It needs no script. The five rows are one description list, so a
 * screen reader hears each row's name with its value. "Use when" and "Do not use when" share one
 * class and one style: neither is set in smaller or quieter type than the other.
 *
 * @param {object} label  from buildLabel
 * @param {object} [opts]
 * @param {(code: string) => string|null} [opts.hrefFor]  links a code span that names a skill
 * @param {number} [opts.shown]  how many "When NOT to Use" bullets to show in full
 */
export function renderLabel(label, { hrefFor = () => null, shown = DEFAULT_SHOWN } = {}) {
  const md = (t) => labelMd(t, hrefFor);
  const ev = label.evidence;
  const evidence = [
    `${ev.badge} <span class="mlabel-tier">${escHtml(ev.tierName)}</span>`,
    ev.split ? ' <span class="mlabel-aside">(a split grade: the more conservative tier governs)</span>' : '',
    ev.contested ? ' <span class="mlabel-contested"><strong>Contested lens</strong> (caveat-first, explicit-request-only)</span>' : '',
  ].join('');
  const visible = label.avoid.slice(0, Math.max(1, shown));
  const hidden = label.avoid.length - visible.length;
  const more = hidden > 0
    ? `<p class="mlabel-more">${hidden} more ${hidden === 1 ? 'reason is' : 'reasons are'} in <a href="#${WHEN_NOT_ANCHOR}">When NOT to Use</a> below.</p>`
    : '';
  const row = (cls, key, value) => `<div class="${cls}"><dt>${key}</dt><dd>${value}</dd></div>`;
  const out = [
    '<section class="mlabel not-content" aria-label="Method label">',
    '<p class="mlabel-title" aria-hidden="true">Method label</p>',
    '<dl class="mlabel-rows">',
    row('mlabel-row', 'Evidence', evidence),
    row('mlabel-row', 'What the evidence supports', md(label.supports)),
    row('mlabel-row', 'Produces', `<code>${escHtml(label.artifact)}</code>`),
    row('mlabel-fit', 'Use when', `<p>${md(label.use)}</p>`),
    row('mlabel-fit', 'Do not use when', `<ul>${visible.map((b) => `<li>${md(b)}</li>`).join('')}</ul>${more}`),
    '</dl>',
  ];
  if (label.domain) out.push(`<p class="mlabel-domain">Domain: <a href="${escHtml(label.domain.href)}">${escHtml(label.domain.label)}</a></p>`);
  out.push('</section>');
  return out.join('\n');
}
