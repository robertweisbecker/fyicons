'use client';

import { Suspense, useState, type ReactNode } from 'react';
import { useHydrated } from '@/lib/use-hydrated';

/**
 * Shows a fallback while a navigation within the site loads a heavy route. The
 * prerendered page has no Suspense boundary: React sends the content of a large
 * boundary hidden, and the visitor sees the fallback first.
 */
export function NavigationBoundary({
  fallback,
  children,
}: {
  fallback: ReactNode;
  children: ReactNode;
}) {
  const hydrated = useHydrated();
  // Keep the first answer. A later change would remount the route.
  const [inline] = useState(!hydrated);
  return inline ? (
    children
  ) : (
    <Suspense fallback={fallback}>{children}</Suspense>
  );
}
