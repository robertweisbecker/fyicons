import { motion } from 'motion/react';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn, type CSSVariables } from '@/lib/utils';
import { Toggle } from '@/components/ui/toggle';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { ToggleIcon } from '@/components/ToggleIcon';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerScroll,
} from '@/components/ui/drawer';
import { CatalogIcon } from '@/components/CatalogIcon';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { IconButton } from '@/components/IconButton';
import { Tooltip } from '@/components/ui/tooltip';
import { IconUsage } from '@/components/browser/IconUsage';
import { IconReleaseInfo } from '@/components/browser/IconReleaseInfo';
import { InspectorResizeHandle } from '@/components/browser/InspectorResizeHandle';
import {
  categoryName,
  getIconDisplayName,
  icons,
  type IconRecord,
} from '@/lib/catalog';
import { getSimilarIcons } from '@/lib/similar-icons';
import { navigationArrowStep } from '@/lib/keyboard';
import { inspectorWidthStore, useStoredValue } from '@/lib/preferences';
import { useMobile, useReducedMotionPreference } from '@/lib/use-media-query';
import { useDrawerPresentation } from '@/lib/use-drawer-presentation';
import type { IconShareLink } from '@/lib/icon-inspection';
import { IconCopyButton } from '@/components/browser/IconCopyButton';
import {
  IconDownloadButton,
  InspectorActions,
} from '@/components/browser/InspectorActions';
import { InspectorLink } from '@/components/browser/InspectorLink';
import { InspectorGap } from '@/components/browser/InspectorGap';
import '@/components/browser/MobileInspector.css';

type Props = {
  item: IconRecord | null;
  visible: IconRecord[];
  selectedIds: string[];
  select: (icon: IconRecord) => void;
  navigate: (step: number) => void;
  close: () => void;
  share: (id: string) => IconShareLink;
  toggleSelection: (id: string) => void;
  finalFocus: () => HTMLElement | false;
  docked: boolean;
  onDockedChange: (docked: boolean) => void;
  onCategoryChange: (category: string) => void;
};
const compactHeight = 112;
const previewHeight = 356;
const snapPoints = [compactHeight, previewHeight, 1];
function IconPreview({ item, grid }: { item: IconRecord; grid: boolean }) {
  return (
    <span
      className={cn(
        'group/preview preview-canvas relative block size-full',
        !grid && 'no-grid',
      )}
    >
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
        <span className="absolute -inset-128 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[8px_8px] group-[.no-grid]/preview:hidden" />
      </span>
      <span className="absolute inset-2 after:pointer-events-none after:absolute after:inset-0 after:outline after:outline-control-accent group-[.no-grid]/preview:after:hidden [&>svg]:relative [&>svg]:size-full">
        <CatalogIcon name={item.id} />
      </span>
    </span>
  );
}
function PreviewGridControl({
  grid,
  setGrid,
}: {
  grid: boolean;
  setGrid: (value: boolean) => void;
}) {
  return (
    <Toggle
      size="sm"
      variant="elevated"
      aria-label="Pixel grid"
      title={grid ? 'Hide grid' : 'Show grid'}
      pressed={grid}
      onPressedChange={setGrid}
      className="surface pointer-events-none shrink-0 opacity-0 transition-opacity duration-150 ease-out group-focus-within/preview-container:pointer-events-auto group-focus-within/preview-container:opacity-100 group-hover/preview-container:pointer-events-auto group-hover/preview-container:opacity-100 pointer-coarse:pointer-events-auto pointer-coarse:opacity-100"
      data-base-ui-swipe-ignore
    >
      <ToggleIcon icon="eye-closed" activeIcon="eye" />
      Grid
    </Toggle>
  );
}
function NativeSizePreview({ item }: { item: IconRecord }) {
  return (
    <div className="flex items-center gap-2">
      <CatalogIcon name={item.id} />
      <span className="font-mono text-xs text-muted tabular-nums">16×16</span>
    </div>
  );
}
function Preview({
  item,
  grid,
  setGrid,
  children,
  className,
  controlsHidden = false,
}: {
  item: IconRecord;
  grid: boolean;
  setGrid: (value: boolean) => void;
  children: ReactNode;
  className?: string;
  controlsHidden?: boolean;
}) {
  return (
    <div
      data-slot="inspector-preview"
      className={cn(
        'group/preview-container relative min-w-0 bg-canvas p-4',
        className,
      )}
    >
      <div
        data-slot="inspector-preview-controls"
        className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2"
        inert={controlsHidden}
        aria-hidden={controlsHidden || undefined}
      >
        <NativeSizePreview item={item} />
        <PreviewGridControl grid={grid} setGrid={setGrid} />
      </div>
      <div data-slot="inspector-preview-art" className="flex justify-center">
        {children}
      </div>
    </div>
  );
}
function Details({
  item,
  actions,
  select,
  onCategoryChange,
}: {
  item: IconRecord;
  actions?: ReactNode;
  select: Props['select'];
  onCategoryChange: Props['onCategoryChange'];
}) {
  const categoriesHeadingId = useId();
  const similarHeadingId = useId();
  const variants = item.duplicate
    ? icons.filter((icon) => icon.baseName === item.baseName)
    : [];
  const similar = getSimilarIcons(item);
  return (
    <div className="flex flex-col gap-5 px-4 py-3">
      {actions}
      <IconUsage item={item} />
      <section
        aria-labelledby={categoriesHeadingId}
        className="flex min-w-0 flex-col gap-2"
      >
        <h3 id={categoriesHeadingId} className="text-xs font-medium">
          Categories
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {item.categories.map((id) => (
            <Badge
              key={id}
              render={<Button variant="unstyled" size="unstyled" />}
              className="max-w-full hover:bg-current/10 active:bg-current/15"
              aria-label={`View ${categoryName(id)} category`}
              onClick={() => onCategoryChange(id)}
            >
              {categoryName(id)}
            </Badge>
          ))}
        </div>
      </section>
      {variants.length > 1 && (
        <section>
          <h3 className="mb-2 text-xs font-medium">Variants</h3>
          <ToggleGroup
            aria-label="Icon variants"
            className="flex-wrap"
            value={[item.id]}
            onValueChange={(values) => {
              const variant = variants.find((icon) => icon.id === values[0]);
              if (variant) select(variant);
            }}
          >
            {variants.map((icon, index) => (
              <Toggle
                key={icon.id}
                value={icon.id}
                variant="outline"
                aria-label={'Compare variant ' + icon.id}
              >
                <CatalogIcon name={icon.id} />
                {index + 1}
              </Toggle>
            ))}
          </ToggleGroup>
        </section>
      )}
      {similar.length > 0 && (
        <section aria-labelledby={similarHeadingId}>
          <h3 id={similarHeadingId} className="mb-2 text-xs font-medium">
            Similar shapes
          </h3>
          <div className="-mx-1.5 flex flex-wrap gap-0.5">
            {similar.map((icon) => (
              <IconButton
                key={icon.id}
                icon={<CatalogIcon name={icon.id} />}
                label={getIconDisplayName(icon)}
                onClick={(event) => {
                  // The next icon has a different list, so this button goes
                  // away. Keep keyboard focus in the inspector.
                  event.currentTarget
                    .closest<HTMLElement>('#inspector')
                    ?.focus({ preventScroll: true });
                  select(icon);
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
type PaginationProps = Pick<Props, 'navigate'> & {
  /** The inspected icon's position in the visible icons, or -1. */
  index: number;
  count: number;
};
function PaginationButtons({ index, count, navigate }: PaginationProps) {
  return (
    <div
      role="group"
      aria-label="Icon pagination"
      className="flex gap-1"
      data-base-ui-swipe-ignore
    >
      <IconButton
        icon="chevron-left"
        label="Previous icon"
        disabled={index <= 0}
        onClick={() => navigate(-1)}
      />
      <IconButton
        icon="chevron-right"
        label="Next icon"
        disabled={index < 0 || index >= count - 1}
        onClick={() => navigate(1)}
      />
    </div>
  );
}
function Pagination(props: PaginationProps) {
  return (
    <footer className="flex shrink-0 items-center justify-between gap-3 py-2 ps-2 pe-5">
      <PaginationButtons {...props} />
      <span aria-live="polite" className="text-xs text-muted tabular-nums">
        {props.index < 0
          ? 'Outside current filters'
          : `${props.index + 1} of ${props.count}`}
      </span>
    </footer>
  );
}
function InspectorTitle({
  item,
  share,
  className,
}: {
  item: IconRecord;
  share: Props['share'];
  className: string;
}) {
  const name = getIconDisplayName(item);
  // SheetTitle and DrawerTitle are the same Base UI drawer title.
  return (
    <SheetTitle className={className} aria-label={name} title={name}>
      <InspectorLink key={item.id} name={name} share={() => share(item.id)} />
    </SheetTitle>
  );
}
// Base UI's popup stops arrow keys, so the icon browser's document listener
// does not receive them from inside the inspector.
function navigateWithArrows(event: KeyboardEvent, navigate: Props['navigate']) {
  const step = navigationArrowStep(event);
  if (step) {
    event.preventDefault();
    navigate(step);
  }
}

export function Inspector(props: Props) {
  // Selection can clear immediately; keep the visible icon until exit ends.
  const [presentation, setPresentation] = useState({
    selectedItem: props.item,
    renderedItem: props.item,
  });
  if (props.item !== presentation.selectedItem) {
    setPresentation({
      selectedItem: props.item,
      renderedItem: props.item ?? presentation.renderedItem,
    });
  }
  return (
    <InspectorView
      {...props}
      item={presentation.renderedItem}
      open={!!props.item}
      onCloseComplete={() => {
        setPresentation((current) =>
          current.selectedItem ? current : { ...current, renderedItem: null },
        );
      }}
    />
  );
}

type SnapPoint = string | number | null;
type LayoutProps = Props & {
  open: boolean;
  index: number;
  grid: boolean;
  setGrid: (value: boolean) => void;
  onOpenChangeComplete: (open: boolean) => void;
};

function InspectorView(
  props: Props & { open: boolean; onCloseComplete: () => void },
) {
  const { onCloseComplete, ...rest } = props;
  const mobile = useMobile();
  const [grid, setGrid] = useState(true);
  const [snapPoint, setSnapPoint] = useState<SnapPoint>(snapPoints[0]);
  const layout = {
    ...rest,
    index: props.visible.findIndex((icon) => icon.id === props.item?.id),
    grid,
    setGrid,
    onOpenChangeComplete: (open: boolean) => {
      if (open) return;
      setSnapPoint(snapPoints[0]);
      onCloseComplete();
    },
  };
  return mobile ? (
    <MobileInspector
      {...layout}
      snapPoint={snapPoint}
      onSnapPointChange={setSnapPoint}
    />
  ) : (
    <DesktopInspector {...layout} />
  );
}

const compactHeightStyle: CSSVariables = {
  '--inspector-compact-height': `${compactHeight}px`,
};

function MobileInspector({
  item,
  index,
  visible,
  grid,
  setGrid,
  snapPoint,
  onSnapPointChange: setSnapPoint,
  ...props
}: LayoutProps & {
  snapPoint: SnapPoint;
  onSnapPointChange: (snapPoint: SnapPoint) => void;
}) {
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  const expanded = snapPoint !== null && snapPoint !== snapPoints[0];
  useDrawerPresentation(
    popup,
    props.open,
    expanded,
    compactHeight,
    previewHeight,
  );
  return (
    <Drawer
      open={props.open}
      modal={expanded}
      disablePointerDismissal
      snapPoints={snapPoints}
      snapPoint={snapPoint}
      snapToSequentialPoints
      onSnapPointChange={setSnapPoint}
      onOpenChange={(open) => {
        if (!open) props.close();
      }}
      onOpenChangeComplete={props.onOpenChangeComplete}
    >
      <DrawerContent
        id="inspector"
        ref={setPopup}
        expanded={expanded}
        style={compactHeightStyle}
        initialFocus={false}
        finalFocus={props.finalFocus}
        onKeyDown={(event) => navigateWithArrows(event, props.navigate)}
      >
        {item && (
          <div className="mobile-inspector-frame pointer-events-auto flex flex-col overflow-hidden rounded-2xl bg-dialog shadow-[0_-8px_32px_-16px_rgb(0_0_0/0.12)] outline-1 outline-offset-(--surface-outline-offset) outline-ink/10">
            <div className="relative z-10 h-9 shrink-0">
              <div
                aria-hidden="true"
                className="flex h-full touch-none items-center justify-center"
              >
                <span className="h-1 w-14 rounded-full bg-border" />
              </div>
              <DrawerClose
                render={
                  <IconButton
                    icon="x"
                    label="Close icon details"
                    className="absolute top-1 left-2"
                    data-base-ui-swipe-ignore
                  />
                }
              />
              <div className="absolute top-1 right-2">
                <PaginationButtons
                  index={index}
                  count={visible.length}
                  navigate={props.navigate}
                />
              </div>
            </div>
            <header className="mobile-inspector-heading relative z-10 shrink-0 bg-dialog">
              <div className="mobile-inspector-metadata flex min-w-0 flex-col items-start justify-center gap-1">
                <InspectorTitle
                  item={item}
                  share={props.share}
                  className="w-full text-sm font-semibold"
                />
                <div className="mobile-inspector-releases" inert={!expanded}>
                  <IconReleaseInfo id={item.id} />
                </div>
              </div>
            </header>
            <DrawerScroll
              className={cn(
                'inspector-scroll min-h-0 flex-1',
                expanded ? 'overflow-y-auto' : 'overflow-clip',
              )}
            >
              <div className="mobile-inspector-hero">
                <Preview
                  item={item}
                  grid={grid}
                  setGrid={setGrid}
                  className="mobile-inspector-preview bg-transparent"
                  controlsHidden={!expanded}
                >
                  <div className="mobile-inspector-art rounded-xl bg-canvas outline outline-line">
                    <Button
                      variant="unstyled"
                      size="unstyled"
                      aria-label={
                        expanded ? 'Collapse preview' : 'Expand preview'
                      }
                      aria-expanded={expanded}
                      onClick={() =>
                        setSnapPoint(expanded ? snapPoints[0] : previewHeight)
                      }
                      className="size-full overflow-hidden rounded-[inherit]"
                    >
                      <IconPreview item={item} grid={grid} />
                    </Button>
                  </div>
                </Preview>
                <div
                  className="mobile-inspector-actions pointer-events-none relative flex items-center justify-end"
                  data-base-ui-swipe-ignore
                >
                  <IconCopyButton
                    key={item.id}
                    item={item}
                    size="lg"
                    showLabel
                    className="mobile-inspector-copy @container/action pointer-events-auto px-0"
                  >
                    <span className="hidden whitespace-nowrap @min-[4rem]/action:inline">
                      SVG
                    </span>
                  </IconCopyButton>
                  <div
                    className="mobile-inspector-download pointer-events-auto"
                    inert={!expanded}
                  >
                    <IconDownloadButton
                      item={item}
                      className="mobile-inspector-download-button w-full overflow-hidden"
                    >
                      <span className="mobile-inspector-download-label whitespace-nowrap">
                        Download
                      </span>
                    </IconDownloadButton>
                  </div>
                </div>
              </div>
              <div inert={!expanded}>
                <Details
                  item={item}
                  select={props.select}
                  onCategoryChange={(category) => {
                    props.onCategoryChange(category);
                    props.close();
                  }}
                />
              </div>
            </DrawerScroll>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}

// Balance the shared 16rem sidebar column plus its 1.5rem gap on desktop.
const defaultInspectorWidth = 280;
const minInspectorWidth = 176;
const maxInspectorWidth = 640;
// The viewport width that a resized inspector leaves to the icons.
const minBrowserWidth = 320;

function DesktopInspector({
  item,
  index,
  visible,
  grid,
  setGrid,
  docked,
  ...props
}: LayoutProps) {
  const [preferredWidth, setPreferredWidth] =
    useStoredValue(inspectorWidthStore);
  // The width while the resize handle is held. The preference saves on release.
  const [draftWidth, setDraftWidth] = useState<number | null>(null);
  const resizing = draftWidth !== null;
  // Keep the limit, not the viewport width: most viewport changes leave the
  // limit as it is, and then nothing renders.
  const [maxWidth, setMaxWidth] = useState(maxInspectorWidth);
  useEffect(() => {
    const update = () =>
      setMaxWidth(
        Math.max(
          minInspectorWidth,
          Math.min(maxInspectorWidth, window.innerWidth - minBrowserWidth),
        ),
      );
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const width = Math.min(
    maxWidth,
    Math.max(
      minInspectorWidth,
      draftWidth ?? preferredWidth ?? defaultInspectorWidth,
    ),
  );
  const popup = useRef<HTMLDivElement>(null);
  const portalContainer = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const inLayout = docked && !!item;
  const widthStyle: CSSVariables = { '--inspector-width': `${width}px` };
  return (
    <>
      <InspectorGap dockedWidth={docked && props.open ? width : undefined} />
      <div
        ref={portalContainer}
        style={widthStyle}
        className="fixed top-(--site-header-height) right-0 z-30 w-(--inspector-width)"
      />
      <Sheet
        open={props.open}
        swipeDirection="right"
        onOpenChange={(open) => {
          if (!open) props.close();
        }}
        onOpenChangeComplete={props.onOpenChangeComplete}
        modal={false}
        disablePointerDismissal
      >
        <SheetContent
          id="inspector"
          ref={popup}
          initialFocus={popup}
          finalFocus={props.finalFocus}
          presentation={inLayout ? 'docked' : 'overlay'}
          className={cn(
            'w-full md:w-(--inspector-width)',
            !inLayout && 'md:top-(--site-header-height)',
          )}
          container={portalContainer}
          backdrop={false}
          onKeyDown={(event) => navigateWithArrows(event, props.navigate)}
          render={
            <motion.div
              layout={!resizing}
              layoutDependency={inLayout}
              layoutRoot
              transition={{
                layout: {
                  duration: reducedMotion ? 0 : 0.24,
                  ease: [0.32, 0.72, 0, 1],
                },
              }}
            />
          }
        >
          {item && (
            <>
              <InspectorResizeHandle
                value={width}
                min={minInspectorWidth}
                max={maxWidth}
                defaultValue={defaultInspectorWidth}
                controls="inspector"
                label="Resize inspector"
                onValueChange={setPreferredWidth}
                onDraftChange={setDraftWidth}
                resizing={resizing}
              />
              <header className="grid shrink-0 cursor-grab grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 border-b border-line p-2 active:cursor-grabbing">
                <InspectorTitle
                  item={item}
                  share={props.share}
                  className="truncate text-base font-semibold"
                />
                <div className="flex shrink-0 gap-0.5">
                  <Tooltip
                    label={docked ? 'Undock inspector' : 'Dock inspector'}
                    side="bottom"
                  >
                    <Toggle
                      size="icon"
                      aria-label="Dock inspector"
                      pressed={docked}
                      onPressedChange={props.onDockedChange}
                    >
                      <ToggleIcon
                        icon="layout-pin"
                        activeIcon="layout-pinned"
                      />
                    </Toggle>
                  </Tooltip>
                  <SheetClose
                    render={
                      <IconButton
                        icon="x"
                        label="Close icon details"
                        tooltipSide="bottom"
                      />
                    }
                  />
                </div>
                <IconReleaseInfo id={item.id} className="col-span-2" />
              </header>
              <DrawerScroll className="inspector-scroll min-h-0 flex-1 overflow-y-auto">
                <Preview
                  item={item}
                  grid={grid}
                  setGrid={setGrid}
                  className="pt-12"
                >
                  <div className="size-36">
                    <IconPreview item={item} grid={grid} />
                  </div>
                </Preview>
                <Details
                  item={item}
                  actions={
                    <InspectorActions
                      item={item}
                      selected={props.selectedIds.includes(item.id)}
                      toggleSelection={() => props.toggleSelection(item.id)}
                    />
                  }
                  select={props.select}
                  onCategoryChange={props.onCategoryChange}
                />
              </DrawerScroll>
              <Pagination
                index={index}
                count={visible.length}
                navigate={props.navigate}
              />
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
