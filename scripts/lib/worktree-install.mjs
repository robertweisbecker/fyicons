import { readFileSync } from 'node:fs';
import path from 'node:path';

const readPackages = (file) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8')).packages;
  } catch {
    return undefined;
  }
};
const isInstalled = (key) => /(?:^|\/)node_modules\//.test(key);
const same = (a, b) =>
  ['version', 'resolved', 'integrity', 'link'].every(
    (field) => a[field] === b[field],
  );
// npm skips optional packages for other platforms. A missing package for this
// platform means that the install is not complete, for example after
// `npm ci --omit=optional`.
const canBeMissing = ({ optional, devOptional, os, cpu }) => {
  if (!optional && !devOptional) return false;
  if (!os && !cpu) return true;
  return !(
    (os?.includes(process.platform) ?? true) &&
    (cpu?.includes(process.arch) ?? true)
  );
};

/**
 * Return the install directories of `source` that `target` can use, or
 * undefined when that install does not match the target's lockfile. npm records
 * what it installed in `node_modules/.package-lock.json`.
 */
export function matchingInstall(source, target) {
  const wanted = readPackages(path.join(target, 'package-lock.json'));
  const installed = readPackages(
    path.join(source, 'node_modules/.package-lock.json'),
  );
  if (!wanted || !installed) return undefined;
  const keys = Object.keys(installed).filter(isInstalled);
  const current =
    keys.every((key) => wanted[key] && same(installed[key], wanted[key])) &&
    Object.entries(wanted).every(
      ([key, entry]) =>
        !isInstalled(key) || installed[key] || canBeMissing(entry),
    );
  if (!current) return undefined;
  const directories = keys.map((key) =>
    key.slice(0, key.indexOf('node_modules/') + 'node_modules'.length),
  );
  return [...new Set(['node_modules', ...directories])];
}
