import data from '@/data/similar-icons.json';
import { byName, type IconRecord } from '@/lib/catalog';

const similar = new Map(Object.entries(data.similar));

/**
 * Icons whose outline is close to that of the given icon, closest first.
 * The comparison uses shape only, so some results have a different meaning.
 */
export function getSimilarIcons(icon: IconRecord): IconRecord[] {
  return (similar.get(icon.name) ?? []).flatMap((name) => {
    const match = byName.get(name);
    // The list can be older than the catalog until the next generation.
    return match && match.name === name ? [match] : [];
  });
}
