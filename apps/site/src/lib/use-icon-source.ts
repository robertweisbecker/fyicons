import { loadIconSvg } from '@/lib/icon-source';
import { useRetryable } from '@/lib/use-retryable';
import type { CatalogIcon } from '@/lib/catalog-codec';

/** The icon's verified SVG source, loaded on mount. */
export function useIconSource({
  sha256,
  filename,
}: Pick<CatalogIcon, 'sha256' | 'filename'>) {
  return useRetryable(() => loadIconSvg({ sha256, filename }), sha256);
}
