import catalogSummary from '@/data/catalog-summary.json';
import { lazyModule } from '@/lib/lazy-module';

// Shared by the page search and the global search dialog. The dialog code
// imports this small module, not Search.tsx, which loads the dialog.

export const searchCatalog = lazyModule(() =>
  import('@/components/site/search-catalog').then((module) =>
    module.loadSearchCatalog(),
  ),
);

export const searchPlaceholder = `Search ${catalogSummary.count.toLocaleString('en-US')} icons…`;
