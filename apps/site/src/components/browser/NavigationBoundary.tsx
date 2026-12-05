'use client';

import {
  Suspense,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

const subscribe = () => () => {};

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
  const prerendered = useSyncExternalStore(
    subscribe,
    () => false,
    () => true,
  );
  // Keep the first answer. A later change would remount the route.
  const [inline] = useState(prerendered);
  return inline ? (
    children
  ) : (
    <Suspense fallback={fallback}>{children}</Suspense>
  );
}
