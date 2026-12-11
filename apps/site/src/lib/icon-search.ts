import {
  getIconCategoryLabel,
  getIconDisplayName,
  type IconRecord,
} from '@/lib/catalog';
import searchSynonyms from '@/data/search-synonyms.json';

const synonyms = new Map(Object.entries(searchSynonyms.synonyms));

const byName = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export function searchIcons(
  items: IconRecord[],
  query: string,
  sort: 'alphabetical' | 'relevance' = 'relevance',
  /** Replaces the order by name. Synonym matches still follow text matches. */
  compare?: (a: IconRecord, b: IconRecord) => number,
) {
  const term = query.toLowerCase().trim();
  const words = term.split(/\s+/);
  const matches = (text: string) => words.every((word) => text.includes(word));
  const related = words.map((word) => synonyms.get(word) ?? []);
  /**
   * 0: exact name, 1: name words, 2: any field, 3: a synonym replaces at
   * least one query word, 4: no match.
   */
  function rank(icon: IconRecord) {
    const names = [getIconDisplayName(icon), icon.name, icon.originalName].map(
      (name) => name.toLowerCase(),
    );
    const nameText = names.join(' ');
    if (names.includes(term)) return 0;
    if (matches(nameText)) return 1;
    const fields = `${nameText} ${getIconCategoryLabel(icon)} ${icon.id}`;
    const text = fields.toLowerCase();
    if (matches(text)) return 2;
    // A synonym is a complete word of an icon name: `can` is not in `scan`.
    const nameWords = icon.name.split('-');
    return words.every(
      (word, index) =>
        text.includes(word) ||
        related[index].some((synonym) => nameWords.includes(synonym)),
    )
      ? 3
      : 4;
  }

  const ranked = items
    .map((icon) => ({
      icon,
      rank: rank(icon),
      // Keep numeric suffixes with their word: bell-2-slash sorts as bell2-slash.
      sortName: icon.name.replace(/-(?=\d)/g, ''),
    }))
    .filter((entry) => entry.rank < 4);
  ranked.sort((a, b) => {
    if (sort === 'relevance' && a.rank !== b.rank) return a.rank - b.rank;
    // Icons that match only through a synonym always follow the text matches.
    const synonymOnly = Number(a.rank === 3) - Number(b.rank === 3);
    if (synonymOnly) return synonymOnly;
    const order = compare?.(a.icon, b.icon);
    if (order) return order;
    return byName.compare(a.sortName, b.sortName);
  });
  return ranked.map(({ icon }) => icon);
}
