'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { useSearchParams } from 'next/navigation';
import { byId, categories, icons } from '@/lib/catalog';
import {
  getCategoryReadiness,
  useCategoryReadiness,
} from '@/lib/category-readiness';
import { assetPath } from '@/lib/navigation';
import { useIconInspection, type IconShareLink } from '@/lib/icon-inspection';
import {
  emptyIconFilters,
  iconFilterSearch,
  readIconFilters,
  type IconFilters,
} from '@/lib/icon-filters';

const names = new Set(icons.map(({ name }) => name));
function read(search: string) {
  return readIconFilters(
    search,
    getCategoryReadiness().status === 'loading'
      ? null
      : new Set(categories.map(({ id }) => id)),
    names,
  );
}

/**
 * Reports the URL filters to `useIconFilters`. A static export cannot
 * prerender `useSearchParams`, so this component keeps that limit out of the
 * icon browser. Render it in its own Suspense boundary.
 */
export function IconFilterParams({
  onChange,
}: {
  onChange: (search: string) => void;
}) {
  const search = useSearchParams().toString();
  useLayoutEffect(() => onChange(search), [search, onChange]);
  return null;
}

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
  const categoryReadiness = useCategoryReadiness();
  const state = read(search ?? '');
  const [query, setQuery] = useState(state.query);
  const inspection = useIconInspection();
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
      inspection.inspect(
        icons.find(({ name }) => name === state.icon)?.id ?? null,
      );
    }
  }, [search, state.icon, inspection.inspect]);

  // Text typed before the page became interactive is in the field but not in
  // React state. Adopt it, and do not let the first URL report clear it.
  useLayoutEffect(() => {
    const typed = searchInput.current?.value;
    if (typed) changeQuery(typed);
  }, []);
  const synced = useRef(false);
  useLayoutEffect(() => {
    if (search === null) return;
    const urlQuery = read(search).query;
    const keepTyped = !synced.current && !urlQuery;
    synced.current = true;
    if (keepTyped) return;
    clearTimeout(pending.current);
    setQuery(urlQuery);
  }, [search]);
  useEffect(() => () => clearTimeout(pending.current), []);

  // The root layout marks filtered links before the first paint. Reveal the
  // icons when the filters and their category rules are known.
  const settled =
    search !== null &&
    (categoryReadiness.status !== 'loading' || !iconFilterSearch(state));
  const waiting =
    search !== null &&
    !settled &&
    document.documentElement.dataset.iconsPending !== undefined;
  useLayoutEffect(() => {
    if (settled) delete document.documentElement.dataset.iconsPending;
  }, [settled]);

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
    return new URL(href, location.origin).href;
  }

  return {
    ...state,
    query,
    categoryReadiness,
    waiting,
    onSearchParams: setSearch,
    inspectedId: inspection.id,
    setQuery: changeQuery,
    setCategory: (category: string) => {
      update({ category, query: '' }, 'push');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    inspect: inspection.inspect,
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
    reset: () => update(emptyIconFilters),
  };
}
