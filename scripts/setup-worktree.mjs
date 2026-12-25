// Gives a new worktree its dependencies. It clones a matching install from
// another worktree of this repository, and runs `npm ci` when there is none.
import { execFileSync } from 'node:child_process';
import { existsSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { matchingInstall } from './lib/worktree-install.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Copy-on-write clones share disk blocks until a file changes. A full copy
// would cost as much disk as an install, so fail instead of copying.
function clone(source, target) {
  const partial = `${target}.partial`;
  rmSync(partial, { recursive: true, force: true });
  try {
    execFileSync(
      'cp',
      process.platform === 'darwin'
        ? ['-cR', source, partial]
        : ['-R', '--reflink=always', source, partial],
      { stdio: 'ignore' },
    );
    renameSync(partial, target);
  } finally {
    rmSync(partial, { recursive: true, force: true });
  }
}

function cloneInstall() {
  const worktrees = execFileSync('git', ['worktree', 'list', '--porcelain'], {
    cwd: root,
    encoding: 'utf8',
  })
    .split('\n')
    .filter((line) => line.startsWith('worktree '))
    .map((line) => line.slice('worktree '.length));
  for (const source of worktrees) {
    if (path.resolve(source) === root) continue;
    const directories = matchingInstall(source, root);
    if (!directories) continue;
    try {
      for (const directory of directories)
        clone(path.join(source, directory), path.join(root, directory));
      return true;
    } catch {
      for (const directory of directories)
        rmSync(path.join(root, directory), { recursive: true, force: true });
      return false;
    }
  }
  return false;
}

if (matchingInstall(root, root)) {
  console.log('Dependencies already match package-lock.json.');
} else if (!existsSync(path.join(root, 'node_modules')) && cloneInstall()) {
  console.log('Cloned the dependencies of another worktree.');
} else {
  console.log('No matching install to clone. Running npm ci.');
  execFileSync('npm', ['ci', '--no-audit', '--no-fund'], {
    cwd: root,
    stdio: 'inherit',
  });
}
