// =============================================================================
// skill-files-lib.mjs - every skill carries the three files its anatomy requires.
//
// what-it-is:   a pure function plus the list of required files (references/TEMPLATE.md,
//               references/EXAMPLE.md, evidence/dossier.md) and the one exempt skill.
// what-it-does: takes the skill directory names and an existence probe, and returns one
//               message per missing file. think-research-framework, a dispatcher, is exempt.
// why:          nothing used to check these files. SKILL.md names them in code spans, which
//               the toolkit's link check does not resolve, and gen-site.mjs reads a missing
//               EXAMPLE.md as an empty string, so a skill could lose any of the three and
//               the gate stayed green.
// used-by:      scripts/check-registry.mjs (section 3); tests/skill-files-lib.test.mjs
// =============================================================================


export const REQUIRED_SKILL_FILES = [
  'references/TEMPLATE.md',
  'references/EXAMPLE.md',
  'evidence/dossier.md',
];

// think-research-framework is a dispatcher: it emits no artifact of its own and carries no
// graded evidence, so it has no TEMPLATE, EXAMPLE or dossier by design. It is the only exemption.
export const SKILL_FILE_EXEMPT = new Set(['think-research-framework']);

// dirs: skill directory names under skills/. exists(relPath): true when the path exists,
// relative to the repo root. Returns one message per missing file.
export function checkSkillFiles(dirs, exists, exempt = SKILL_FILE_EXEMPT) {
  const problems = [];
  for (const dir of dirs) {
    if (!dir.startsWith('think-') || exempt.has(dir)) continue;
    for (const f of REQUIRED_SKILL_FILES) {
      if (!exists(`skills/${dir}/${f}`)) {
        problems.push(`ref: skills/${dir}/${f} is missing (every skill needs references/TEMPLATE.md, references/EXAMPLE.md and evidence/dossier.md).`);
      }
    }
  }
  return problems;
}
