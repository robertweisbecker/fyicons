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

/**
 * The rank of an icon is the rank of its weakest query word:
 * 0: the query is the name, 1: a complete word of the name,
 * 2: a hand-added synonym, 3: the start of a name word,
 * 4: a complete word of a category, 5: a generated synonym,
 * 6: inside a name word or the start of a category word, 7: no match.
 * Ranks 0 to 3 are strong matches. The others are guesses: a category is
 * broad, generated synonyms are noisy, and `art` inside `chart` is an
 * accident.
 */
const strongRanks = 3;
const noMatch = 7;
/** 0: the query is the name, 1: another strong match, 2: a guess. */
const group = (rank: number) => Number(rank > 0) + Number(rank > strongRanks);
/** A shorter query matches inside too many unrelated words. */
const minPartLength = 3;

const wordsOf = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/);

/**
 * A hand-added synonym is a word of a name, or with a hyphen the start of a
 * name: `sign-in` is `sign-in` and `sign-in-alt`, but not `at-sign`.
 */
const namesIcon = (synonym: string, icon: IconRecord, nameWords: string[]) =>
  nameWords.includes(synonym) ||
  icon.name === synonym ||
  icon.name.startsWith(`${synonym}-`);

export function searchIcons(
  items: IconRecord[],
  query: string,
  sort: 'alphabetical' | 'relevance' = 'relevance',
  /** Replaces the order by name. Strong matches still come first. */
  compare?: (a: IconRecord, b: IconRecord) => number,
) {
  const term = query.toLowerCase().trim();
  // Spaces, hyphens, and other punctuation separate words: `chart-d` is
  // `chart d`, and `&` in `people & users` is not a word. An empty query
  // matches every icon.
  const typedWords = term.split(/[^a-z0-9]+/).filter(Boolean);
  const queryWords = typedWords.length ? typedWords : [''];
  const words = queryWords.map((word) => ({
    word,
    handAdded: related(added, word),
    generated: related(synonyms, word),
  }));
  // Names that start with the first query word, or with a synonym of it, lead
  // their rank: `check-sm` before `bookmark-check`, and `x` first for `close`.
  const leading = [queryWords[0], ...words[0].handAdded];
  // `arrow up` is the name `arrow-up`.
  const phrase = queryWords.join('-');
  function rank(icon: IconRecord) {
    if (
      [icon.name, getIconDisplayName(icon).toLowerCase(), icon.id].includes(
        term,
      ) ||
      icon.name === phrase
    )
      return 0;
    // A synonym is a complete word of an icon name: `can` is not in `scan`.
    const nameWords = icon.name.split('-');
    const categoryWords = wordsOf(getIconCategoryLabel(icon));
    let weakest = 1;
    for (const { word, handAdded, generated } of words) {
      const part = word.length >= minPartLength;
      let wordRank = noMatch;
      if (word === '' || nameWords.includes(word)) wordRank = 1;
      else if (handAdded.some((synonym) => namesIcon(synonym, icon, nameWords)))
        wordRank = 2;
      else if (nameWords.some((nameWord) => nameWord.startsWith(word)))
        wordRank = 3;
      else if (categoryWords.includes(word)) wordRank = 4;
      else if (generated.some((synonym) => nameWords.includes(synonym)))
        wordRank = 5;
      else if (
        part &&
        (nameWords.some((nameWord) => nameWord.includes(word)) ||
          categoryWords.some((categoryWord) => categoryWord.startsWith(word)))
      )
        wordRank = 6;
      weakest = Math.max(weakest, wordRank);
    }
    return weakest;
  }

  const ranked = items
    .map((icon) => ({
      icon,
      rank: rank(icon),
      // `check-sm` before `bookmark-check` for the query `check`.
      leads: leading.some((word) => icon.name.startsWith(word)) ? 0 : 1,
      // Keep numeric suffixes with their word: bell-2-slash sorts as bell2-slash.
      sortName: icon.name.replace(/-(?=\d)/g, ''),
    }))
    .filter((entry) => entry.rank < noMatch);
  ranked.sort((a, b) => {
    if (sort === 'relevance') {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.leads !== b.leads) return a.leads - b.leads;
    }
    // In every order, the icon with the query as its name is first, and the
    // guesses follow the strong matches.
    if (group(a.rank) !== group(b.rank)) return group(a.rank) - group(b.rank);
    const order = compare?.(a.icon, b.icon);
    if (order) return order;
    return byName.compare(a.sortName, b.sortName);
  });
  return ranked.map(({ icon }) => icon);
}
