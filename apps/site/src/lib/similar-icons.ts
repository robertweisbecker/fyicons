import data from '@/data/similar-icons.json';
import { byName, type IconRecord } from '@/lib/catalog';

const similar = new Map(Object.entries(data.similar));

/**
 * Related icons for the given icon, closest first. The generator scores name
 * words, synonyms, categories, and outline: see scripts/generate-search-data.mjs.
 */
export function getSimilarIcons(icon: IconRecord): IconRecord[] {
  return (similar.get(icon.name) ?? []).flatMap((name) => {
    const match = byName.get(name);
    // The list can be older than the catalog until the next generation.
    return match && match.name === name ? [match] : [];
  });
}
