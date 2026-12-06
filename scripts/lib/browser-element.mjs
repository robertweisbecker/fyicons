import { readFile } from 'node:fs/promises';

/** Path of the browser bundle inside the package's `dist` directory. */
export const browserBundleFile = 'fyicons.js';

const rootTag =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">';
const closeTag = '</svg>';
// The element puts the same markup into every instance and does not rewrite
// IDs, so two copies of an icon with references would share them.
const sharedReference = /\bid\s*=|<mask\b|<clipPath\b|<use\b|url\(\s*#/;

const runtime = await readFile(
  new URL('./browser-element-runtime.js', import.meta.url),
  'utf8',
);

/** Return the markup inside an icon's root element. */
function innerMarkup({ name, svg }) {
  const source = svg.trim();
  if (!source.startsWith(rootTag) || !source.endsWith(closeTag))
    throw new Error(`Unexpected SVG root for the browser bundle: ${name}`);
  if (sharedReference.test(source))
    throw new Error(
      `The browser bundle cannot contain an ID, mask, clip path, or use element: ${name}`,
    );
  return source.slice(rootTag.length, -closeTag.length);
}

/** Map each former name to its current name, or to a list when several icons had it. */
function formerNames(icons) {
  const current = new Set(icons.map(({ name }) => name));
  const former = new Map();
  for (const { name, aliases = [] } of icons) {
    for (const alias of aliases) {
      if (alias.endsWith('.svg') || current.has(alias)) continue;
      if (!former.has(alias)) former.set(alias, new Set());
      former.get(alias).add(name);
    }
  }
  return Object.fromEntries(
    [...former].map(([alias, targets]) => [
      alias,
      targets.size === 1 ? [...targets][0] : [...targets],
    ]),
  );
}

// Parsing one JSON string is faster for the browser than an object literal.
const embed = (value) => `JSON.parse(${JSON.stringify(JSON.stringify(value))})`;

/** Render the one-file browser build that defines the `fy-icon` element. */
export function renderBrowserBundle(icons, version) {
  const artwork = Object.fromEntries(
    icons.map((icon) => [icon.name, innerMarkup(icon)]),
  );
  const bundle =
    `/*! fyicons ${version} | MIT License | https://fyicons.com/ */\n` +
    '(() => {\n' +
    `const VERSION = ${JSON.stringify(version)};\n` +
    `const ICONS = ${embed(artwork)};\n` +
    `const RENAMED = ${embed(formerNames(icons))};\n` +
    runtime +
    '})();\n';
  // An author can paste the bundle into an inline script.
  if (/<\/script/i.test(bundle))
    throw new Error('The browser bundle cannot contain a script end tag.');
  return bundle;
}
