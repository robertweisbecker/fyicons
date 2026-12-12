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
 * accident. The `relevance` sort puts the lower ranks first.
 */
const noMatch = 7;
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

/** Edits (insert, delete, replace, swap) to change one word into another. */
function editDistance(a: string, b: string) {
  let previous: number[] = [];
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (same ? 0 : 1),
        i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]
          ? previous[j - 2] + 1
          : Infinity,
      );
    }
    previous = row;
    row = next;
  }
  return row[b.length];
}

const endings = ['ing', 'es', 'ed', 's', 'd'];
/** A shorter word has too many neighbours: `cat` is one edit from `cut`. */
const minTypoLength = 4;
/** Longer words can have two wrong letters. */
const twoEditLength = 8;

/** `filled` is `fill`, and `deleting` is `delete`. */
const stemOf = (word: string, test: (stem: string) => boolean) =>
  endings
    .filter((ending) => word.length - ending.length >= 2)
    .filter((ending) => word.endsWith(ending))
    .flatMap((ending) => {
      const stem = word.slice(0, -ending.length);
      return [stem, `${stem}e`];
    })
    .find(test);

/**
 * The query with each unknown word replaced by a known word: the word
 * without a plural or verb ending (`stars`, `filled`), or the nearest word
 * (`calender`). Null when no word changes.
 */
function correctQuery(items: IconRecord[], queryWords: string[]) {
  // Each name word, with the number of icons that have it.
  const nameWords = new Map<string, number>();
  for (const icon of items) {
    for (const word of icon.name.split('-'))
      nameWords.set(word, (nameWords.get(word) ?? 0) + 1);
  }
  const names = [...nameWords.keys()];
  const inNames = (word: string) =>
    names.some((nameWord) => nameWord.startsWith(word));
  const known = new Set([
    ...names,
    ...Object.keys(added),
    ...Object.keys(synonyms),
  ]);
  function nearest(word: string) {
    if (word.length < minTypoLength) return undefined;
    let best: string | undefined;
    let bestDistance = word.length >= twoEditLength ? 2 : 1;
    let bestCount = -1;
    for (const candidate of known) {
      // A typo in the first letter is rare, and `mail` is not `nail`.
      if (candidate[0] !== word[0]) continue;
      if (Math.abs(candidate.length - word.length) > bestDistance) continue;
      const distance = editDistance(word, candidate);
      const count = nameWords.get(candidate) ?? 0;
      // For the same distance, the word in more icon names: `foldr` is
      // `folder`, not `fold`.
      const better =
        distance < bestDistance ||
        (distance === bestDistance &&
          (count > bestCount ||
            (count === bestCount && best !== undefined && candidate < best)));
      if (!better) continue;
      best = candidate;
      bestDistance = distance;
      bestCount = count;
    }
    return best;
  }
  const corrected = queryWords.map(
    (word) =>
      (inNames(word) ? word : undefined) ??
      stemOf(word, (stem) => nameWords.has(stem)) ??
      (known.has(word) ? word : undefined) ??
      stemOf(word, (stem) => known.has(stem)) ??
      nearest(word) ??
      word,
  );
  const query = corrected.join(' ');
  return query === queryWords.join(' ') ? null : query;
}

/**
 * - `relevance`: the best matches first.
 * - `alphabetical`: by name, or by `compare`.
 * When a query finds nothing, the search runs again with plural endings
 * removed and typing errors corrected.
 */
export function searchIcons(
  items: IconRecord[],
  query: string,
  sort: 'alphabetical' | 'relevance' = 'relevance',
  /** Replaces the order by name when the sort is not `relevance`. */
  compare?: (a: IconRecord, b: IconRecord) => number,
): IconRecord[] {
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
    const order = compare?.(a.icon, b.icon);
    if (order) return order;
    return byName.compare(a.sortName, b.sortName);
  });
  if (!ranked.length && typedWords.length) {
    const corrected = correctQuery(items, typedWords);
    // The corrected words are known words, so this runs one time only.
    if (corrected) return searchIcons(items, corrected, sort, compare);
  }
  return ranked.map(({ icon }) => icon);
}
