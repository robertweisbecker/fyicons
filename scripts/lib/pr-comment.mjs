// Create or update the one bot comment that starts with `marker` on the PR
// in `report`. Skip quietly when the PR has moved on since the report.
export async function publishReportComment({
  report,
  repository,
  run,
  api,
  marker,
  body,
  events = ['pull_request'],
  headSha = report.head,
}) {
  if (
    run.conclusion !== 'success' ||
    run.head_repository?.full_name !== repository ||
    !events.includes(run.event) ||
    headSha !== run.head_sha
  )
    throw new Error('Report does not match its successful workflow.');
  const prPath = `/repos/${repository}/pulls/${report.number}`;
  const isCurrent = (pr) =>
    pr.state === 'open' &&
    pr.head.repo?.full_name === repository &&
    pr.base.repo.full_name === repository &&
    pr.head.sha === report.head &&
    pr.base.sha === report.baseTip;
  if (!isCurrent(await api('GET', prPath))) return { skipped: true };
  const comparison = await api(
    'GET',
    `/repos/${repository}/compare/${report.baseTip}...${report.head}`,
  );
  if (comparison.merge_base_commit?.sha !== report.base)
    throw new Error('Invalid comparison base.');
  let previous;
  for (let page = 1; ; page++) {
    const comments = await api(
      'GET',
      `/repos/${repository}/issues/${report.number}/comments?per_page=100&page=${page}`,
    );
    previous ??= comments.find(
      (comment) =>
        comment.user.login === 'github-actions[bot]' &&
        comment.body.startsWith(marker + '\n'),
    );
    if (comments.length < 100) break;
  }
  if (!isCurrent(await api('GET', prPath))) return { skipped: true };
  const saved = previous
    ? await api(
        'PATCH',
        `/repos/${repository}/issues/comments/${previous.id}`,
        { body },
      )
    : await api(
        'POST',
        `/repos/${repository}/issues/${report.number}/comments`,
        { body },
      );
  return { url: saved.html_url };
}
