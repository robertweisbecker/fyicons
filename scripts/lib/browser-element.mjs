import { readFile } from 'node:fs/promises';
import { createBrowserBundle } from './browser-bundle.ts';

export const browserBundleFile = 'fyicons.js';

const [runtime, license] = await Promise.all([
  readFile(new URL('./browser-element-runtime.js', import.meta.url), 'utf8'),
  readFile(new URL('../../LICENSE', import.meta.url), 'utf8'),
]);

export function renderBrowserBundle(icons, version) {
  const notice = `/*! fyicons ${version} | https://fyicons.com/\n${license.trim()}\n*/\n`;
  return notice + createBrowserBundle(icons, version, runtime);
}
