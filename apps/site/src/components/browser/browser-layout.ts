import { cn, type CSSVariables } from '@/lib/utils';

// The icon browser and its skeleton share these classes, so the icons take the
// place of the skeleton without a layout shift.
export const browserRootClassName = '[--icon-browser-max-width:100rem]';
export const browserContainerClassName =
  'mx-auto max-w-(--icon-browser-max-width) min-w-0 px-4 pb-10 sm:px-6';
export const browserColumnsClassName =
  'flex flex-col gap-6 pt-4 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-0 lg:min-h-[calc(100dvh-3.5rem)] lg:grid-cols-[calc(var(--sidebar-width)+1.5rem)_minmax(0,1fr)_auto]';
export const iconGridClassName = cn(
  'icon-grid grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--tile-min-size)),1fr))] gap-2 [--tile-min-size:max(4rem,calc(var(--preview-size)+1rem))] md:[--tile-min-size:clamp(4rem,calc(var(--preview-size)*4),10rem)]',
  // Tiles and placeholders take their height from --tile-height. Small screens
  // have square tiles. Placeholders show a square of the icon size where the
  // icon will be. `tile-placeholder` covers the placeholder elements and, until
  // a filtered link's filters apply, its unfiltered tiles.
  '[--tile-height:var(--tile-min-size)] md:[--tile-height:max(4rem,calc(var(--preview-size)+2.1875rem))] [&>i]:h-(--tile-height)',
  'tile-placeholder:bg-[linear-gradient(var(--hover),var(--hover))] tile-placeholder:bg-size-[var(--preview-size)_var(--preview-size)] tile-placeholder:bg-center tile-placeholder:bg-no-repeat md:tile-placeholder:bg-position-[center_.5rem]',
  // A filtered link shows the unfiltered HTML until hydration. Hide its tiles,
  // so the wrong icons never appear.
  'in-data-icons-pending:[&_.icon-tile]:invisible',
);
export const defaultPreviewSize = 32;
export const previewSizeStyle = (size: number): CSSVariables => ({
  '--preview-size': `${size}px`,
});

// Balances the category rail. The inspector renders it, and so does the
// placeholder that shows while the inspector loads.
export const inspectorGapClassName =
  'hidden [--inspector-resting-gap:0px] md:block lg:[--inspector-resting-gap:calc(var(--sidebar-width)+1.5rem)]';
