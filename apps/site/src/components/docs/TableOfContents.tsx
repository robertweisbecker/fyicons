'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import '@/components/docs/docs-navigation.css';
import { usePathname } from 'next/navigation';
import { DocsMobileNavigation } from '@/components/docs/DocsMobileNavigation';
import { isEditableTarget, isPlainClick } from '@/lib/keyboard';
import { decodeHash } from '@/lib/navigation';

export type DocHeading = { id: string; title: string; level: number };

const SCROLL_SETTLE_MS = 150;
const scrollKeys = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function positionIndicator(list: HTMLUListElement, animate = false) {
  const link = list.querySelector<HTMLAnchorElement>(
    '[aria-current="location"]',
  );
  if (!link || !list.getClientRects().length) return;
  list.toggleAttribute('data-toc-animate', animate);
  list.style.setProperty('--toc-indicator-y', `${link.offsetTop}px`);
}

export function TableOfContents({ headings }: { headings: DocHeading[] }) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | undefined>(headings[0]?.id);
  const list = useRef<HTMLUListElement>(null);
  const previous = useRef({ active, pathname });
  const selection = useRef<{ id: string; settling: boolean } | undefined>(
    undefined,
  );
  const frame = useRef(0);
  const settleTimer = useRef<number | undefined>(undefined);

  const finishSelection = useCallback(() => {
    if (!selection.current?.settling) return;
    window.clearTimeout(settleTimer.current);
    settleTimer.current = undefined;
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    selection.current.settling = false;
    // Preserve the chosen highlight until a later scroll, even at the page bottom.
  }, []);

  const waitForQuiet = useCallback(() => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(finishSelection, SCROLL_SETTLE_MS);
  }, [finishSelection]);

  const selectSection = useCallback(
    (id: string) => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      selection.current = { id, settling: true };
      setActive(id);
      waitForQuiet();
    },
    [waitForQuiet],
  );

  useLayoutEffect(() => {
    if (list.current)
      positionIndicator(
        list.current,
        previous.current.pathname === pathname &&
          previous.current.active !== active,
      );
    previous.current = { active, pathname };
  }, [active, pathname]);

  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(() => positionIndicator(element));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    selection.current = undefined;
    const sections = headings.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const update = () => {
      frame.current = 0;
      if (selection.current?.settling) return;
      selection.current = undefined;
      let current: string | undefined = sections[0]?.id;
      const padding =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) || 0;
      for (const section of sections) {
        const offset =
          padding +
          (parseFloat(getComputedStyle(section).scrollMarginTop) || 0);
        if (section.getBoundingClientRect().top > offset + 1) break;
        current = section.id;
      }
      if (
        Math.ceil(window.scrollY + window.innerHeight) >=
        document.documentElement.scrollHeight - 1
      ) {
        current = sections.at(-1)?.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };
    const scroll = () => {
      if (selection.current?.settling) waitForQuiet();
      else schedule();
    };
    const resize = () => {
      finishSelection();
      schedule();
    };
    const selectHash = () => {
      // An invalid escape stays literal, so existing fragments keep working.
      const id = decodeHash();
      if (!sections.some((section) => section.id === id)) return false;
      // A click's matching hash event can arrive after scrolling has settled.
      if (selection.current?.id !== id) selectSection(id);
      return true;
    };
    const hashChange = () => {
      if (!selectHash()) {
        finishSelection();
        schedule();
      }
    };
    const keyDown = (event: KeyboardEvent) => {
      if (
        !event.defaultPrevented &&
        scrollKeys.has(event.key) &&
        !isEditableTarget(event.target)
      )
        finishSelection();
    };
    if (!selectHash()) update();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('hashchange', hashChange);
    document.addEventListener('scrollend', finishSelection);
    window.addEventListener('wheel', finishSelection, { passive: true });
    window.addEventListener('touchmove', finishSelection, { passive: true });
    window.addEventListener('keydown', keyDown);
    return () => {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = undefined;
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      selection.current = undefined;
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('hashchange', hashChange);
      document.removeEventListener('scrollend', finishSelection);
      window.removeEventListener('wheel', finishSelection);
      window.removeEventListener('touchmove', finishSelection);
      window.removeEventListener('keydown', keyDown);
    };
  }, [headings, finishSelection, selectSection, waitForQuiet]);

  function selectHeading(id: string, event: MouseEvent<HTMLAnchorElement>) {
    if (!event.defaultPrevented && isPlainClick(event)) selectSection(id);
  }

  const links = (
    <ul ref={list} className="docs-toc-list relative border-s-2 border-border">
      {headings.map(({ id, title, level }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            className="relative block py-1 ps-3 pe-0 text-[13px] leading-normal text-muted no-underline focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-[current=location]:text-ink data-[level=3]:ps-6 data-[level=4]:ps-9 [&:hover]:text-ink"
            data-level={level}
            onClick={(event) => selectHeading(id, event)}
          >
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <aside className="sticky top-(--site-header-height) z-20 -mx-4 self-start bg-canvas px-4 lg:top-[calc(var(--site-header-height)+2rem)] lg:col-start-2 lg:row-start-1 lg:mx-0 lg:mt-7 lg:max-h-[calc(100dvh-var(--site-header-height)-4rem)] lg:bg-transparent lg:px-0 lg:pt-0">
      <DocsMobileNavigation
        headings={headings}
        active={active}
        onHeadingSelect={(id) => {
          selectSection(id);
          window.location.hash = encodeURIComponent(id);
        }}
      />
      <nav
        aria-label="On this page"
        className="hidden max-h-[inherit] overflow-y-auto overscroll-contain lg:block"
      >
        {links}
      </nav>
    </aside>
  );
}
