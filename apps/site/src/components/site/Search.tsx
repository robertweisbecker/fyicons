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

export const searchDialogClassNames = {
  backdrop:
    'fixed inset-0 z-70 bg-black/30 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0',
  popup:
    'fixed inset-x-3 top-[calc(var(--search-viewport-top,0px)+var(--search-top-space))] z-70 flex max-h-[min(40rem,calc(var(--search-viewport-height,100dvh)-var(--search-top-space)-1rem))] flex-col overflow-hidden rounded-3xl bg-dialog text-ink shadow-xl outline-1 outline-offset-(--surface-outline-offset) outline-ink/10 transition-[opacity,transform] duration-200 ease-out [--search-top-space:max(1rem,env(safe-area-inset-top))] data-ending-style:translate-y-2 data-ending-style:opacity-0 data-starting-style:translate-y-2 data-starting-style:opacity-0 sm:inset-x-auto sm:left-1/2 sm:w-[calc(100%-3rem)] sm:max-w-4xl sm:-translate-x-1/2 sm:[--search-top-space:calc(var(--search-viewport-height,100dvh)*0.12)]',
  inputGroup: 'flex h-14 min-w-0 shrink-0 items-center gap-3 ps-6 pe-3',
  input:
    'h-full min-w-0 flex-1 bg-transparent py-0 text-lg outline-none placeholder:text-muted sm:text-sm [&::-webkit-search-cancel-button]:hidden',
};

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
