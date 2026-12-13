'use client';

import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { byId, categories, icons } from '@/lib/catalog';
import { assetPath } from '@/lib/navigation';
import { useIconInspection, type IconShareLink } from '@/lib/icon-inspection';
import {
  emptyIconFilters,
  iconFilterSearch,
  iconsPendingKey,
  readIconFilters,
  type IconFilters,
} from '@/lib/icon-filters';

const names = new Set(icons.map(({ name }) => name));
const categoryIds = new Set(categories.map(({ id }) => id));
const read = (search: string) => readIconFilters(search, categoryIds, names);

/**
 * Next owns routes; the browser history stores this page's filter choices.
 * `searchInput` is the page's search field, which visitors can type in before
 * the page becomes interactive.
 */
export function useIconFilters(
  searchInput: RefObject<HTMLInputElement | null>,
) {
  // Null until IconFilterParams reports the URL. Prerendered HTML and the first
  // render show the unfiltered icons.
  const [search, setSearch] = useState<string | null>(null);
  const state = read(search ?? '');
  const [query, setQuery] = useState(state.query);
  const { id: inspectedId, inspect } = useIconInspection();
  const previousUrlIcon = useRef<string | null | undefined>(undefined);
  const publishedIcon = useRef<string | null | undefined>(undefined);
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (search === null) return;
    const previous = previousUrlIcon.current;
    previousUrlIcon.current = state.icon;
    if (previous === state.icon) return;
    if (publishedIcon.current === state.icon) {
      publishedIcon.current = undefined;
      return;
    }
    // Deep links and browser navigation select an icon. A plain library entry
    // preserves a selection handed over by global search in the shared shell.
    if (state.icon || previous !== undefined) {
      inspect(icons.find(({ name }) => name === state.icon)?.id ?? null);
    }
  }, [search, state.icon, inspect]);

  // Text typed before the page became interactive is in the field but not in
  // React state. Adopt it, and do not let the first URL report clear it.
  const adoptTypedQuery = useEffectEvent(() => {
    const typed = searchInput.current?.value;
    if (typed) changeQuery(typed);
  });
  useLayoutEffect(() => adoptTypedQuery(), []);
  const urlQueryRead = useRef(false);
  useLayoutEffect(() => {
    if (search === null) return;
    const urlQuery = read(search).query;
    const keepTyped = !urlQueryRead.current && !urlQuery;
    urlQueryRead.current = true;
    if (keepTyped) return;
    clearTimeout(pending.current);
    setQuery(urlQuery);
  }, [search]);
  useEffect(() => () => clearTimeout(pending.current), []);

  // The root layout marks filtered links before the first paint. Reveal the
  // icons in the commit that applies the URL filters.
  useLayoutEffect(() => {
    if (search !== null)
      delete document.documentElement.dataset[iconsPendingKey];
  }, [search]);

  function hrefFor(patch: Partial<IconFilters>) {
    const next = { ...read(location.search), query, ...patch };
    return assetPath('/icons/') + iconFilterSearch(next);
  }

  function changeQuery(value: string) {
    setQuery(value);
    clearTimeout(pending.current);
    pending.current = setTimeout(() => update({ query: value }), 200);
  }

  function update(
    patch: Partial<IconFilters>,
    mode: 'push' | 'replace' = 'replace',
  ) {
    clearTimeout(pending.current);
    const href = hrefFor(patch);
    if (href !== location.pathname + location.search) {
      if (mode === 'push') history.pushState(null, '', href);
      else history.replaceState(null, '', href);
    }
  }

  return {
    ...state,
    query,
    onSearchParams: setSearch,
    inspectedId,
    setQuery: changeQuery,
    setCategory: (category: string) => {
      setQuery('');
      update({ category, query: '' }, 'push');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    inspect,
    share: (id: string): IconShareLink => {
      const icon = byId.get(id)?.name ?? null;
      const href = hrefFor({ icon });
      return {
        url: new URL(href, location.origin).href,
        publish: () => {
          publishedIcon.current = icon;
          clearTimeout(pending.current);
          if (href !== location.pathname + location.search)
            history.replaceState(null, '', href);
        },
      };
    },
    reset: () => {
      setQuery('');
      update(emptyIconFilters);
    },
  };
}
