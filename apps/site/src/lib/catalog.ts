import compact from '@/data/catalog-runtime.json';
import { decodeCatalog } from '@/lib/catalog-codec';
import {
  categorizeIcons,
  parseIconCategories,
  type IconCategory,
} from '@/lib/icon-categories';
import categoryRules from '../../public/icon-categories.json';

const { icons: catalogIcons, ...catalogMetadata } = decodeCatalog(compact);
export { catalogMetadata };
export { getIconDisplayName } from '@/lib/icon-names';

// The category rules are part of the bundle. The browser does not request them.
const categorized = categorizeIcons(
  catalogIcons,
  parseIconCategories(categoryRules),
);
export type IconRecord = (typeof categorized.icons)[number];
export const icons: IconRecord[] = categorized.icons;
export const categories: IconCategory[] = categorized.categories;
const categoryNames = new Map(categories.map(({ id, name }) => [id, name]));
export const categoryName = (id: string) => categoryNames.get(id) ?? id;
export function getIconCategoryLabel(icon: IconRecord) {
  return icon.categories.map(categoryName).join(' · ');
}
export const byId = new Map(icons.map((icon) => [icon.id, icon]));
export const byName = new Map<string, IconRecord>();
for (const icon of icons) {
  byName.set(icon.name, icon);
  if (!byName.has(icon.baseName)) byName.set(icon.baseName, icon);
  const aliases =
    'aliases' in icon && Array.isArray(icon.aliases) ? icon.aliases : [];
  for (const alias of aliases) {
    if (typeof alias === 'string' && !byName.has(alias))
      byName.set(alias, icon);
  }
}
