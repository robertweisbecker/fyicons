import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import {
  bundleSizeMarker,
  githubApi,
  renderBundleComment,
  validateBundleReport,
} from './lib/bundle-size.mjs';
import { publishReportComment } from './lib/pr-comment.mjs';

export async function publishBundleSize({ report, repository, run, api }) {
  validateBundleReport(report);
  const body = renderBundleComment(report, repository, run.id);
  return publishReportComment({
    report,
    repository,
    run,
    api,
    marker: bundleSizeMarker,
    body,
    events: ['pull_request', 'workflow_dispatch'],
    headSha: run.event === 'pull_request' ? report.head : report.workflowSha,
  });
}

async function main() {
  const bytes = await readFile(process.argv[2]);
  if (bytes.length > 16_384) throw new Error('Bundle report is too large.');
  const event = JSON.parse(
    await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'),
  );
  const result = await publishBundleSize({
    report: JSON.parse(bytes),
    repository: process.env.GITHUB_REPOSITORY,
    run: event.workflow_run,
    api: githubApi(process.env.GITHUB_TOKEN),
  });
  console.log(
    result.skipped
      ? 'Skipped an outdated bundle comparison.'
      : `Updated bundle sizes: ${result.url}`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await main();
