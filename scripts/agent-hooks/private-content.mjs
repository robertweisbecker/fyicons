import { generatorFor } from './generated.mjs';
import { tryGit } from './lib.mjs';

const rules = [
  {
    reason: 'personal machine path',
    pattern:
      /(?<![\w~.@])(?:\/(?:Users|home)\/(?!(?:you|me|user|username|name|runner)(?:\/|\b))[\w.-]+|\/private\/(?:tmp|var)\/|\/var\/folders\/|[A-Z]:\\Users\\(?!Public\\)[\w.-]+)/,
  },
  {
    reason: 'Figma file URL',
    pattern:
      /figma\.com\/(?:file|design|proto|board|make|slides|deck)\/[A-Za-z0-9]{10,}/,
  },
  {
    reason: 'string shaped like a Figma file key',
    pattern:
      /(?<![\w+/-])(?=[A-Za-z0-9]*[A-Z])(?=[A-Za-z0-9]*[a-z])(?=[A-Za-z0-9]*\d)[A-Za-z0-9]{22}(?![\w+/=-])/,
  },
  {
    reason: 'private chat or share link',
    pattern:
      /\b(?:claude\.ai\/(?:chat|share|project|code|artifact)s?\/|chatgpt\.com\/(?:c|share|g|codex)\/|chat\.openai\.com\/(?:c|share)\/|[\w-]+\.slack\.com\/archives\/)/,
  },
];
const allowMarker = 'private-content: allow';

/** Return the reasons that a line looks private. */
export function reasonsFor(line) {
  if (line.includes(allowMarker)) return [];
  return rules
    .filter(({ pattern }) => pattern.test(line))
    .map(({ reason }) => reason);
}

/** Return the paths to scan. Ignored and generated files can hold matches. */
export function scannable(root, files) {
  const candidates = files.filter(
    (file) => file !== 'package-lock.json' && !generatorFor(file),
  );
  if (!candidates.length) return [];
  // check-ignore exits with 1 when no path is ignored.
  const ignored = new Set(
    (
      tryGit(
        root,
        '-c',
        'core.quotepath=off',
        'check-ignore',
        '--',
        ...candidates,
      ) ?? ''
    ).split('\n'),
  );
  return candidates.filter((file) => !ignored.has(file));
}

export function report(found) {
  return (
    `Possible private content:\n${found.map((line) => `  ${line}`).join('\n')}\n` +
    'Keep Figma file keys, source URLs, personal paths, and private links in ignored artifacts/ or local skills. ' +
    `Use a placeholder such as <file-key> or ~/. If the data is intentionally public, ask the user before adding "${allowMarker}" to the line.`
  );
}
