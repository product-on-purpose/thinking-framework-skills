// =============================================================================
// changelog-lib.mjs - pure transforms for the generated site changelog pages (Workstream A).
//
// what-it-is:   the pure text-transform layer behind the site's rendered changelog pages.
// what-it-does: rewrites relative markdown links in CHANGELOG.md / RELEASE-NOTES.md to point at
//               their site or repo-blob destinations (fence- and ref-def-aware, images and
//               external/anchor links left untouched), builds a linked list of releases from the
//               "## vX.Y.Z" headings plus each version's bold theme line, and strips the leading
//               H1 so Starlight's own frontmatter title is not duplicated.
// why:          the repo-root CHANGELOG.md / RELEASE-NOTES.md are the source of truth and must
//               stay readable as plain markdown on GitHub; this file is what lets the site render
//               the same files with working in-site links and a generated release list instead of a
//               forked, hand-maintained copy that could drift from the real history.
// used-by:      scripts/gen-site.mjs (npm run gen); tests/changelog-lib.test.mjs
// =============================================================================
//
// Zero-dependency, UTF-8, LF.

const EXTERNAL = /^(https?:|mailto:|tel:|ftp:|\/\/|#)/i;

// Decide a target's replacement, or null to leave it unchanged.
function classifyTarget(rawTarget, { selfLinks, repoBlobBase }) {
  if (EXTERNAL.test(rawTarget)) return null;        // external or pure #anchor
  const hashIdx = rawTarget.indexOf('#');
  const path = hashIdx === -1 ? rawTarget : rawTarget.slice(0, hashIdx);
  const frag = hashIdx === -1 ? '' : rawTarget.slice(hashIdx); // keeps leading '#'
  if (path === '') return null;                     // bare fragment
  const norm = path.replace(/^\.\//, '');           // drop a leading ./
  if (norm === 'RELEASE-NOTES.md') return selfLinks.whatsNew + frag;
  if (norm === 'CHANGELOG.md') return selfLinks.full + frag;
  return repoBlobBase + norm + frag;
}

export function rewriteLinks(md, opts) {
  let inFence = false;
  let fenceChar = '';
  return md.split('\n').map((line) => {
    const fence = line.match(/^\s*(```+|~~~+)/);
    if (fence) {
      const ch = fence[1][0];
      if (!inFence) { inFence = true; fenceChar = ch; }
      else if (ch === fenceChar) { inFence = false; fenceChar = ''; }
      return line;                                   // never touch the fence line
    }
    if (inFence) return line;                         // inside code: untouched

    const refDef = line.match(/^( {0,3}\[[^\]]+\]:\s*)(\S+)(.*)$/);
    if (refDef) {
      const repl = classifyTarget(refDef[2], opts);
      return repl == null ? line : refDef[1] + repl + refDef[3];
    }

    return line.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (m, bang, text, target) => {
      if (bang === '!') return m;                     // image: leave
      const repl = classifyTarget(target, opts);
      return repl == null ? m : `[${text}](${repl})`;
    });
  }).join('\n');
}

// Build a linked list of releases from "## vX.Y.Z" headings + the first following bold theme line.
// It was a mermaid timeline until 2026-12-22. A timeline puts every release side by side in one row,
// and at 34 releases its text rendered at 1.2 px on a desktop page (backlog finding F13).
// The anchor is the slug Starlight gives the heading's own text: lower case, dots and brackets dropped.
export function extractReleaseList(releaseNotesMd) {
  const lines = releaseNotesMd.split(/\r?\n/);
  const rows = [];
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^##\s+(?:\[(v?\d+\.\d+\.\d+)\]|(v?\d+\.\d+\.\d+))\s*$/);
    if (!h) continue;
    const heading = h[1] || h[2];
    let theme = '';
    // Scan at most ~8 lines forward for the bold theme line of this version.
    for (let j = i + 1; j < lines.length && j < i + 8; j++) {
      if (/^##\s/.test(lines[j])) break;
      const t = lines[j].match(/^\*\*(.+?)\*\*/);
      if (t) { theme = t[1].trim(); break; }
    }
    const link = `- [v${heading.replace(/^v/, '')}](#${heading.replaceAll('.', '')})`;
    rows.push(theme ? `${link}: ${theme}` : link);
  }
  return rows.join('\n');
}

// Strip the leading H1 (Starlight renders the frontmatter title), then rewrite links.
export function transformChangelog(md, opts) {
  return rewriteLinks(md.replace(/^#\s+.*\r?\n+/, ''), opts);
}
