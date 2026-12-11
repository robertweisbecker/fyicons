import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

// First-load budgets in KiB of gzip-compressed bytes. The longest matching
// route prefix applies.
const budgets = [
  ['/', 550],
  ['/docs/', 500],
  ['/examples/', 600],
  ['/icons/', 950],
];
const pagesDirectory = '.next/server/app';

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

const transferCache = new Map();
// Fonts are compressed already; the server sends other assets with gzip or better.
function transferBytes(file) {
  if (!transferCache.has(file))
    transferCache.set(
      file,
      readFile(file).then((content) =>
        file.endsWith('.woff2') ? content.length : gzipSync(content).length,
      ),
    );
  return transferCache.get(file);
}

// Count what the HTML makes every browser fetch before the page is
// interactive: the document, its style sheets, its scripts, and preloaded
// fonts. Scripts for old browsers (`noModule`) and code that loads later
// (dynamic imports, fonts that load on use) are not part of the first load.
async function firstLoad(htmlFile) {
  const html = await readFile(htmlFile, 'utf8');
  const assets = new Set();
  for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/g)) {
    if (/\bnoModule\b/i.test(tag)) continue;
    const url = /\b(?:src|href)="([^"]*\/_next\/static\/[^"?]+)/.exec(tag)?.[1];
    if (!url) continue;
    const isScript = tag.startsWith('<script') || /\bas="script"/.test(tag);
    const isStyle = /\brel="stylesheet"/.test(tag);
    const isFont = /\brel="preload"/.test(tag) && /\bas="font"/.test(tag);
    if (isScript || isStyle || isFont)
      assets.add(join('.next/static', url.split('/_next/static/')[1]));
  }
  const sizes = await Promise.all([...assets].map(transferBytes));
  return gzipSync(html).length + sizes.reduce((total, size) => total + size, 0);
}

function route(htmlFile) {
  const path = relative(pagesDirectory, htmlFile).replace(/\.html$/, '');
  return path === 'index' ? '/' : `/${path}/`;
}

const [assets, framework, prerendered, htmlFiles] = await Promise.all([
  fileBytes('public'),
  fileBytes('.next/static'),
  fileBytes(pagesDirectory, (name) => /\.(html|rsc)$/.test(name)),
  files(pagesDirectory, (name) => name.endsWith('.html')),
]);
const bytes = assets + framework + prerendered;
console.log(
  `Public assets: ${assets} bytes. Framework assets: ${framework} bytes. Prerendered HTML and RSC: ${prerendered} bytes.`,
);
console.log(`Total: ${(bytes / 1024 / 1024).toFixed(2)} MiB (${bytes} bytes).`);

const pages = await Promise.all(
  htmlFiles
    .map((file) => ({ file, route: route(file) }))
    .filter((page) => !page.route.startsWith('/_'))
    .sort((a, b) => a.route.localeCompare(b.route))
    .map(async (page) => ({ ...page, bytes: await firstLoad(page.file) })),
);
console.log('First load, gzip-compressed:');
const over = [];
for (const page of pages) {
  const [, budget] = budgets
    .filter(([prefix]) => page.route.startsWith(prefix))
    .sort((a, b) => b[0].length - a[0].length)[0];
  const size = Math.round(page.bytes / 1024);
  console.log(`  ${page.route}: ${size} KiB of ${budget} KiB`);
  if (size > budget) over.push(`${page.route} (${size} KiB of ${budget} KiB)`);
}
if (over.length > 0)
  console.warn(
    `Warning: First load exceeds the page budget on ${over.join(', ')}. Check for code or data that can load after the page is interactive.`,
  );
