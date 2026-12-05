import { useLayoutEffect } from 'react';
import { useSearchParams } from 'next/navigation';

/**
 * Reports the URL filters to `useIconFilters`. A static export cannot
 * prerender `useSearchParams`, so this component keeps that limit out of the
 * icon browser. Render it in its own Suspense boundary.
 */
export function IconFilterParams({
  onChange,
}: {
  onChange: (search: string) => void;
}) {
  const search = useSearchParams().toString();
  useLayoutEffect(() => onChange(search), [search, onChange]);
  return null;
}
