import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog } from '@base-ui/react/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Ref,
  type RefObject,
} from 'react';
import { UIIcon } from '@/components/UIIcon';
import { IconButton } from '@/components/IconButton';
import { Button } from '@/components/ui/button';
import type { IconRecord } from '@/lib/catalog';
import { getIconDisplayName } from '@/lib/icon-names';
import {
  requestSearchCatalog,
  searchDialogClassNames,
  searchPlaceholder,
  type SearchCatalog,
} from '@/components/site/Search';
import Link from 'next/link';

// Divisible by every responsive column count: 3, 4, 6, and 8.
const searchPageSize = 96;

function Search({
  value,
  onValueChange,
  select,
  inputRef,
  attachInput,
}: {
  value: string;
  onValueChange: (value: string) => void;
  select: (icon: IconRecord) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  attachInput: Ref<HTMLInputElement>;
}) {
  const [catalog, setCatalog] = useState<SearchCatalog>();
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setError(false);
    requestSearchCatalog().then(
      (value) => {
        if (active) setCatalog(value);
      },
      () => {
        if (active) setError(true);
      },
    );
    return () => {
      active = false;
    };
  }, [attempt]);
  const [limit, setLimit] = useState(searchPageSize);
  const [highlightedIcon, setHighlightedIcon] = useState<IconRecord>();
  const matches = useMemo(() => catalog?.search(value) ?? [], [catalog, value]);
  const shownCount = Math.min(limit, matches.length);
  const moreCount = Math.min(searchPageSize, matches.length - shownCount);
  return (
    <Autocomplete.Root
      grid
      inline
      open
      items={matches}
      limit={limit}
      filter={null}
      value={value}
      onValueChange={(next, details) => {
        if (details.reason !== 'item-press') {
          setLimit(searchPageSize);
          onValueChange(next);
        }
      }}
      itemToStringValue={getIconDisplayName}
      autoHighlight={false}
      onItemHighlighted={setHighlightedIcon}
    >
      <Autocomplete.InputGroup className={searchDialogClassNames.inputGroup}>
        <UIIcon name="search" size={20} />
        <Autocomplete.Input
          ref={attachInput}
          aria-label="Search all icons"
          placeholder={searchPlaceholder}
          className={searchDialogClassNames.input}
        />
        <Autocomplete.Clear
          aria-label="Clear search"
          tabIndex={0}
          render={<Button variant="ghost" size="sm" />}
        >
          Clear
        </Autocomplete.Clear>
        <Dialog.Close
          render={
            <IconButton
              icon="x"
              variant="fancy"
              className="rounded-full"
              label="Close search"
            />
          }
        />
      </Autocomplete.InputGroup>
      {catalog && (
        <Autocomplete.Empty className="text-center">
          <div className="flex flex-col items-center justify-center gap-3 px-4 py-12">
            <UIIcon name="ghost" size={32} />
            <h3 className="text-lg font-medium">
              Boo! <span className="opacity-50">No matches.</span>
            </h3>
            <p className="">
              Try another search, or{' '}
              <Link
                prefetch={false}
                href="/icons"
                className="text-ink underline decoration-1 underline-offset-4 hover:text-focus"
              >
                view all icons
              </Link>
              .
            </p>
          </div>
        </Autocomplete.Empty>
      )}
      {!catalog && (
        <div role="status" className="p-6 text-sm text-muted">
          {error ? (
            <>
              <p>Search could not be loaded.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setAttempt((value) => value + 1);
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
      )}
      {catalog?.warning && (
        <p role="status" className="px-6 text-sm text-muted">
          {catalog.warning}
        </p>
      )}
      <ScrollArea.Root className="flex flex-1 flex-col">
        <ScrollArea.Viewport className="flex-1">
          <ScrollArea.Content className="min-w-0!">
            <Autocomplete.List
              aria-label="Icon search results"
              className="p-3 empty:hidden sm:p-4"
            >
              {catalog && <catalog.Results select={select} />}
            </Autocomplete.List>
            {matches.length > searchPageSize && (
              <div className="flex justify-center px-4 pb-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={moreCount === 0}
                  focusableWhenDisabled
                  onClick={() =>
                    setLimit((current) => current + searchPageSize)
                  }
                  className="data-disabled:opacity-40"
                >
                  <UIIcon name="arrow-down" size={16} />
                  {moreCount > 0
                    ? `Load ${moreCount} more`
                    : 'All results shown'}
                </Button>
              </div>
            )}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar />
      </ScrollArea.Root>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-4 py-3 text-xs text-muted">
        <Autocomplete.Status className="shrink-0">
          {shownCount < matches.length
            ? `${shownCount.toLocaleString('en-US')} of `
            : ''}
          {matches.length.toLocaleString('en-US')} results
        </Autocomplete.Status>
        <div className="ms-auto flex min-w-0 flex-wrap items-center justify-end gap-x-3 gap-y-2">
          {highlightedIcon && (
            <>
              <span className="flex min-w-0 items-center gap-2">
                <span className="wrap-anywhere">
                  View{' '}
                  <span className="text-ink">
                    {getIconDisplayName(highlightedIcon)}
                  </span>
                </span>
                <kbd aria-label="Enter" className="flex shrink-0 items-center">
                  <UIIcon name="kbd-return" size={12} />
                </kbd>
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ∙
              </span>
            </>
          )}
          <span className="hidden shrink-0 items-center gap-1 sm:flex">
            <kbd aria-label="Left arrow" className="flex items-center">
              <UIIcon name="arrow-left" size={12} />
            </kbd>
            <kbd aria-label="Right arrow" className="flex items-center">
              <UIIcon name="arrow-right" size={12} />
            </kbd>
            <span className="ms-1">Navigate</span>
          </span>
        </div>
      </div>
    </Autocomplete.Root>
  );
}
export function GlobalSearchDialog({
  open,
  onOpenChange,
  select,
  inputRef,
  returnFocusRef,
  onInputReady,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  select: (icon: IconRecord) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  returnFocusRef: RefObject<HTMLElement | null>;
  // Called when this input replaces the loading shell's input.
  onInputReady?: () => void;
}) {
  const [value, setValue] = useState('');
  const selecting = useRef(false);
  const popup = useRef<HTMLDivElement>(null);
  const attachedInput = useRef<HTMLInputElement>(null);
  const inputReady = useRef(onInputReady);
  inputReady.current = onInputReady;

  // Take over the loading shell's text, focus, and selection in the same task,
  // so a mobile keyboard opened by the gesture stays open.
  const attachInput = useCallback(
    (element: HTMLInputElement | null) => {
      const previous = inputRef.current;
      if (!element) {
        if (previous === attachedInput.current) inputRef.current = null;
        attachedInput.current = null;
        return;
      }
      attachedInput.current = element;
      inputRef.current = element;
      if (!previous || previous === element) return;
      const { value, selectionStart, selectionEnd, selectionDirection } =
        previous;
      if (element.value !== value) {
        element.value = value;
        setValue(value);
      }
      if (previous.ownerDocument.activeElement === previous) {
        element.focus({ preventScroll: true });
        element.setSelectionRange(
          selectionStart,
          selectionEnd,
          selectionDirection ?? undefined,
        );
      }
      inputReady.current?.();
    },
    [inputRef],
  );

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    // The software keyboard resizes the visual viewport, not Safari's dvh.
    const update = () => {
      popup.current?.style.setProperty(
        '--search-viewport-height',
        `${viewport.height}px`,
      );
      popup.current?.style.setProperty(
        '--search-viewport-top',
        `${viewport.offsetTop}px`,
      );
    };
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, [open]);
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        selecting.current = false;
        onOpenChange(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className={searchDialogClassNames.backdrop} />
        <Dialog.Popup
          ref={popup}
          initialFocus={inputRef}
          finalFocus={() =>
            selecting.current ? false : returnFocusRef.current
          }
          className={searchDialogClassNames.popup}
        >
          <div className="flex shrink-0 items-center justify-between">
            <Dialog.Title className="sr-only text-sm font-medium">
              Search icons
            </Dialog.Title>
          </div>
          <Search
            value={value}
            onValueChange={setValue}
            inputRef={inputRef}
            attachInput={attachInput}
            select={(icon) => {
              selecting.current = true;
              onOpenChange(false);
              select(icon);
            }}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
