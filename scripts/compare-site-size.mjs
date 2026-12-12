import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  measureSite,
  renderSiteComment,
  validateSiteReport,
} from './lib/site-size.mjs';

// Build the website at the PR merge-base and at the PR head, and measure both
// with this checkout's measurement code.
const repository = process.env.GITHUB_REPOSITORY;
const number = Number(process.env.SITE_SIZE_PR);
const baseTip = process.env.SITE_SIZE_BASE;
const head = process.env.SITE_SIZE_HEAD;
if (
  !/^[\w.-]+\/[\w.-]+$/.test(repository) ||
  !Number.isSafeInteger(number) ||
  number < 1 ||
  ![baseTip, head].every((sha) => /^[a-f0-9]{40}$/.test(sha))
)
  throw new Error('A repository, PR number, and PR revisions are required.');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
for (const sha of [baseTip, head]) git('fetch', '--no-tags', 'origin', sha);
const base = git('merge-base', baseTip, head);
const root = await mkdtemp(path.join(tmpdir(), 'fyicons-site-size-'));
const report = {
  version: 1,
  number,
  base,
  baseTip,
  head,
  tools: { node: process.versions.node },
};
try {
  for (const [side, sha] of [
    ['before', base],
    ['after', head],
  ]) {
    const directory = path.join(root, side);
    git('worktree', 'add', '--detach', directory, sha);
    try {
      for (const args of [
        ['ci', '--no-audit', '--no-fund'],
        ['run', 'build'],
      ])
        execFileSync('npm', args, { cwd: directory, stdio: 'inherit' });
      report[side] = await measureSite(path.join(directory, 'apps/site'));
      if (side === 'after')
        report.tools.next = JSON.parse(
          await readFile(
            path.join(directory, 'node_modules/next/package.json'),
            'utf8',
          ),
        ).version;
    } finally {
      git('worktree', 'remove', '--force', directory);
    }
  }
  validateSiteReport(report);
  const output = path.resolve('artifacts/site-size');
  await mkdir(output, { recursive: true });
  await writeFile(
    path.join(output, 'report.json'),
    JSON.stringify(report, null, 2) + '\n',
  );
  const markdown = renderSiteComment(
    report,
    repository,
    process.env.GITHUB_RUN_ID,
  );
  await writeFile(path.join(output, 'summary.md'), markdown);
  if (process.env.GITHUB_STEP_SUMMARY)
    await writeFile(process.env.GITHUB_STEP_SUMMARY, markdown);
  console.log(markdown);
} finally {
  await rm(root, { recursive: true, force: true });
}
