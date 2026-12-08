'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import { useShortcutHint } from '@ui-sdk/react/shortcuts';
import { IconSearch, IconKbdCommandK } from 'fyicons';

import { Button } from '@/components/ui/button';

export const SearchTriggerContext = createContext<
  ((trigger: HTMLElement) => void) | null
>(null);

const subscribe = () => () => {};

export function SearchTrigger({ iconCount }: { iconCount: number }) {
  const openSearch = useContext(SearchTriggerContext);
  const hint = useShortcutHint('mod+k');
  // The static HTML cannot know the platform, so show no keys until hydration.
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (!openSearch) {
    throw new Error('SearchTrigger must be rendered within SiteShell.');
  }

  return (
    <Button
      variant="neutral"
      size="lg"
      aria-haspopup="dialog"
      aria-keyshortcuts={hint.ariaKeyshortcuts}
      className="w-full justify-start text-muted"
      onClick={(event) => openSearch(event.currentTarget)}
    >
      <IconSearch />
      <span>Search {iconCount.toLocaleString('en-US')} icons…</span>
      {hydrated && (
        <kbd
          aria-hidden="true"
          className="ms-auto inline-flex items-center gap-0.5 rounded-full px-1.5 py-px font-normal max-md:hidden"
        >
          {hint.ariaKeyshortcuts === 'Meta+K' ? (
            <IconKbdCommandK size="20" />
          ) : (
            hint.text
          )}
        </kbd>
      )}
    </Button>
  );
}
