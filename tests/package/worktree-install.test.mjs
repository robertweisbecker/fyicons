import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { matchingInstall } from '../../scripts/lib/worktree-install.mjs';

test('a worktree reuses an install only when it matches the lockfile', async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), 'fyicons-install-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const a = { version: '1.0.0', integrity: 'sha512-a' };
  const nested = { version: '2.0.0', integrity: 'sha512-n' };
  const lock = {
    '': { name: 'workspace' },
    'packages/lib': { version: '3.0.0' },
    'node_modules/lib': { resolved: 'packages/lib', link: true },
    'node_modules/a': a,
    'node_modules/native': {
      version: '1.0.0',
      optional: true,
      os: [process.platform],
      cpu: [process.arch],
    },
    'node_modules/other-os': { version: '1.0.0', optional: true, os: ['none'] },
    'apps/site/node_modules/a': nested,
  };
  const { 'node_modules/other-os': _skipped, ...installed } = lock;
  const match = async (packages) => {
    await mkdir(path.join(root, 'node_modules'), { recursive: true });
    await writeFile(
      path.join(root, 'package-lock.json'),
      JSON.stringify({ packages: lock }),
    );
    await writeFile(
      path.join(root, 'node_modules/.package-lock.json'),
      JSON.stringify({ packages }),
    );
    return matchingInstall(root, root);
  };
  assert.deepEqual(await match(installed), [
    'node_modules',
    'apps/site/node_modules',
  ]);
  const { 'node_modules/a': _missing, ...incomplete } = installed;
  const { 'node_modules/native': _native, ...withoutNative } = installed;
  for (const [reason, packages] of Object.entries({
    'missing package': incomplete,
    'missing optional package for this platform': withoutNative,
    'old version': {
      ...installed,
      'node_modules/a': { ...a, version: '0.9.0' },
    },
    'other content': {
      ...installed,
      'node_modules/a': { ...a, integrity: 'sha512-b' },
    },
    'extra package': { ...installed, 'node_modules/b': a },
  }))
    assert.equal(await match(packages), undefined, reason);
  await rm(path.join(root, 'node_modules'), { recursive: true });
  assert.equal(matchingInstall(root, root), undefined, 'no install');
});
