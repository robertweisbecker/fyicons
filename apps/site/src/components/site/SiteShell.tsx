'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { GlobalSearch } from '@/components/site/Search';
import { SearchTriggerContext } from '@/components/site/SearchTrigger';
import { ToastProvider } from '@/components/ui/toast';
import { TooltipProvider } from '@/components/ui/tooltip';
import { usePreference } from '@ui-sdk/react/preferences';
import { themePreference } from '@/lib/preferences';
import { isEditableTarget } from '@/lib/keyboard';
import { isSameRoute } from '@/lib/navigation';
import type { Theme } from '@/lib/theme';
import {
  IconInspectionProvider,
  useIconInspection,
} from '@/lib/icon-inspection';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <IconInspectionProvider>
      <SiteContent>{children}</SiteContent>
    </IconInspectionProvider>
  );
}

function SiteContent({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const inspection = useIconInspection();
  const { value: theme } = usePreference(themePreference);
  const [searchOpen, setSearchOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement>(null);

  function openSearch(trigger?: HTMLElement) {
    const focused = trigger ?? document.activeElement;
    returnFocus.current =
      focused instanceof HTMLElement && focused !== document.body
        ? focused
        : null;
    // Mount the input inside the tap gesture so mobile browsers can show the keyboard.
    flushSync(() => setSearchOpen(true));
    input.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const apply = ({ value }: { value: Theme }) => {
      document.documentElement.dataset.theme = value;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', value === 'dark' ? '#0a0a0a' : '#f5f5f5');
    };
    apply(themePreference.get());
    return themePreference.subscribe(apply);
  }, []);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isEditableTarget(event.target)) return;
      const shortcut =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slash =
        event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (!shortcut && !slash) return;
      event.preventDefault();
      if (shortcut && searchOpen) setSearchOpen(false);
      else openSearch();
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  });

  return (
    <ToastProvider>
      <TooltipProvider delay={350} closeDelay={100}>
        <div id="site-root" className="pt-(--site-header-height)">
          <a
            href="#main-content"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById('main-content')?.focus();
            }}
            className="sr-only fixed top-2 left-2 z-80 rounded bg-ink px-4 py-3 text-canvas focus:not-sr-only"
          >
            Skip to content
          </a>
          <SiteHeader
            theme={theme}
            toggleTheme={() =>
              themePreference.set(theme === 'dark' ? 'light' : 'dark')
            }
          />
          <GlobalSearch
            open={searchOpen}
            onOpenChange={setSearchOpen}
            inputRef={input}
            returnFocusRef={returnFocus}
            select={(icon) => {
              inspection.inspect(icon.id);
              if (!isSameRoute(pathname, '/icons/')) router.push('/icons/');
            }}
          />
          <main id="main-content" tabIndex={-1}>
            <SearchTriggerContext value={openSearch}>
              {children}
            </SearchTriggerContext>
          </main>
          <SiteFooter />
        </div>
      </TooltipProvider>
    </ToastProvider>
  );
}
