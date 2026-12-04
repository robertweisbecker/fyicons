import { useEffect, useSyncExternalStore, type RefObject } from 'react';
import { UIIcon } from '@/components/UIIcon';
import { IconButton } from '@/components/IconButton';
import { notify } from '@/components/ui/toast';
import type { IconRecord } from '@/lib/catalog';
import catalogSummary from '@/data/catalog-summary.json';

export type SearchCatalog = Awaited<
  ReturnType<
    typeof import('@/components/site/search-catalog').loadSearchCatalog
  >
>;
let catalogRequest: Promise<SearchCatalog> | undefined;
export function requestSearchCatalog() {
  return (catalogRequest ??= import('@/components/site/search-catalog')
    .then((module) => module.loadSearchCatalog())
    .catch((error) => {
      catalogRequest = undefined;
      throw error;
    }));
}

export const searchPlaceholder = `Search ${catalogSummary.count.toLocaleString('en-US')} icons…`;

export function IconSearch({
  value,
  onValueChange,
  inputRef,
}: {
  value: string;
  onValueChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  return (
    <div
      role="search"
      className="flex h-11 min-w-0 items-center gap-3 rounded-xl bg-surface ps-3 pe-2 shadow-sm outline-1 outline-offset-[--surface-outline-offset] outline-line focus-within:ring-2 focus-within:ring-focus hover:not-focus-within:outline-border"
    >
      <UIIcon name="search" />
      <input
        ref={inputRef}
        type="search"
        aria-label="Search icons"
        placeholder={searchPlaceholder}
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onValueChange('');
        }}
        className="h-full min-w-0 flex-1 bg-transparent py-0 text-base outline-none placeholder:text-muted sm:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <IconButton
          icon="circle-x-fill"
          label="Clear"
          onClick={() => {
            onValueChange('');
            inputRef.current?.focus();
          }}
        />
      )}
    </div>
  );
}

type SearchDialog =
  typeof import('@/components/site/GlobalSearchDialog').GlobalSearchDialog;
let loadedDialog: SearchDialog | undefined;
let dialogRequest: Promise<SearchDialog> | undefined;
const dialogListeners = new Set<() => void>();

function loadSearchDialog() {
  return (dialogRequest ??= import('@/components/site/GlobalSearchDialog').then(
    (module) => {
      loadedDialog = module.GlobalSearchDialog;
      dialogListeners.forEach((listener) => listener());
      return loadedDialog;
    },
    (error) => {
      dialogRequest = undefined;
      throw error;
    },
  ));
}

/** Start loading the search dialog before the user opens it. */
export function preloadGlobalSearch() {
  loadSearchDialog().catch(() => {});
}

function subscribeDialog(listener: () => void) {
  dialogListeners.add(listener);
  return () => {
    dialogListeners.delete(listener);
  };
}

/** Start loading the search dialog once the page is loaded and idle. */
function preloadWhenIdle() {
  let cancel = () => {};
  const idle = () => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadGlobalSearch, {
        timeout: 2000,
      });
      cancel = () => window.cancelIdleCallback(id);
    } else {
      const id = setTimeout(preloadGlobalSearch, 1000);
      cancel = () => clearTimeout(id);
    }
  };
  if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle, { once: true });
  return () => {
    window.removeEventListener('load', idle);
    cancel();
  };
}

// The dialog code stays out of the initial page load. It loads when the page
// is idle, or earlier on intent. If it is not ready when search opens, the
// dialog opens as soon as it loads.
export function GlobalSearch({
  open,
  onOpenChange,
  select,
  inputRef,
  returnFocusRef,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  select: (icon: IconRecord) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  returnFocusRef: RefObject<HTMLElement | null>;
}) {
  const Dialog = useSyncExternalStore(
    subscribeDialog,
    () => loadedDialog,
    () => undefined,
  );
  useEffect(preloadWhenIdle, []);

  const waiting = open && !Dialog;
  useEffect(() => {
    if (!waiting) return;
    let active = true;
    requestSearchCatalog().catch(() => {});
    loadSearchDialog().catch(() => {
      if (!active) return;
      onOpenChange(false);
      notify('Search could not be loaded');
    });
    // Escape cancels the wait, so the dialog does not open after it loads.
    const cancel = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', cancel);
    return () => {
      active = false;
      document.removeEventListener('keydown', cancel);
    };
  }, [waiting, onOpenChange]);

  if (!Dialog) return null;
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      select={select}
      inputRef={inputRef}
      returnFocusRef={returnFocusRef}
    />
  );
}
