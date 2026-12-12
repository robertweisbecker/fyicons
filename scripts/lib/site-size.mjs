import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

export const siteSizeMarker = '<!-- fyicons-site-size -->';

// First-load budgets in KiB of gzip-compressed bytes. The longest matching
// route prefix applies.
export const budgets = [
  ['/', 550],
  ['/docs/', 500],
  ['/examples/', 600],
  ['/icons/', 950],
];

export function budgetFor(route) {
  return budgets
    .filter(([prefix]) => route.startsWith(prefix))
    .sort((a, b) => b[0].length - a[0].length)[0][1];
}

async function files(directory, include = () => true) {
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  });
  return entries
    .filter((entry) => entry.isFile() && include(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
}

async function fileBytes(directory, include) {
  const sizes = await Promise.all(
    (await files(directory, include)).map((file) => stat(file)),
  );
  return sizes.reduce((total, file) => total + file.size, 0);
}

// Measure a built site. `site` is the directory that holds `.next` and
// `public`.
export async function measureSite(site) {
  const pagesDirectory = join(site, '.next/server/app');
  const transferCache = new Map();
  // Fonts are compressed already; the server sends other assets with gzip or better.
  const transferBytes = (file) => {
    if (!transferCache.has(file))
      transferCache.set(
        file,
        readFile(file).then((content) =>
          file.endsWith('.woff2') ? content.length : gzipSync(content).length,
        ),
      );
    return transferCache.get(file);
  };

  // Count what the HTML makes every browser fetch before the page is
  // interactive: the document, its style sheets, its scripts, and preloaded
  // fonts. Scripts for old browsers (`noModule`) and code that loads later
  // (dynamic imports, fonts that load on use) are not part of the first load.
  const firstLoad = async (htmlFile) => {
    const html = await readFile(htmlFile, 'utf8');
    const assets = new Set();
    for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/g)) {
      if (/\bnoModule\b/i.test(tag)) continue;
      const url = /\b(?:src|href)="([^"]*\/_next\/static\/[^"?]+)/.exec(
        tag,
      )?.[1];
      if (!url) continue;
      const isScript = tag.startsWith('<script') || /\bas="script"/.test(tag);
      const isStyle = /\brel="stylesheet"/.test(tag);
      const isFont = /\brel="preload"/.test(tag) && /\bas="font"/.test(tag);
      if (isScript || isStyle || isFont)
        assets.add(join(site, '.next/static', url.split('/_next/static/')[1]));
    }
    const sizes = await Promise.all([...assets].map(transferBytes));
    return (
      gzipSync(html).length + sizes.reduce((total, size) => total + size, 0)
    );
  };

  const route = (htmlFile) => {
    const path = relative(pagesDirectory, htmlFile).replace(/\.html$/, '');
    return path === 'index' ? '/' : `/${path}/`;
  };

  const [assets, framework, prerendered, htmlFiles] = await Promise.all([
    fileBytes(join(site, 'public')),
    fileBytes(join(site, '.next/static')),
    fileBytes(pagesDirectory, (name) => /\.(html|rsc)$/.test(name)),
    files(pagesDirectory, (name) => name.endsWith('.html')),
  ]);
  const pages = await Promise.all(
    htmlFiles
      .map((file) => ({ file, route: route(file) }))
      .filter((page) => !page.route.startsWith('/_'))
      .sort((a, b) => a.route.localeCompare(b.route))
      .map(async (page) => ({
        route: page.route,
        bytes: await firstLoad(page.file),
      })),
  );
  return {
    total: { assets, framework, prerendered },
    pages: Object.fromEntries(pages.map((page) => [page.route, page.bytes])),
  };
}

const sha = /^[a-f0-9]{40}$/;
const routePattern = /^\/(?:[\w.-]+\/)*$/;
const isSize = (value) =>
  Number.isSafeInteger(value) && value >= 0 && value <= 10_000_000_000;

export function validateSiteReport(report) {
  if (
    report?.version !== 1 ||
    !Number.isSafeInteger(report.number) ||
    report.number < 1 ||
    !['base', 'baseTip', 'head'].every((key) => sha.test(report[key])) ||
    !['node', 'next'].every((key) =>
      /^[\w.+-]{1,40}$/.test(report.tools?.[key]),
    )
  )
    throw new Error('Invalid site size report metadata.');
  for (const side of ['before', 'after']) {
    const sizes = report[side];
    if (
      !['assets', 'framework', 'prerendered'].every((key) =>
        isSize(sizes?.total?.[key]),
      )
    )
      throw new Error('Invalid site size measurement.');
    const routes = Object.entries(sizes.pages ?? {});
    if (
      !routes.length ||
      routes.length > 200 ||
      !routes.every(
        ([route, bytes]) =>
          route.length <= 200 && routePattern.test(route) && isSize(bytes),
      )
    )
      throw new Error('Invalid page size measurement.');
  }
  return report;
}

const kib = (bytes) => Math.round(bytes / 1024);

function change(before, after) {
  if (before === undefined) return 'new page';
  if (after === undefined) return 'removed';
  const delta = kib(after) - kib(before);
  if (!delta) return '—';
  return delta > 0 ? `🔺 **+${delta} KiB**` : `🟢 ▼ **−${-delta} KiB**`;
}

export function renderSiteComment(report, repository, runId) {
  validateSiteReport(report);
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository) || !/^\d+$/.test(String(runId)))
    throw new Error('Invalid site size report destination.');
  const routes = [
    ...new Set([
      ...Object.keys(report.before.pages),
      ...Object.keys(report.after.pages),
    ]),
  ].sort((a, b) => a.localeCompare(b));
  const over = [];
  const rows = routes.map((route) => {
    const before = report.before.pages[route],
      after = report.after.pages[route];
    const budget = budgetFor(route);
    const status =
      after === undefined ? '' : kib(after) > budget ? '⚠️ over' : '✅';
    if (status === '⚠️ over') over.push(route);
    const sizes = `${before === undefined ? '—' : kib(before)} → ${after === undefined ? '—' : kib(after)} KiB`;
    return `| \`${route}\` | ${sizes} | ${change(before, after)} | ${budget} KiB ${status} |`;
  });
  const total = (side) =>
    Object.values(report[side].total).reduce((sum, value) => sum + value, 0);
  const mib = (bytes) => (bytes / 1024 / 1024).toFixed(2);
  return (
    `${siteSizeMarker}\n## Website page sizes\n\n` +
    `\`${report.base.slice(0, 7)}\` → \`${report.head.slice(0, 7)}\` · [Details and JSON report](https://github.com/${repository}/actions/runs/${runId})\n\n` +
    (over.length
      ? `⚠️ First load exceeds the page budget on ${over.map((route) => `\`${route}\``).join(', ')}.\n\n`
      : '') +
    `| Page | First load (gzip) · before → after | Change | Budget |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n\n` +
    `<details>\n<summary>Measurement details</summary>\n\n` +
    `First load counts what the HTML makes every browser fetch before the page is interactive: the gzip-compressed document, style sheets, scripts, and preloaded fonts. Code that loads later, such as dynamic imports, is excluded. 1 KiB = 1,024 bytes. Budgets come from \`scripts/lib/site-size.mjs\`; the longest matching route prefix applies.\n\n` +
    `Whole build: ${mib(total('before'))} → ${mib(total('after'))} MiB (public assets, framework assets, and prerendered HTML and RSC, uncompressed).\n\n` +
    `Both revisions use Node ${report.tools.node} and are measured with the PR's measurement code. The Next.js version is ${report.tools.next} on the PR head. The base is the PR merge-base.\n\n</details>\n`
  );
}
