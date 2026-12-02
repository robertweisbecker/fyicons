import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { UIIcon } from '@/components/UIIcon';
import { IconButton } from '@/components/IconButton';
import { Button } from '@/components/ui/button';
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

// Shared by the global search dialog and its loading shell.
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

// Loads the dialog on first use. Until it is ready, a light shell holds the
// focused input so typing can start in the opening gesture.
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
  const [handoff, setHandoff] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const waiting = open && !Dialog;
  if (!open && handoff) setHandoff(false);

  useEffect(() => {
    if (!waiting) return;
    let active = true;
    setFailed(false);
    setHandoff(true);
    requestSearchCatalog().catch(() => {});
    loadSearchDialog().catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [waiting, attempt]);

  return (
    <>
      {Dialog && (
        <Dialog
          open={open}
          onOpenChange={onOpenChange}
          select={select}
          inputRef={inputRef}
          returnFocusRef={returnFocusRef}
          onInputReady={() => setHandoff(false)}
        />
      )}
      {open && (!Dialog || handoff) && (
        <SearchDialogShell
          inputRef={inputRef}
          failed={failed}
          retry={() => setAttempt((value) => value + 1)}
          close={() => {
            onOpenChange(false);
            returnFocusRef.current?.focus();
          }}
        />
      )}
    </>
  );
}

function SearchDialogShell({
  inputRef,
  failed,
  retry,
  close,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  failed: boolean;
  retry: () => void;
  close: () => void;
}) {
  // Keep this ref stable. Re-attaching it could reclaim the shared ref after
  // the dialog input takes over.
  const attachInput = useCallback(
    (element: HTMLInputElement | null) => {
      if (!element) return;
      inputRef.current = element;
      return () => {
        if (inputRef.current === element) inputRef.current = null;
      };
    },
    [inputRef],
  );
  const [hasText, setHasText] = useState(false);
  const backdrop = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const closeShell = useRef(close);
  useLayoutEffect(() => {
    closeShell.current = close;
  });
  // Behave as a modal dialog until the Base UI dialog takes over: the rest of
  // the page is inert, Tab stays in the shell, and Escape closes it from
  // anywhere. Elements added later, such as the Base UI dialog, stay active.
  useLayoutEffect(() => {
    const own = [backdrop.current, popup.current];
    const made = [...document.body.children].filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement &&
        !own.includes(element as HTMLDivElement) &&
        !element.inert,
    );
    for (const element of made) element.inert = true;
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      closeShell.current();
    }
    document.addEventListener('keydown', escape);
    return () => {
      for (const element of made) element.inert = false;
      document.removeEventListener('keydown', escape);
    };
  }, []);
  function containTab(event: React.KeyboardEvent) {
    if (event.key !== 'Tab' || !popup.current) return;
    const controls = [
      ...popup.current.querySelectorAll<HTMLElement>('input, button'),
    ].filter((element) => !element.hasAttribute('disabled'));
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || !last) return;
    const active = document.activeElement;
    if (event.shiftKey ? active === first : active === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
  return createPortal(
    <>
      <div
        ref={backdrop}
        className={searchDialogClassNames.backdrop}
        onClick={close}
      />
      <div
        ref={popup}
        role="dialog"
        aria-modal="true"
        aria-label="Search icons"
        className={searchDialogClassNames.popup}
        onKeyDown={containTab}
      >
        <div className={searchDialogClassNames.inputGroup}>
          <UIIcon name="search" size={20} />
          <input
            ref={attachInput}
            aria-label="Search all icons"
            placeholder={searchPlaceholder}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            onInput={(event) => setHasText(!!event.currentTarget.value)}
            className={searchDialogClassNames.input}
          />
          {hasText && (
            <Button
              variant="ghost"
              size="sm"
              aria-label="Clear search"
              onClick={() => {
                const input = inputRef.current;
                if (input) input.value = '';
                setHasText(false);
                input?.focus({ preventScroll: true });
              }}
            >
              Clear
            </Button>
          )}
          <IconButton
            icon="x"
            variant="fancy"
            className="rounded-full"
            label="Close search"
            onClick={close}
          />
        </div>
        <div role="status" className="p-6 text-sm text-muted">
          {failed ? (
            <>
              <p>Search could not be loaded.</p>
              <Button
                variant="outline"
                onClick={() => {
                  retry();
                  inputRef.current?.focus({ preventScroll: true });
                }}
              >
                Retry search
              </Button>
            </>
          ) : (
            'Loading icons…'
          )}
        </div>
      </div>
    </>,
    document.body,
  );
}
