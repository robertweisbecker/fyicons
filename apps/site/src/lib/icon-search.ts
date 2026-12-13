import {
  getIconCategoryLabel,
  getIconDisplayName,
  type IconRecord,
} from '@/lib/catalog';

const byName = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export function searchIcons(
  items: IconRecord[],
  query: string,
  sort: 'alphabetical' | 'relevance' = 'relevance',
) {
  const term = query.toLowerCase().trim();
  const words = term.split(/\s+/);
  const matches = (text: string) => words.every((word) => text.includes(word));
  /** 0: exact name, 1: name words, 2: any field, 3: no match. */
  function rank(icon: IconRecord) {
    const names = [getIconDisplayName(icon), icon.name, icon.originalName].map(
      (name) => name.toLowerCase(),
    );
    const nameText = names.join(' ');
    if (names.includes(term)) return 0;
    if (matches(nameText)) return 1;
    const fields = `${nameText} ${getIconCategoryLabel(icon)} ${icon.id}`;
    return matches(fields.toLowerCase()) ? 2 : 3;
  }

  const ranked = items
    .map((icon) => ({
      icon,
      rank: rank(icon),
      // Keep numeric suffixes with their word: bell-2-slash sorts as bell2-slash.
      sortName: icon.name.replace(/-(?=\d)/g, ''),
    }))
    .filter((entry) => entry.rank < 3);
  ranked.sort((a, b) => {
    if (sort === 'relevance' && a.rank !== b.rank) return a.rank - b.rank;
    return byName.compare(a.sortName, b.sortName);
  });
  return ranked.map(({ icon }) => icon);
}
