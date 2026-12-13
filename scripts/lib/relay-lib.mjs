// =============================================================================
// relay-lib.mjs - the recipe relay, as a pure lib.
//
// what-it-is:   the transform from a `_workflows/<name>.md` recipe to the relay shown on that
//               recipe's site page: one station per numbered step, the handoff each step
//               carries forward, and the composite artifact at the finish.
// what-it-does: parseRelay(recipeMarkdown, steps) -> stations, composite, optional adds.
//               renderRelay(relay, skillOf) -> one HTML block with no blank line in it.
// why:          the handoff lines ("-> carry the **chosen working frame**") are the authored
//               value of a recipe, and the recipe page showed only the skill names. The relay
//               shows the workflow file's own words, so nothing is authored a second time and
//               the page cannot drift from the file the command and the subagent are built from.
// used-by:      scripts/gen-site.mjs (recipe pages); tests/relay-lib.test.mjs
//
// The parser throws rather than guessing. A numbered line it cannot read, step numbers that do
// not run in order, a body whose skills differ from the frontmatter `steps`, or a missing
// "Composite artifact:" line fails the site build, because a relay with a silent gap would show
// a chain the recipe does not run.
// =============================================================================

import { frontmatterBlock } from './recipe-command-lib.mjs';

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => s.replace(/^[a-z]/, (c) => c.toUpperCase());

/**
 * Inline markdown to HTML, for text that sits inside a raw HTML block (where the page's
 * markdown renderer does not run). Handles code spans, bold and emphasis, and escapes the rest.
 * A code span that names something `hrefFor` knows becomes a link.
 */
export function inlineMd(text, hrefFor = () => null) {
  return String(text || '').split(/(`[^`]+`)/).map((part) => {
    if (/^`[^`]+`$/.test(part)) {
      const code = part.slice(1, -1);
      const href = hrefFor(code);
      const html = `<code>${escHtml(code)}</code>`;
      return href ? `<a href="${escHtml(href)}">${html}</a>` : html;
    }
    return escHtml(part)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }).join('');
}

/**
 * Split a handoff into its first sentence and whatever follows. Nothing is dropped: the first
 * sentence is the handoff, and the rest is the workflow's own note on it.
 */
export function splitHandoff(text) {
  const t = String(text || '').trim();
  const m = t.match(/^([\s\S]*?[.!?])\s+(?=[A-Z(`*"])([\s\S]+)$/);
  return m ? { lead: m[1], note: m[2].trim() } : { lead: t, note: '' };
}

/**
 * Read the numbered chain out of a recipe.
 *
 * A step line is either "`think-<skill>` (optional role) -> handoff" or "*(a step that happens
 * in the world)*". The step numbers are the file's own, so a chain with world steps keeps them.
 *
 * @param {string} recipeMd  the whole `_workflows/<name>.md` file
 * @param {string[]} steps   the frontmatter `steps` list
 * @returns {{ stations: object[], composite: string, optional: string }}
 */
export function parseRelay(recipeMd, steps) {
  const { body } = frontmatterBlock(recipeMd);
  const stations = [];
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/^(\d+)\.\s+(.*\S)\s*$/);
    if (!m) continue;
    const n = Number(m[1]);
    const text = m[2];
    const skill = text.match(/^`(think-[a-z0-9-]+)`\s*(?:\(([^)]*)\))?\s*->\s*(.+)$/);
    if (skill) {
      stations.push({ n, kind: 'skill', skill: skill[1], role: (skill[2] || '').trim(), ...splitHandoff(skill[3]) });
      continue;
    }
    const world = text.match(/^\*\((.+)\)\*$/);
    if (world) {
      stations.push({ n, kind: 'world', text: world[1].trim() });
      continue;
    }
    throw new Error(`relay: cannot read step ${n} ("${text.slice(0, 60)}"). A step is \`think-<skill>\` (role) -> handoff, or *(a step in the world)*.`);
  }
  if (!stations.length) throw new Error('relay: the recipe body has no numbered step lines.');
  // The page prints the file's own step numbers and refers to steps by number ("after step 2"),
  // so a file numbered 1, 1, 1 or 1, 3 would print a chain that reads wrong.
  stations.forEach((s, i) => {
    if (s.n !== i + 1) throw new Error(`relay: the step in position ${i + 1} is numbered ${s.n}. Step numbers must run 1, 2, 3 in order, because the page prints them.`);
  });
  const named = stations.filter((s) => s.kind === 'skill').map((s) => s.skill);
  const declared = (steps || []).map(String);
  if (JSON.stringify(named) !== JSON.stringify(declared)) {
    throw new Error(`relay: the numbered steps in the body (${named.join(', ') || 'none'}) differ from the frontmatter steps (${declared.join(', ') || 'none'}).`);
  }
  const comp = body.match(/^Composite artifact:\s*(.+)$/m);
  if (!comp) throw new Error('relay: the recipe body has no "Composite artifact:" line.');
  const composite = comp[1].replace(/\s*Full prose\b.*$/, '').trim();
  if (!composite) throw new Error('relay: the "Composite artifact:" line names no artifact.');
  const opt = body.match(/^(Optional adds[^:\n]*:\s*.+)$/m);
  return { stations, composite, optional: opt ? opt[1].trim() : '' };
}

/**
 * Render a parsed relay as one HTML block.
 *
 * The block holds no blank line, because a blank line ends a raw HTML block in markdown and the
 * rest would be parsed as text. It needs no script: it is a list.
 *
 * The list is styled without markers, and some screen readers drop list semantics for such a
 * list, so the `<ol>` states `role="list"`. Each step number is real text with a hidden "Step"
 * label, because the page refers to steps by number ("after step 2"). The finish mark is
 * decoration: its title says what it is.
 *
 * @param {object} relay   from parseRelay
 * @param {(name: string) => ({ title: string, href: string, badge: string, tierColor: string, artifact: string } | null)} skillOf
 */
export function renderRelay(relay, skillOf) {
  const hrefFor = (code) => skillOf(code)?.href || null;
  const num = (n) => `<span class="relay-num"><span class="relay-sr">Step </span>${n}</span>`;
  const out = ['<ol class="relay not-content" role="list">'];
  for (const st of relay.stations) {
    if (st.kind === 'world') {
      out.push(
        `<li class="relay-step relay-world">${num(st.n)}<div class="relay-station"><span class="relay-title">A step in the world, not a skill</span>` +
        `<div class="relay-produces">${inlineMd(st.text, hrefFor)}</div></div></li>`,
      );
      continue;
    }
    const s = skillOf(st.skill);
    if (!s) throw new Error(`relay: step ${st.n} names ${st.skill}, which is not a skill in this library.`);
    if (!s.badge) throw new Error(`relay: step ${st.n} (${st.skill}) has no evidence tier.`);
    const role = st.role ? ` <span class="relay-role">(${inlineMd(st.role, hrefFor)})</span>` : '';
    const produces = s.artifact ? `<div class="relay-produces">Produces <code>${escHtml(s.artifact)}</code></div>` : '';
    const note = st.note ? `<span class="relay-note">${inlineMd(st.note, hrefFor)}</span>` : '';
    out.push(
      `<li class="relay-step" data-tier="${escHtml(s.tierColor)}">${num(st.n)}<div class="relay-station">` +
      `<a class="relay-title" href="${escHtml(s.href)}">${escHtml(s.title)}</a> ${s.badge}${role}${produces}</div>` +
      `<div class="relay-baton"><span class="relay-baton-label">Handoff</span> ${inlineMd(cap(st.lead), hrefFor)}${note}</div></li>`,
    );
  }
  out.push(
    `<li class="relay-step relay-finish"><span class="relay-num" aria-hidden="true">&#10003;</span><div class="relay-station"><span class="relay-title">Composite artifact</span>` +
    `<div class="relay-produces">${inlineMd(cap(relay.composite), hrefFor)}</div></div></li>`,
  );
  out.push('</ol>');
  if (relay.optional) out.push(`<p class="relay-optional">${inlineMd(relay.optional, hrefFor)}</p>`);
  return out.join('\n');
}
