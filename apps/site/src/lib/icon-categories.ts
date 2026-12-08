export type IconCategory = { id: string; name: string; icon: string };
export type IconCategories = {
  categories: (IconCategory & { keywords: string[]; exactNames?: string[] })[];
};

export const uncategorized: IconCategory = {
  id: 'uncategorized',
  name: 'Uncategorized',
  icon: 'grid',
};

function normalizeName(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function isNameList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every(
      (name) =>
        typeof name === 'string' &&
        /^[a-z0-9]+(?:[-_\s]+[a-z0-9]+)*$/i.test(name.trim()),
    ) &&
    new Set(value.map(normalizeName)).size === value.length
  );
}

type CategoryRule = IconCategories['categories'][number];
type CategoryHeader = IconCategory & {
  keywords?: unknown;
  exactNames?: unknown;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const hasOnlyKeys = (value: object, keys: readonly string[]) =>
  Object.keys(value).every((key) => keys.includes(key));
const isLabel = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== '';

function isCategoryHeader(value: unknown): value is CategoryHeader {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['id', 'name', 'icon', 'keywords', 'exactNames']) &&
    typeof value.id === 'string' &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.id) &&
    !['all', uncategorized.id].includes(value.id) &&
    isLabel(value.name) &&
    isLabel(value.icon)
  );
}

function hasRules(category: CategoryHeader): category is CategoryRule {
  return (
    isNameList(category.keywords) &&
    (!('exactNames' in category) || isNameList(category.exactNames))
  );
}

/** Validate the editable rules before categorizing the catalog. */
export function parseIconCategories(value: unknown): IconCategories {
  if (!isRecord(value))
    throw new Error('Expected an icon-categories.json object.');
  const { categories } = value;
  if (
    !Array.isArray(categories) ||
    !hasOnlyKeys(value, ['$schema', 'categories'])
  )
    throw new Error('Expected category definitions with keyword rules.');
  const ids = new Set<string>();
  const names = new Set<string>();
  return {
    categories: categories.map((category: unknown) => {
      if (
        !isCategoryHeader(category) ||
        ids.has(category.id) ||
        names.has(category.name)
      )
        throw new Error(
          'Each category needs a unique ID and name, and a sidebar icon.',
        );
      ids.add(category.id);
      names.add(category.name);
      if (!hasRules(category))
        throw new Error(
          `Invalid rules for ${category.name}; keywords and exactNames must be arrays of unique names or segments.`,
        );
      return category;
    }),
  };
}

/** Match name segments or explicit whole names; allow every matching category. */
export function categorizeIcons<T extends { name: string }>(
  icons: readonly T[],
  config: IconCategories,
) {
  const rules = config.categories.map(({ id, keywords, exactNames = [] }) => ({
    id,
    keywords: new Set(keywords.map(normalizeName)),
    exactNames: new Set(exactNames.map(normalizeName)),
  }));
  const categorized = icons.map((icon) => {
    const name = normalizeName(icon.name);
    // Every run of complete, consecutive name segments.
    const segments = name.split('-');
    const runs: string[] = [];
    for (let start = 0; start < segments.length; start++)
      for (let end = start + 1; end <= segments.length; end++)
        runs.push(segments.slice(start, end).join('-'));
    const memberships = rules
      .filter(
        (rule) =>
          rule.exactNames.has(name) ||
          runs.some((run) => rule.keywords.has(run)),
      )
      .map(({ id }) => id);
    return {
      ...icon,
      categories: memberships.length ? memberships : [uncategorized.id],
    };
  });
  const categories: IconCategory[] = [...config.categories];
  if (categorized.some((icon) => icon.categories.includes(uncategorized.id)))
    categories.push(uncategorized);
  return { categories, icons: categorized };
}

/** Validate sidebar references; unmatched icons are allowed and remain discoverable. */
export function validateCategoryIcons(
  config: IconCategories,
  icons: readonly { name: string }[],
) {
  const names = new Set(icons.map((icon) => icon.name));
  for (const category of config.categories) {
    if (category.icon !== 'grid' && !names.has(category.icon))
      throw new Error(
        `Unknown sidebar icon for ${category.name}: ${category.icon}`,
      );
  }
}
