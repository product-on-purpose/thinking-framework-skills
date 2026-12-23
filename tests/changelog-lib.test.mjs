// tests/changelog-lib.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rewriteLinks, extractReleaseList, transformChangelog } from '../scripts/lib/changelog-lib.mjs';

const OPTS = {
  selfLinks: { whatsNew: '/changelog/whats-new/', full: '/changelog/full/' },
  repoBlobBase: 'https://github.com/product-on-purpose/thinking-framework-skills/blob/main/',
};

test('rewrites a repo-relative inline link to a blob URL', () => {
  const out = rewriteLinks('see [arch](docs/architecture.md) here', OPTS);
  assert.equal(out, 'see [arch](https://github.com/product-on-purpose/thinking-framework-skills/blob/main/docs/architecture.md) here');
});

test('rewrites CHANGELOG.md and RELEASE-NOTES.md to on-site self-links', () => {
  assert.equal(rewriteLinks('[full](CHANGELOG.md)', OPTS), '[full](/changelog/full/)');
  assert.equal(rewriteLinks('[notes](RELEASE-NOTES.md)', OPTS), '[notes](/changelog/full/)'.replace('/full/', '/whats-new/'));
  assert.equal(rewriteLinks('[notes](./RELEASE-NOTES.md)', OPTS), '[notes](/changelog/whats-new/)');
});

test('preserves a #fragment on a self-link', () => {
  assert.equal(rewriteLinks('[u](CHANGELOG.md#unreleased)', OPTS), '[u](/changelog/full/#unreleased)');
});

test('leaves external links, pure anchors, images, and ftp:// untouched', () => {
  assert.equal(rewriteLinks('[x](https://example.com)', OPTS), '[x](https://example.com)');
  assert.equal(rewriteLinks('[x](#section)', OPTS), '[x](#section)');
  assert.equal(rewriteLinks('![alt](docs/img.png)', OPTS), '![alt](docs/img.png)');
  assert.equal(rewriteLinks('[ftp](ftp://files.example.com/pub/doc.pdf)', OPTS), '[ftp](ftp://files.example.com/pub/doc.pdf)');
});

test('does not rewrite inside a fenced code block', () => {
  const md = ['```', '[x](CHANGELOG.md)', '```', '[y](CHANGELOG.md)'].join('\n');
  const out = rewriteLinks(md, OPTS).split('\n');
  assert.equal(out[1], '[x](CHANGELOG.md)');      // inside fence: untouched
  assert.equal(out[3], '[y](/changelog/full/)');  // outside: rewritten
});

test('rewrites a repo-relative reference definition but preserves external ones', () => {
  assert.equal(rewriteLinks('[a]: docs/x.md', OPTS), '[a]: https://github.com/product-on-purpose/thinking-framework-skills/blob/main/docs/x.md');
  assert.equal(rewriteLinks('[0.11.0]: https://github.com/x/compare/a...b', OPTS), '[0.11.0]: https://github.com/x/compare/a...b');
});

test('extractReleaseList links each release to its heading and gives its theme whole', () => {
  const md = ['# Release notes', '', '## v0.11.0', '', '**Contested lenses: shipped honestly.** body', '', '## v0.10.0', '', '**Learn by example.** body'].join('\n');
  assert.equal(extractReleaseList(md), [
    '- [v0.11.0](#v0110): Contested lenses: shipped honestly.',
    '- [v0.10.0](#v0100): Learn by example.',
  ].join('\n'));
});

test('extractReleaseList draws no diagram, so its text cannot shrink as releases are added', () => {
  const md = Array.from({ length: 60 }, (_, i) => `## v1.${i}.0\n\n**Theme ${i}.** body\n`).join('\n');
  const out = extractReleaseList(md);
  assert.equal(out.split('\n').length, 60);
  assert.ok(!out.includes('```'), 'no fenced block');
});

test('extractReleaseList accepts the bracket heading form and uses its own anchor', () => {
  const md = '## [0.11.0]\n\n**Contested lenses.** body';
  assert.equal(extractReleaseList(md), '- [v0.11.0](#0110): Contested lenses.');
});

test('extractReleaseList returns empty string when no versions parse', () => {
  assert.equal(extractReleaseList('# Release notes\n\nnothing here'), '');
});

test('extractReleaseList does not cut a long theme', () => {
  const theme = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen.';
  assert.equal(extractReleaseList(`## v9.9.9\n\n**${theme}** body`), `- [v9.9.9](#v999): ${theme}`);
});

test('extractReleaseList lists a release that has no theme line, and never borrows the next one', () => {
  const md = '## v0.2.0\n\nplain text\n\n## v0.1.0\n\n**First.** body';
  assert.equal(extractReleaseList(md), '- [v0.2.0](#v020)\n- [v0.1.0](#v010): First.');
});

test('transformChangelog strips the leading H1 and rewrites links', () => {
  const out = transformChangelog('# Changelog\n\nsee [a](docs/x.md)', OPTS);
  assert.ok(!out.startsWith('# Changelog'));
  assert.match(out, /blob\/main\/docs\/x\.md/);
});

// Negative test (changelog-lib hardening): malformed open bracket heading does NOT produce a list row
test('extractReleaseList does not match a malformed open-bracket heading (no close bracket)', () => {
  const md = '## [0.11.0\n\n**Theme.** body';
  assert.equal(extractReleaseList(md), '');
});

// Negative test (changelog-lib hardening): 4-space-indented reference definition is NOT rewritten (CommonMark code indent)
test('rewriteLinks leaves a 4-space-indented reference definition unrewritten', () => {
  assert.equal(rewriteLinks('    [a]: docs/x.md', OPTS), '    [a]: docs/x.md');
});
