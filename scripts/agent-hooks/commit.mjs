import path from 'node:path';
import { readFileSync } from 'node:fs';
import { checkoutRoot, tryGit } from './lib.mjs';
import { reasonsFor, scannable } from './private-content.mjs';

const word = String.raw`(?:"[^"]*"|'[^']*'|[^\s;&|]+)`;
const commitPattern = new RegExp(
  String.raw`\bgit((?:\s+(?:-C\s+${word}|-c\s+${word}|--[\w-]+(?:=${word})?))*)\s+commit\b`,
);
const unquote = (value) => value.replace(/^(["'])(.*)\1$/, '$2');

/** Collect added lines by file. Hunk counts keep "+++" content unambiguous. */
function addedLines(diff) {
  const files = new Map();
  let lines;
  let number = 0;
  let remaining = 0;
  for (const line of diff.split('\n')) {
    if (remaining > 0 && line.startsWith('+')) {
      lines?.push([number++, line.slice(1)]);
      remaining--;
    } else if (line.startsWith('@@')) {
      const hunk = /^@@ \S+ \+(\d+)(?:,(\d+))? @@/.exec(line);
      number = Number(hunk[1]);
      remaining = Number(hunk[2] ?? 1);
    } else if (line.startsWith('+++ b/')) {
      // Git adds a tab after names that contain spaces.
      files.set(line.slice(6).replace(/\t$/, ''), (lines = []));
    } else if (line.startsWith('+++ ')) lines = undefined;
  }
  return files;
}

const diff = (root, ...args) =>
  addedLines(
    tryGit(
      root,
      '-c',
      'core.quotepath=off',
      'diff',
      '-U0',
      '--no-color',
      '--no-ext-diff',
      '--src-prefix=a/',
      '--dst-prefix=b/',
      ...args,
    ) ?? '',
  );

/** Return private-content matches that a `git commit` command would add. */
export function commitFindings(command, cwd) {
  const match = commitPattern.exec(command);
  if (!match) return [];
  let directory = cwd;
  const before = command.slice(0, match.index);
  const steps = [
    ...before.matchAll(new RegExp(String.raw`\bcd\s+(${word})`, 'g')),
    ...match[1].matchAll(new RegExp(String.raw`-C\s+(${word})`, 'g')),
  ];
  for (const [, step] of steps)
    directory = path.resolve(directory, unquote(step));
  const root = checkoutRoot(directory);
  if (!root) return [];

  // The hook runs before the command, so `git add` has not staged files yet.
  const adds = /\bgit\b[^;&|]*\s(?:add|stage)\b/.test(before);
  const all = /\s(?:-[A-Za-z]*[aio][A-Za-z]*|--all|--include|--only|--)\s/.test(
    command.slice(match.index + match[0].length) + ' ',
  );
  const sources = [diff(root, '--cached')];
  if (adds || all) sources.push(diff(root, 'HEAD'));
  if (adds) {
    const untracked = new Map();
    const names = tryGit(
      root,
      'ls-files',
      '-z',
      '--others',
      '--exclude-standard',
    );
    for (const file of (names ?? '').split('\0').filter(Boolean)) {
      const text = readFileSync(path.join(root, file), 'utf8');
      if (!text.includes('\0'))
        untracked.set(
          file,
          text.split('\n').map((line, i) => [i + 1, line]),
        );
    }
    sources.push(untracked);
  }
  const found = new Set();
  for (const files of sources)
    for (const file of scannable(root, [...files.keys()]))
      for (const [number, line] of files.get(file))
        for (const reason of reasonsFor(line))
          found.add(`${file}:${number}: ${reason}`);
  return [...found];
}
