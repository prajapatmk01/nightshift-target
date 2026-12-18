import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractLinks, isExternal, stripAnchor } from '../src/extract.js';
import { summarize, formatText } from '../src/report.js';
import { checkLink } from '../src/check.js';
import { parseArgs } from '../src/cli.js';

test('extractLinks finds links with line numbers', () => {
  const links = extractLinks('hello\n[a](./a.md) and [b](https://x.io "t")');
  assert.equal(links.length, 2);
  assert.equal(links[0].line, 2);
  assert.equal(links[1].url, 'https://x.io');
});

test('isExternal / stripAnchor', () => {
  assert.equal(isExternal('https://x.io'), true);
  assert.equal(isExternal('./a.md'), false);
  assert.equal(stripAnchor('a.md#top'), 'a.md');
  assert.equal(stripAnchor('a.md'), 'a.md');
});

test('summarize counts', () => {
  const s = summarize([{ ok: true, status: 'exists' }, { ok: false }, { ok: true, status: 'skipped' }]);
  assert.deepEqual(s, { total: 3, broken: 1, skipped: 1 });
});

test('formatText lists broken links', () => {
  const out = formatText({ 'a.md': [{ ok: false, line: 3, url: 'x.md', status: 'missing' }] });
  assert.match(out, /line 3: x\.md \(missing\)/);
});

test('checkLink handles local and skipped links', async () => {
  const ok = await checkLink({ url: './extract.test.js', line: 1 }, new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  assert.equal(ok.ok, true);
  const skip = await checkLink({ url: 'mailto:a@b.c', line: 1 }, '.');
  assert.equal(skip.status, 'skipped');
  const off = await checkLink({ url: 'https://x.io', line: 1 }, '.', true);
  assert.equal(off.status, 'skipped');
});

test('parseArgs', () => {
  assert.deepEqual(parseArgs(['docs', '--format', 'markdown', '--offline']), { dir: 'docs', format: 'markdown', offline: true });
});
