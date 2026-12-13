import { useLayoutEffect } from 'react';
import { useSearchParams } from 'next/navigation';

/**
 * Reports the URL filters to `useIconFilters` after hydration. Keep this
 * component in its own Suspense boundary so Next.js can prerender the grid.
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
