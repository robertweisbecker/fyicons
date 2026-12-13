import type { IconCategory } from '@/lib/icon-categories';

export type CategoryOption = {
  value: string;
  label: string;
  icon: string;
  count: number;
};

/** The category filters in display order, with the number of icons in each. */
export function getCategoryOptions(
  icons: readonly { name: string; categories: readonly string[] }[],
  categories: readonly IconCategory[],
): CategoryOption[] {
  const names = new Set(icons.map(({ name }) => name));
  const counts = new Map<string, number>();
  for (const icon of icons) {
    for (const id of icon.categories) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const options = categories.map((category) => ({
    value: category.id,
    label: category.name,
    icon: names.has(category.icon) ? category.icon : 'tag',
    count: counts.get(category.id) ?? 0,
  }));
  options.sort((a, b) => a.label.localeCompare(b.label, 'en'));
  return [
    { value: 'all', label: 'All', icon: 'grid', count: icons.length },
    ...options,
  ];
}
