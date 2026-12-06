'use client';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

function pathnameOnly<T extends { url: string }>(event: T): T {
  return { ...event, url: new URL(event.url, window.location.origin).pathname };
}

export function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={pathnameOnly} />
      <SpeedInsights beforeSend={pathnameOnly} />
    </>
  );
}
