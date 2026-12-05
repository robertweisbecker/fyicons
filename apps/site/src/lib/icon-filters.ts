export type IconFilters = {
  category: string;
  query: string;
  icon: string | null;
};

export const emptyIconFilters: IconFilters = {
  category: 'all',
  query: '',
  icon: null,
};

export function readIconFilters(
  search: string,
  categoryIds: ReadonlySet<string> | null,
  iconNames: ReadonlySet<string>,
): IconFilters {
  const params = new URLSearchParams(search);
  const category = params.get('category') ?? 'all';
  const icon = params.get('icon');
  return {
    category: !categoryIds || categoryIds.has(category) ? category : 'all',
    query: params.get('q') ?? '',
    icon: icon && iconNames.has(icon) ? icon : null,
  };
}

/**
 * The `dataset` key of the root element's `data-icons-pending` attribute. The
 * root layout sets it on a filtered link, and `useIconFilters` removes it. The
 * `in-data-icons-pending` and `tile-placeholder` styles read the attribute.
 */
export const iconsPendingKey = 'iconsPending';

/**
 * True when a URL search narrows the icon list, as `iconFilterSearch` writes
 * it. The root layout also runs this function inline before hydration, so it
 * uses only browser globals.
 */
export function hasListFilters(search: string) {
  const params = new URLSearchParams(search);
  return !!params.get('q') || (params.get('category') ?? 'all') !== 'all';
}

export function iconFilterSearch({ category, query, icon }: IconFilters) {
  const params = new URLSearchParams();
  if (category !== 'all') params.set('category', category);
  if (query) params.set('q', query);
  if (icon) params.set('icon', icon);
  return params.size ? `?${params}` : '';
}
