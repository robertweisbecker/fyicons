'use client';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

function redactEventUrl<T extends { url: string }>(event: T): T {
  const { origin, pathname } = new URL(event.url, window.location.origin);
  return { ...event, url: origin + pathname };
}

export function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={redactEventUrl} />
      <SpeedInsights beforeSend={redactEventUrl} />
    </>
  );
}
