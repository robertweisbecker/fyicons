import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { githubApi } from './lib/bundle-size.mjs';
import { publishReportComment } from './lib/pr-comment.mjs';
import {
  renderSiteComment,
  siteSizeMarker,
  validateSiteReport,
} from './lib/site-size.mjs';

export async function publishSiteSize({ report, repository, run, api }) {
  validateSiteReport(report);
  return publishReportComment({
    report,
    repository,
    run,
    api,
    marker: siteSizeMarker,
    body: renderSiteComment(report, repository, run.id),
  });
}

async function main() {
  const bytes = await readFile(process.argv[2]);
  if (bytes.length > 65_536) throw new Error('Site size report is too large.');
  const event = JSON.parse(
    await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'),
  );
  const result = await publishSiteSize({
    report: JSON.parse(bytes),
    repository: process.env.GITHUB_REPOSITORY,
    run: event.workflow_run,
    api: githubApi(process.env.GITHUB_TOKEN),
  });
  console.log(
    result.skipped
      ? 'Skipped an outdated site size comparison.'
      : `Updated site page sizes: ${result.url}`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await main();
