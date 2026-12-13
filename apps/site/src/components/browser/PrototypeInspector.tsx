// POC: the inspector study from `prototypes/inspector`, fed with catalog icons
// in place of its samples. The sheet markup follows `InspectorStudy.tsx`; the
// styles and the wheel gesture are the study's own files.
import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  createDrawerController,
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  type SnapPoint,
} from '@ui-sdk/react/drawer';
import { Toggle } from '@ui-sdk/react/toggle';
import { IconGrid, IconX } from 'fyicons';
import { CatalogIcon } from '@/components/CatalogIcon';
import { IconCopyButton } from '@/components/browser/IconCopyButton';
import { IconDownloadButton } from '@/components/browser/InspectorActions';
import { buttonVariants } from '@/components/ui/button';
import {
  categoryName,
  getIconCategoryLabel,
  getIconDisplayName,
  type IconRecord,
} from '@/lib/catalog';
import { getIconReleases } from '@/lib/icon-releases';
import {
  frameShadowClass,
  PageShadow,
  readShadowMode,
  ShadowSwitcher,
  supportsScrollFollow,
} from '@/components/browser/prototype-shadow';
import { cn, type CSSVariables } from '@/lib/utils';
import { bindInspectorWheel } from '@/prototypes/inspector/inspector-wheel';
import styles from '@/prototypes/inspector/inspector.module.css';

const peek = '6rem';
const medium = 0.5;
const stops: SnapPoint[] = [peek, medium, 1];
const detentHeights: CSSVariables = {
  '--peek-height': peek,
  '--medium-height': `${medium * 100}dvh`,
};
const iconButton = cn(
  buttonVariants({ size: 'icon', variant: 'neutral' }),
  'rounded-full',
);

// The study gives each sample one of four papers. Catalog icons have none, so
// the ID picks one, and an icon keeps its paper.
const papers = ['moss', 'sand', 'lilac', 'sky'] as const;
function paperOf(id: string) {
  let sum = 0;
  for (const character of id) sum += character.charCodeAt(0);
  return papers[sum % papers.length];
}

function DrawingDetails({ item }: { item: IconRecord }) {
  const releases = getIconReleases(item.id);

  return (
    <div className="grid gap-6 pt-5 pb-[max(2rem,env(safe-area-inset-bottom))] *:min-w-0">
      <section>
        <h3 className="mb-2 font-semibold">Preview sizes</h3>
        <div className="grid grid-cols-4 divide-x divide-line rounded-2xl bg-ink/[0.035] py-3">
          {[16, 24, 32, 48].map((size) => (
            <figure
              key={size}
              className="grid grid-rows-[3.5rem_auto] place-items-center gap-1"
            >
              <CatalogIcon name={item.id} size={size} />
              <figcaption className="text-xs text-(--text-secondary)">
                {size} px
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section>
        <h3 className="mb-2 font-semibold">Drawing details</h3>
        <dl className="divide-y divide-line rounded-2xl bg-ink/[0.035] px-4 text-sm [&_dt]:text-(--text-secondary) [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:gap-4 [&>div]:py-3">
          <div>
            <dt>Last updated</dt>
            <dd>{releases?.updated ?? '—'}</dd>
          </div>
          <div>
            <dt>Added</dt>
            <dd>{releases?.added ?? '—'}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd className="text-end">{getIconCategoryLabel(item)}</dd>
          </div>
        </dl>
      </section>
      <section>
        <h3 className="mb-2 font-semibold">React</h3>
        <pre className="overflow-x-auto rounded-2xl bg-ink/[0.035] p-4 text-[0.8125rem] leading-relaxed">
          <code>{`import { ${item.componentName} } from 'fyicons';\n\n<${item.componentName} size={16} />`}</code>
        </pre>
      </section>
    </div>
  );
}

function Sheet({
  item,
  frame,
  snapPoint,
  expanded,
  className,
}: {
  item: IconRecord;
  frame: RefObject<HTMLDivElement | null>;
  snapPoint: SnapPoint | null;
  expanded: boolean;
  className?: string;
}) {
  const scroll = useRef<HTMLDivElement>(null);
  const compact = snapPoint === peek;
  const category = item.categories.length
    ? categoryName(item.categories[0])
    : 'Icon';

  useEffect(() => {
    if (!expanded && scroll.current) scroll.current.scrollTop = 0;
  }, [expanded]);

  return (
    <div
      className={cn(styles.frame, className)}
      ref={frame}
      data-color={paperOf(item.id)}
    >
      <DrawerHandle
        className="relative z-2 mx-auto flex h-5 w-36 shrink-0 cursor-grab touch-none justify-center rounded-full pt-1.25 active:cursor-grabbing"
        aria-label="Resize inspector"
      >
        <span aria-hidden className="h-1.25 w-9 rounded-full bg-ink/30" />
      </DrawerHandle>
      <div className={styles.bar}>
        <div className={styles.title}>
          <DrawerTitle className="truncate text-xl leading-tight font-semibold tracking-[-0.035em]">
            {getIconDisplayName(item)}
          </DrawerTitle>
          <DrawerDescription className="truncate text-[0.8125rem] leading-5 text-(--text-secondary)">
            {category} · 16 × 16 px
          </DrawerDescription>
        </div>
        <DrawerClose
          className={cn(iconButton, 'absolute end-0 top-0.5 size-11')}
          aria-label="Close inspector"
        >
          <IconX />
        </DrawerClose>
      </div>
      <div
        data-inspector-scroll=""
        ref={scroll}
        className={cn(
          styles.scroll,
          'min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain',
        )}
      >
        <div className={styles.preview}>
          <span aria-hidden className={styles.grid} />
          <CatalogIcon name={item.id} size={144} className={styles.art} />
          <Toggle
            defaultPressed
            disabled={compact}
            aria-hidden={compact || undefined}
            aria-label="Pixel grid"
            className={cn(iconButton, styles.gridButton)}
          >
            <IconGrid />
          </Toggle>
        </div>
        <div inert={compact}>
          <DrawingDetails item={item} />
        </div>
      </div>
      <div className={styles.actions}>
        <div className={styles.actionRow}>
          <IconCopyButton
            item={item}
            size="default"
            showLabel
            className={cn(buttonVariants(), 'w-full rounded-full px-2')}
          >
            <span className={styles.copyLabel}>Copy SVG</span>
          </IconCopyButton>
          <div inert={compact} className={styles.download}>
            <IconDownloadButton
              item={item}
              className="w-full gap-1.5 px-2 [&>svg]:size-4"
            >
              Download
            </IconDownloadButton>
          </div>
        </div>
      </div>
    </div>
  );
}

// Safari on iOS tints its bars from pinned boxes at the page edges, and stops
// reading them while anything is in the top layer. There the drawer stays in
// the page, and boxes at the edges give Safari the bar colors.
function usePageLayer(
  open: boolean,
  frame: RefObject<HTMLElement | null>,
  allowed: boolean,
) {
  // This inspector renders only in the browser, after the page hydrates.
  const [active] = useState(
    () =>
      allowed &&
      (('CSS' in globalThis && CSS.supports('-webkit-touch-callout', 'none')) ||
        new URLSearchParams(location.search).has('page-layer')),
  );
  const tint = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return undefined;
    const keep = (event: Event) => {
      if (
        'newState' in event &&
        event.newState === 'open' &&
        event.target instanceof Element &&
        event.target.matches(
          '[data-slot="drawer-viewport"], [data-slot="drawer-backdrop"]',
        )
      )
        event.preventDefault();
    };
    document.addEventListener('beforetoggle', keep, true);
    document.documentElement.dataset.inspectorLayer = 'page';
    return () => {
      document.removeEventListener('beforetoggle', keep, true);
      delete document.documentElement.dataset.inspectorLayer;
    };
  }, [active]);
  useEffect(() => {
    if (!active || !open) return undefined;
    let request = requestAnimationFrame(function follow() {
      request = requestAnimationFrame(follow);
      const sheet = frame.current?.parentElement;
      if (!sheet || !tint.current) return;
      const dim = getComputedStyle(sheet).getPropertyValue('--inspector-dim');
      if (tint.current.style.getPropertyValue('--dim') !== dim)
        tint.current.style.setProperty('--dim', dim);
    });
    return () => cancelAnimationFrame(request);
  }, [active, open, frame]);
  return { active, tint };
}

export function PrototypeInspector({
  item,
  open,
  close,
  finalFocus,
  onOpenChangeComplete,
}: {
  /** The icon to show. It stays set while the sheet closes. */
  item: IconRecord | null;
  open: boolean;
  close: () => void;
  finalFocus: () => HTMLElement | false;
  onOpenChangeComplete: (open: boolean) => void;
}) {
  const [controller] = useState(() => createDrawerController());
  const frame = useRef<HTMLDivElement>(null);
  // POC: the shadow study. The mode is read once per page load.
  const [shadow] = useState(() => {
    const mode = readShadowMode();
    const follow: 'js' | 'scroll' = supportsScrollFollow() ? 'scroll' : 'js';
    return {
      mode,
      follow,
      fellBack: mode === 'page-scroll' && follow === 'js',
    };
  });
  // The shadow follows the sheet until its exit animation ends.
  const [settledClosed, setSettledClosed] = useState(!open);
  const tracking = open || !settledClosed;
  useEffect(
    () =>
      open
        ? bindInspectorWheel(() => frame.current, controller, stops)
        : undefined,
    [controller, open],
  );
  const pageLayer = usePageLayer(open, frame, shadow.mode !== 'top-layer');

  return (
    <Drawer
      controller={controller}
      open={open}
      snapPoints={stops}
      modalAbove={peek}
      expandOnScroll
      onOpenChange={(next) => {
        if (!next) close();
      }}
      onOpenChangeComplete={(next) => {
        setSettledClosed(!next);
        onOpenChangeComplete(next);
      }}
    >
      <DrawerBackdrop className={cn(styles.backdrop, 'fixed inset-0')} />
      {open && pageLayer.active && (
        <>
          <div ref={pageLayer.tint} aria-hidden className={styles.tint} />
          <div aria-hidden className={styles.floor} />
        </>
      )}
      {(shadow.mode === 'page-js' || shadow.mode === 'page-scroll') && (
        <PageShadow
          frame={frame}
          follow={shadow.mode === 'page-scroll' ? shadow.follow : 'js'}
          tracking={tracking}
        />
      )}
      {open && (
        <ShadowSwitcher
          mode={shadow.mode}
          note={shadow.fellBack ? 'JS fallback' : undefined}
        />
      )}
      <DrawerContent
        id="inspector"
        className={styles.sheet}
        style={detentHeights}
        initialFocus="content"
        finalFocus={() => finalFocus() || null}
        onKeyDown={(event) => {
          if (
            event.currentTarget.getAttribute('aria-modal') === 'true' &&
            (event.key === '/' ||
              ((event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === 'k'))
          ) {
            event.stopPropagation();
          }
        }}
      >
        {({ snapPoint, expanded }) =>
          item && (
            <Sheet
              key={item.id}
              item={item}
              frame={frame}
              snapPoint={snapPoint}
              expanded={expanded}
              className={frameShadowClass(shadow.mode)}
            />
          )
        }
      </DrawerContent>
    </Drawer>
  );
}
