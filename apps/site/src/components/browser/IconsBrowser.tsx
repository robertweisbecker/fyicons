'use client';
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Popover } from '@base-ui/react/popover';
import { cn } from '@/lib/utils';
import { CatalogIcon } from '@/components/CatalogIcon';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SelectedIconsDialog } from '@/components/browser/SelectedIconsDialog';
import { IconSearch } from '@/components/site/Search';
import { searchIcons } from '@/lib/icon-search';
import { IconGrid } from '@/components/browser/IconGrid';
import { IconTiles } from '@/components/browser/IconTiles';
import {
  browserColumnsClassName,
  browserRootClassName,
  browserContainerClassName,
  defaultPreviewSize,
} from '@/components/browser/browser-layout';
import { InspectorGap } from '@/components/browser/InspectorGap';
import { PreviewSizeControl } from '@/components/browser/PreviewSizeControl';
import { IconFilterParams } from '@/components/browser/IconFilterParams';
import { useIconFilters } from '@/lib/use-icon-filters';
import {
  CategoryMenu,
  CategorySidebar,
} from '@/components/browser/CategorySidebar';
import { notify } from '@/components/ui/toast';
import { byId, categories, icons, type IconRecord } from '@/lib/catalog';
import { getCategoryOptions } from '@/lib/category-options';
import { downloadSelected } from '@/lib/downloads';
import { usePreference } from '@ui-sdk/react/preferences';
import {
  inspectorDockedPreference,
  selectedIdsStore,
  useStoredValue,
} from '@/lib/preferences';
import { useMobile } from '@/lib/use-media-query';
import { navigationArrowStep } from '@/lib/keyboard';
import { getIconReleaseOrder } from '@/lib/icon-releases';

const sortOptions = {
  alphabetical: { label: 'Name (A to Z)', icon: 'sort-down' },
  addedAt: { label: 'Newest', icon: 'fire-alt-fill' },
  updatedAt: { label: 'Last updated', icon: 'history' },
  relevance: { label: 'Relevance', icon: 'view-text' },
};
type SortOption = keyof typeof sortOptions;
type IconSort = Exclude<SortOption, 'relevance'>;
const sortItem = (value: SortOption) => ({ ...sortOptions[value], value });
const sortItems = (['alphabetical', 'addedAt', 'updatedAt'] as const).map(
  sortItem,
);
const searchSortItems = [sortItem('relevance'), ...sortItems];

/**
 * A search starts in order of relevance. A different sort stays until the
 * search is cleared.
 */
function useRelevance(searching: boolean) {
  const [off, setOff] = useState(false);
  if (!searching && off) setOff(false);
  return [searching && !off, setOff] as const;
}

/** Relevance is an option only while a search has results. */
function sortChoice(sort: IconSort, byRelevance: boolean, available: boolean) {
  const value: SortOption = byRelevance && available ? 'relevance' : sort;
  return { value, items: available ? searchSortItems : sortItems };
}
const categoryOptions = getCategoryOptions(icons, categories);

// The inspector and its animation library load after the page becomes
// interactive. The prerendered page keeps the inspector's markup.
const Inspector = lazy(() =>
  import('@/components/browser/Inspector').then((module) => ({
    default: module.Inspector,
  })),
);

// The sidebar and the display popover each render one, so each needs its own ID.
function FilledVariantsSwitch(props: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="flex items-center justify-between gap-3 text-xs text-ink"
    >
      Show filled variants
      <Switch id={id} size="sm" {...props} />
    </label>
  );
}

export function IconsBrowser() {
  const mobile = useMobile();
  const search = useRef<HTMLInputElement>(null);
  const filters = useIconFilters(search);
  const { query, category, inspectedId, setQuery, setCategory } = filters;
  const activeCategory = query.trim() ? 'all' : category;
  const [showFilled, setShowFilled] = useState(true);
  const [previewSize, setPreviewSize] = useState(defaultPreviewSize);
  const [sort, setSort] = useState<IconSort>('alphabetical');
  const searching = query.trim() !== '';
  const [byRelevance, setRelevanceOff] = useRelevance(searching);
  const inspectorDocked =
    usePreference(inspectorDockedPreference).value === 'true';
  const gridAnchor = useRef<{ element: HTMLElement; top: number } | null>(null);
  const [selectedIds, setSelectedIds] = useStoredValue(selectedIdsStore);
  const [packing, setPacking] = useState(false);
  const lastSelected = useRef<string | null>(null);
  const visible = useMemo(() => {
    const field = sort === 'addedAt' ? 'added' : 'updated';
    return searchIcons(
      icons.filter(
        (icon) =>
          (activeCategory === 'all' ||
            icon.categories.includes(activeCategory)) &&
          (showFilled || !icon.name.split('-').includes('fill')),
      ),
      query,
      byRelevance ? 'relevance' : 'alphabetical',
      sort === 'alphabetical'
        ? undefined
        : (a, b) =>
            getIconReleaseOrder(b.id, field) - getIconReleaseOrder(a.id, field),
    );
  }, [query, activeCategory, showFilled, sort, byRelevance]);
  const { value: shownSort, items: shownSortItems } = sortChoice(
    sort,
    byRelevance,
    searching && visible.length > 0,
  );
  const selectedIcons = useMemo(
    () =>
      selectedIds.flatMap((id) => {
        const icon = byId.get(id);
        return icon ? [icon] : [];
      }),
    [selectedIds],
  );
  const current = byId.get(inspectedId ?? '') ?? null;
  // Keep the inspected tile visible when only the icon grid changes columns.
  function preserveGridPosition(preferredId = inspectedId) {
    if (mobile) return;
    const headerBottom =
      document.querySelector('.icon-browser-tools')?.getBoundingClientRect()
        .bottom ?? 0;
    const isVisible = (tile: HTMLElement) => {
      const rect = tile.getBoundingClientRect();
      return rect.top >= headerBottom && rect.bottom <= window.innerHeight;
    };
    const preferred = document.querySelector<HTMLElement>(
      '.icon-tile[data-id="' + preferredId + '"]',
    );
    const element =
      preferred && isVisible(preferred)
        ? preferred
        : Array.from(document.querySelectorAll<HTMLElement>('.icon-tile')).find(
            isVisible,
          );
    if (element)
      gridAnchor.current = {
        element,
        top: element.getBoundingClientRect().top,
      };
  }
  // Apply a saved anchor in the commit that changes the columns.
  useLayoutEffect(() => {
    const anchor = gridAnchor.current;
    if (!anchor) return;
    gridAnchor.current = null;
    if (anchor.element.isConnected)
      window.scrollBy(
        0,
        anchor.element.getBoundingClientRect().top - anchor.top,
      );
  });
  function closeInspector() {
    if (inspectorDocked) preserveGridPosition();
    filters.inspect(null);
  }
  function changeInspectorDocked(docked: boolean) {
    preserveGridPosition();
    inspectorDockedPreference.set(docked ? 'true' : 'false');
  }
  function select(icon: IconRecord) {
    if (!current && inspectorDocked) preserveGridPosition(icon.id);
    lastSelected.current = icon.id;
    filters.inspect(icon.id);
  }
  function navigate(step: number) {
    const index = visible.findIndex((icon) => icon.id === inspectedId);
    const nextIndex = index + step;
    if (index < 0 || nextIndex < 0 || nextIndex >= visible.length) return;
    const next = visible[nextIndex];
    select(next);
    if (!mobile)
      document
        .querySelector<HTMLElement>('[data-id="' + next.id + '"]')
        ?.scrollIntoView({ block: 'nearest' });
  }
  function toggleSelection(id: string) {
    if (mobile) return;
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id],
    );
  }
  async function exportSelected() {
    if (mobile || !selectedIcons.length) return false;
    setPacking(true);
    try {
      await downloadSelected(selectedIcons);
      return true;
    } catch {
      notify('Download failed. Please try again.');
      return false;
    } finally {
      setPacking(false);
    }
  }
  function reset() {
    filters.reset();
    setShowFilled(true);
    search.current?.focus();
  }
  // Tiles are memoized. Give them handlers that keep their identity and read
  // the state of the latest render.
  const tileHandlers = {
    inspect: (icon: IconRecord) =>
      inspectedId === icon.id ? closeInspector() : select(icon),
    toggleSelection,
    // While the inspector is open, it shows the tile that has focus.
    followFocus: (id: string) => {
      const icon = byId.get(id);
      if (inspectedId && icon) select(icon);
    },
  };
  const latestTileHandlers = useRef(tileHandlers);
  useLayoutEffect(() => {
    latestTileHandlers.current = tileHandlers;
  });
  const inspectTile = useCallback(
    (icon: IconRecord) => latestTileHandlers.current.inspect(icon),
    [],
  );
  const toggleTile = useCallback(
    (id: string) => latestTileHandlers.current.toggleSelection(id),
    [],
  );
  const followTileFocus = useCallback(
    (id: string) => latestTileHandlers.current.followFocus(id),
    [],
  );
  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      const step = navigationArrowStep(event);
      if (inspectedId && step) {
        event.preventDefault();
        navigate(step);
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  });
  const sortControl = (
    <Select
      size="sm"
      items={shownSortItems}
      value={shownSort}
      onValueChange={(value) => {
        if (value === null) return;
        setRelevanceOff(value !== 'relevance' && searching);
        if (value !== 'relevance') setSort(value);
      }}
    >
      <SelectTrigger
        data-icon-sort
        aria-label={`Sort icons by ${sortOptions[shownSort].label}`}
        variant="text"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent aria-label="Sort icons by">
        {shownSortItems.map(({ value, label, icon }) => (
          <SelectItem
            key={value}
            value={value}
            data-sort-value={value}
            leading={<CatalogIcon name={icon} className="text-muted" />}
          >
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
  const displayOptions = (
    <>
      <div className="flex items-center justify-between gap-3 text-xs text-ink md:hidden">
        <span>Sort</span>
        {sortControl}
      </div>
      <PreviewSizeControl value={previewSize} onChange={setPreviewSize} />
      <FilledVariantsSwitch
        checked={showFilled}
        onCheckedChange={setShowFilled}
      />
    </>
  );
  return (
    <div
      className={cn(
        browserRootClassName,
        current && 'max-md:pb-[calc(12rem+env(safe-area-inset-bottom))]',
      )}
    >
      <Suspense fallback={null}>
        <IconFilterParams onChange={filters.onSearchParams} />
      </Suspense>
      <div className={browserContainerClassName}>
        <div id="icons" className={browserColumnsClassName}>
          <CategorySidebar
            options={categoryOptions}
            value={activeCategory}
            onValueChange={setCategory}
            displayControls={displayOptions}
          />
          <div className="w-full min-w-0">
            <h1 className="sr-only">Icons</h1>
            <div className="icon-browser-tools sticky top-(--site-header-height) z-20 -mx-1 flex items-center gap-2 bg-canvas px-1 py-4">
              <div className="min-w-0 flex-1">
                <IconSearch
                  value={query}
                  onValueChange={setQuery}
                  inputRef={search}
                />
              </div>
              <div className="shrink-0 lg:hidden">
                <Popover.Root>
                  <Popover.Trigger
                    aria-label="Display options"
                    render={
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-11 rounded-xl data-popup-open:bg-hover"
                      />
                    }
                  >
                    <CatalogIcon name="sliders" />
                  </Popover.Trigger>
                  <Popover.Portal>
                    <Popover.Positioner
                      align="end"
                      sideOffset={8}
                      collisionPadding={16}
                      className="z-70"
                    >
                      <Popover.Popup
                        data-display-popover=""
                        className="flex w-60 max-w-[calc(100vw-2rem)] flex-col gap-5 rounded-xl bg-surface p-4 text-ink shadow-xl outline-1 outline-ink/10 [&>div]:w-full"
                      >
                        <Popover.Title className="sr-only">
                          Display options
                        </Popover.Title>
                        {displayOptions}
                      </Popover.Popup>
                    </Popover.Positioner>
                  </Popover.Portal>
                </Popover.Root>
              </div>
            </div>
            {/* The search row is h-11 with py-4, so this row sticks directly below it. */}
            <div className="sticky top-[calc(var(--site-header-height)+4.75rem)] z-20 -mx-1 mb-4 flex min-h-9 items-center justify-between gap-x-2 bg-canvas px-1 pb-2 text-xs text-muted before:pointer-events-none before:absolute before:inset-x-0 before:top-full before:h-4 before:bg-linear-to-b before:from-canvas before:to-transparent">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="hidden shrink-0 md:block">{sortControl}</div>
                <CategoryMenu
                  options={categoryOptions}
                  value={activeCategory}
                  onValueChange={setCategory}
                />
              </div>
              <p
                role="status"
                aria-label="Matching icons"
                className="shrink-0 tabular-nums in-data-icons-pending:invisible"
              >
                {visible.length.toLocaleString('en-US')}{' '}
                {visible.length === 1 ? 'icon' : 'icons'}
              </p>
              {/* CSS hides this in the prerendered HTML on small screens. */}
              <div className="hidden md:contents">
                {!mobile && (
                  <SelectedIconsDialog
                    icons={selectedIcons}
                    onRemove={toggleSelection}
                    onClear={() => setSelectedIds([])}
                    onDownload={exportSelected}
                    packing={packing}
                  />
                )}
              </div>
            </div>
            <IconGrid previewSize={previewSize}>
              <IconTiles
                icons={visible}
                inspectedId={inspectedId}
                selectedIds={selectedIdSet}
                inspect={inspectTile}
                toggleSelection={mobile ? undefined : toggleTile}
                followFocus={followTileFocus}
              />
            </IconGrid>
            {!visible.length && (
              <div className="flex min-h-70 flex-col items-center justify-center gap-4">
                <CatalogIcon name="search" />
                <h2 className="text-lg font-semibold">No matching icons</h2>
                <p className="text-sm text-muted">
                  Try another search or filter.
                </p>
                <Button variant="outline" onClick={reset}>
                  Reset filters
                </Button>
              </div>
            )}
          </div>
          <Suspense fallback={<InspectorGap />}>
            <Inspector
              item={current}
              visible={visible}
              selectedIds={selectedIds}
              select={select}
              navigate={navigate}
              close={closeInspector}
              share={filters.share}
              docked={inspectorDocked}
              onDockedChange={changeInspectorDocked}
              onCategoryChange={setCategory}
              toggleSelection={toggleSelection}
              finalFocus={() =>
                document.querySelector<HTMLElement>(
                  '[data-id="' + lastSelected.current + '"]',
                ) ??
                search.current ??
                false
              }
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
