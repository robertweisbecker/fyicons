import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import test from 'node:test';
import {
  budgetFor,
  measureSite,
  renderSiteComment,
  siteSizeMarker,
  validateSiteReport,
} from '../../scripts/lib/site-size.mjs';
import { publishSiteSize } from '../../scripts/publish-site-size.mjs';

const repository = 'example/icons';
const base = 'a'.repeat(40),
  head = 'b'.repeat(40),
  tip = 'c'.repeat(40);
const total = { assets: 1000, framework: 2000, prerendered: 3000 };
const report = {
  version: 1,
  number: 27,
  base,
  baseTip: tip,
  head,
  tools: { node: '24.9.0', next: '16.4.6' },
  before: {
    total,
    pages: { '/': 400 * 1024, '/docs/': 300 * 1024, '/old/': 10 * 1024 },
  },
  after: {
    total,
    pages: { '/': 560 * 1024, '/docs/': 290 * 1024, '/icons/': 900 * 1024 },
  },
};
const run = {
  id: 123,
  conclusion: 'success',
  event: 'pull_request',
  head_sha: head,
  head_repository: { full_name: repository },
};

test('measures first load from the HTML references, not every built file', async () => {
  const site = await mkdtemp(path.join(tmpdir(), 'site-size-test-'));
  try {
    const app = path.join(site, '.next/server/app');
    const chunks = path.join(site, '.next/static/chunks');
    await mkdir(path.join(app, 'docs'), { recursive: true });
    await mkdir(chunks, { recursive: true });
    await mkdir(path.join(site, 'public'));
    await writeFile(path.join(site, 'public/archive.zip'), 'z'.repeat(5000));
    const script = 'console.log("main");'.repeat(50);
    await writeFile(path.join(chunks, 'main.js'), script);
    await writeFile(path.join(chunks, 'lazy.js'), 'x'.repeat(9000));
    await writeFile(path.join(chunks, 'legacy.js'), 'y'.repeat(9000));
    const html =
      '<script src="/_next/static/chunks/main.js"></script>' +
      '<script noModule src="/_next/static/chunks/legacy.js"></script>';
    await writeFile(path.join(app, 'index.html'), html);
    await writeFile(path.join(app, 'docs/react.html'), html);
    await writeFile(path.join(app, '_not-found.html'), html);
    const measured = await measureSite(site);
    const expected = gzipSync(html).length + gzipSync(script).length;
    assert.deepEqual(measured.pages, {
      '/': expected,
      '/docs/react/': expected,
    });
    assert.equal(measured.total.assets, 5000);
    assert.equal(measured.total.framework, script.length + 18000);
  } finally {
    await rm(site, { recursive: true, force: true });
  }
});

test('comment lists each page with its change, budget, and new or removed pages', () => {
  assert.equal(budgetFor('/docs/react/'), 500);
  assert.equal(budgetFor('/about/'), 550);
  const text = renderSiteComment(report, repository, run.id);
  assert.ok(text.startsWith(siteSizeMarker + '\n'));
  assert.match(
    text,
    /\| `\/` \| 400 → 560 KiB \| 🔺 \*\*\+160 KiB\*\* \| 550 KiB ⚠️ over \|/,
  );
  assert.match(
    text,
    /\| `\/docs\/` \| 300 → 290 KiB \| 🟢 ▼ \*\*−10 KiB\*\* \| 500 KiB ✅ \|/,
  );
  assert.match(text, /`\/icons\/` \| — → 900 KiB \| new page/);
  assert.match(text, /`\/old\/` \| 10 → — KiB \| removed/);
  assert.match(text, /exceeds the page budget on `\/`\./);
  assert.match(text, /actions\/runs\/123/);
  for (const invalid of [
    { ...report, number: 0 },
    { ...report, head: '../main' },
    { ...report, tools: { node: '<img>', next: '1' } },
    { ...report, after: { ...report.after, pages: {} } },
    { ...report, after: { ...report.after, pages: { '/`x`/': 1 } } },
    { ...report, after: { ...report.after, pages: { '/': -1 } } },
  ])
    assert.throws(() => validateSiteReport(invalid), /Invalid/);
});

test('publisher writes one site size comment and rejects a mismatched run', async () => {
  const writes = [];
  const api = async (method, pathname, payload) => {
    if (pathname.endsWith('/pulls/27'))
      return {
        state: 'open',
        head: { sha: head, repo: { full_name: repository } },
        base: { sha: tip, repo: { full_name: repository } },
      };
    if (pathname.includes('/compare/'))
      return { merge_base_commit: { sha: base } };
    if (method === 'GET') return [];
    writes.push([method, payload.body.split('\n')[0]]);
    return { html_url: 'https://github.com/example/icons/pull/27' };
  };
  await publishSiteSize({ report, repository, run, api });
  assert.deepEqual(writes, [['POST', siteSizeMarker]]);
  await assert.rejects(
    publishSiteSize({
      report,
      repository,
      run: { ...run, event: 'workflow_dispatch' },
      api: () => assert.fail('No API write'),
    }),
    /successful workflow/,
  );
});
