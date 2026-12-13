// POC: a study of the sheet shadow under the iOS Safari toolbar. The styles
// file explains why a fixed shadow stops at the toolbar. `?shadow=<mode>` or
// the switcher above the open sheet picks a mode, and the tab keeps it.
import { useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import styles from '@/components/browser/prototype-shadow.module.css';

const modes = [
  'fixed',
  'tucked',
  'page-js',
  'page-scroll',
  'top-layer',
] as const;
export type ShadowMode = (typeof modes)[number];

const labels: Record<ShadowMode, string> = {
  fixed: 'Fixed',
  tucked: 'Tucked',
  'page-js': 'Page · JS',
  'page-scroll': 'Page · scroll',
  'top-layer': 'Top layer',
};

const storageKey = 'fyicons:inspector-shadow';
const defaultMode: ShadowMode = 'page-scroll';

function isShadowMode(value: string | null): value is ShadowMode {
  return modes.some((mode) => mode === value);
}

function storedMode() {
  try {
    return sessionStorage.getItem(storageKey);
  } catch {
    // Storage can be unavailable, for example in a locked-down WebView.
    return null;
  }
}

function storeMode(mode: ShadowMode) {
  try {
    sessionStorage.setItem(storageKey, mode);
  } catch {
    // The URL still carries the mode for this load.
  }
}

/** Reads the mode once, in the browser: the URL first, then the tab. */
export function readShadowMode(): ShadowMode {
  const fromUrl = new URLSearchParams(location.search).get('shadow');
  if (isShadowMode(fromUrl)) {
    storeMode(fromUrl);
    return fromUrl;
  }
  const saved = storedMode();
  return isShadowMode(saved) ? saved : defaultMode;
}

/** Scroll-driven animations with a length range: Safari 26 and later. */
export function supportsScrollFollow() {
  return (
    CSS.supports('animation-timeline: scroll(root block)') &&
    CSS.supports('animation-range: 0px 1px')
  );
}

/** The class that the sheet frame takes in each mode. */
export function frameShadowClass(mode: ShadowMode) {
  if (mode === 'tucked') return styles.tucked;
  if (mode === 'page-js' || mode === 'page-scroll') return styles.ring;
  return undefined;
}

/**
 * Draws the sheet shadow in the scrolling page, under the fixed sheet. Each
 * frame copies the sheet frame's box. In `scroll` mode a scroll-driven
 * animation adds the scroll offset; in `js` mode the script adds it.
 */
export function PageShadow({
  frame,
  follow,
  tracking,
}: {
  frame: RefObject<HTMLElement | null>;
  follow: 'js' | 'scroll';
  /** True while the sheet is open or animates closed. */
  tracking: boolean;
}) {
  const anchor = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shadow = box.current;
    if (!tracking || !shadow) return undefined;
    let last = '';
    let request = requestAnimationFrame(function place() {
      request = requestAnimationFrame(place);
      const origin = anchor.current?.getBoundingClientRect();
      const target = frame.current;
      if (!origin) return;
      if (!target) {
        shadow.style.opacity = '0';
        last = '';
        return;
      }
      const rect = target.getBoundingClientRect();
      // The bottom of the fixed drawer viewport is the edge where Safari stops
      // drawing fixed boxes.
      const edge =
        target.closest('[data-slot="drawer-viewport"]')?.getBoundingClientRect()
          .bottom ?? innerHeight;
      // As the sheet leaves through that edge, the shadow fades with it. The
      // box also stops at the edge, so it never makes the page longer.
      const overshoot = Math.max(0, rect.bottom - edge);
      const height = Math.max(0, Math.min(rect.height, edge - rect.top));
      const opacity = Math.max(0, 1 - overshoot / 48);
      const x = rect.left - origin.left;
      const y = rect.top - origin.top - (follow === 'scroll' ? scrollY : 0);
      const radius = getComputedStyle(target).borderRadius;
      const next = `${x} ${y} ${rect.width} ${height} ${opacity} ${radius}`;
      if (next === last) return;
      last = next;
      shadow.style.width = `${rect.width}px`;
      shadow.style.height = `${height}px`;
      shadow.style.translate = `${x}px ${y}px`;
      shadow.style.borderRadius = radius;
      shadow.style.opacity = `${opacity}`;
    });
    return () => {
      cancelAnimationFrame(request);
      shadow.style.opacity = '0';
    };
  }, [tracking, follow, frame]);

  return createPortal(
    <div ref={anchor} aria-hidden className={styles.anchor}>
      <div ref={box} className={styles.shadow} data-follow={follow} />
    </div>,
    document.body,
  );
}

/** Buttons above the open sheet. A choice reloads the page with the mode. */
export function ShadowSwitcher({
  mode,
  note,
}: {
  mode: ShadowMode;
  /** Shown after the active mode, for example when it falls back. */
  note?: string;
}) {
  return createPortal(
    <div
      role="group"
      aria-label="Sheet shadow study"
      className={styles.switcher}
    >
      {modes.map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === mode}
          className={cn(value === mode && note && 'italic')}
          onClick={() => {
            storeMode(value);
            const url = new URL(location.href);
            url.searchParams.set('shadow', value);
            location.replace(url);
          }}
        >
          {labels[value]}
          {value === mode && note ? ` (${note})` : ''}
        </button>
      ))}
    </div>,
    document.body,
  );
}
