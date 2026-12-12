import {
  getIconCategoryLabel,
  getIconDisplayName,
  type IconRecord,
} from '@/lib/catalog';
import searchSynonyms from '@/data/search-synonyms.json';

// Hand-added words from apps/site/search-synonyms.json, then generated words.
const added: Record<string, string[]> = searchSynonyms.added;
const synonyms: Record<string, string[]> = searchSynonyms.synonyms;
const related = (table: Record<string, string[]>, word: string) =>
  Object.hasOwn(table, word) ? table[word] : [];

const byName = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

/** The rank of an icon that only a generated synonym finds. */
const synonymRank = 5;

export function searchIcons(
  items: IconRecord[],
  query: string,
  sort: 'alphabetical' | 'relevance' = 'relevance',
  /** Replaces the order by name. Generated synonym matches still come last. */
  compare?: (a: IconRecord, b: IconRecord) => number,
) {
  const term = query.toLowerCase().trim();
  const words = term.split(/\s+/).map((word) => ({
    word,
    handAdded: related(added, word),
    generated: related(synonyms, word),
  }));
  /**
   * The rank of an icon is the rank of its weakest query word:
   * 0: the query is the exact name, 1: a complete word of the name,
   * 2: a hand-added synonym, 3: part of a name, 4: part of another field,
   * 5: a generated synonym, 6: no match.
   * Hand-added synonyms come before partial matches: `bot` then lists the
   * agent icons before the `bottom` icons.
   */
  function rank(icon: IconRecord) {
    const names = [getIconDisplayName(icon), icon.name, icon.originalName].map(
      (name) => name.toLowerCase(),
    );
    if (names.includes(term)) return 0;
    const nameText = names.join(' ');
    const fields = `${nameText} ${getIconCategoryLabel(icon)} ${icon.id}`;
    const text = fields.toLowerCase();
    // A synonym is a complete word of an icon name: `can` is not in `scan`.
    const nameWords = icon.name.split('-');
    let weakest = 1;
    for (const { word, handAdded, generated } of words) {
      let wordRank = 6;
      if (word === '' || nameWords.includes(word)) wordRank = 1;
      else if (handAdded.some((synonym) => nameWords.includes(synonym)))
        wordRank = 2;
      else if (nameText.includes(word)) wordRank = 3;
      else if (text.includes(word)) wordRank = 4;
      else if (generated.some((synonym) => nameWords.includes(synonym)))
        wordRank = synonymRank;
      weakest = Math.max(weakest, wordRank);
    }
    return weakest;
  }

  const ranked = items
    .map((icon) => ({
      icon,
      rank: rank(icon),
      // Keep numeric suffixes with their word: bell-2-slash sorts as bell2-slash.
      sortName: icon.name.replace(/-(?=\d)/g, ''),
    }))
    .filter((entry) => entry.rank <= synonymRank);
  ranked.sort((a, b) => {
    if (sort === 'relevance' && a.rank !== b.rank) return a.rank - b.rank;
    // Icons that only a generated synonym finds always come last.
    const synonymOnly =
      Number(a.rank === synonymRank) - Number(b.rank === synonymRank);
    if (synonymOnly) return synonymOnly;
    const order = compare?.(a.icon, b.icon);
    if (order) return order;
    return byName.compare(a.sortName, b.sortName);
  });
  return ranked.map(({ icon }) => icon);
}
