import { memo, useRef, useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import {
  IconArrowClockwise,
  IconArrowLeft,
  IconArrowRight,
  IconAtomSpiral,
  IconBird,
  IconCarFront,
  IconCaretsMaximize,
  IconCircleUserFill,
  IconEllipsisV,
  IconLock,
  IconMinus,
  IconMusicNote,
  IconPuzzlePiece,
  IconStar,
  IconX,
} from 'fyicons';
import {
  DemoActivityBoundary,
  useNearViewport,
} from '@/components/DeferredContent';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipGroup } from '@/components/ui/tooltip';
import { apps, type AppName } from '@/prototypes/take-a-look/apps';
import { useBrowserSize } from '@/prototypes/take-a-look/use-browser-size';
import '@/prototypes/take-a-look/browser.css';

const browserTabs: Partial<
  Record<AppName, { label?: string; icon?: typeof IconBird }>
> = {
  Design: { label: 'Fyigma' },
  Files: { label: 'Drive', icon: IconCarFront },
  Chat: { icon: IconAtomSpiral },
  Social: { icon: IconBird },
  Media: { icon: IconMusicNote },
};

// Let the app's own container queries reflow the page during a drag.
const Pages = memo(function Pages({
  active,
  visible,
  reloads,
}: {
  active: number;
  visible: boolean;
  reloads: number[];
}) {
  return apps.map(({ name, App }, i) => (
    <Tabs.Panel
      key={name}
      value={i}
      data-app={name}
      keepMounted
      className="look-page min-h-0 flex-1 focus-visible:-outline-offset-2"
    >
      <DemoActivityBoundary active={visible && active === i}>
        <App key={reloads[i]} />
      </DemoActivityBoundary>
    </Tabs.Panel>
  ));
});

export function Browser() {
  const root = useRef<HTMLElement>(null);
  const { visible } = useNearViewport(root);
  const [active, setActive] = useState(0);
  const { bounds, size, pointer, separator, maximized, toggleMaximized } =
    useBrowserSize();
  const changeSize = maximized ? 'Restore window' : 'Maximize window';
  const [reloads, setReloads] = useState(() => apps.map(() => 0));

  return (
    <section
      ref={root}
      aria-label="Icons in use"
      className="mx-auto max-w-250 pb-4"
    >
      <div className="look-browser relative isolate h-(--screen-height) overflow-hidden rounded-2xl border border-border">
        <div ref={bounds} className="absolute inset-4 grid place-items-center">
          <div className="relative" style={size}>
            <Tabs.Root
              value={active}
              onValueChange={(value) => {
                if (typeof value === 'number') setActive(value);
              }}
              className="@container/browser flex h-full min-w-0 flex-col overflow-hidden rounded-xl bg-surface text-ink shadow-2xl ring-1 ring-black/15 dark:ring-white/20"
            >
              <div className="flex shrink-0 items-center gap-2 bg-canvas px-1.5 pt-1.5 @lg/browser:gap-3 @lg/browser:pl-3">
                <div className="flex shrink-0 items-center gap-1.5 pb-1.5 text-black/60 [&_svg]:opacity-0 hover:[&_svg]:opacity-100 has-focus-visible:[&_svg]:opacity-100">
                  <span
                    aria-hidden
                    className="grid size-3 place-items-center rounded-full bg-red-400"
                  >
                    <IconX size={11} />
                  </span>
                  <span
                    aria-hidden
                    className="grid size-3 place-items-center rounded-full bg-yellow-400"
                  >
                    <IconMinus size={11} />
                  </span>
                  <Button
                    size="icon-xs"
                    variant="unstyled"
                    aria-label={changeSize}
                    title={changeSize}
                    onClick={toggleMaximized}
                    className="-mx-1.5 cursor-pointer rounded-full focus-visible:-outline-offset-2"
                  >
                    <span className="grid size-3 place-items-center rounded-full bg-green-500">
                      <IconCaretsMaximize size={11} />
                    </span>
                  </Button>
                </div>
                <Tabs.List
                  activateOnFocus
                  aria-label="Browser tabs"
                  className="flex min-w-0 flex-1 items-end"
                >
                  {apps.map(({ name, Icon, color }, i) => {
                    const { label = name, icon: Favicon = Icon } =
                      browserTabs[name] ?? {};
                    return (
                      <Tabs.Tab
                        key={name}
                        value={i}
                        aria-label={label}
                        title={label}
                        className="look-tab relative flex h-8 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-t-xl text-xs font-medium text-muted hover:text-ink focus-visible:-outline-offset-2 @min-[38rem]/browser:justify-start @min-[38rem]/browser:pl-[7px] data-active:z-1 data-active:bg-surface data-active:text-ink"
                      >
                        <span
                          className={`grid size-4.5 shrink-0 place-items-center rounded-[5px] text-white inset-shadow-[0_1px_1px_#fff4] ${color}`}
                        >
                          <Favicon size={14} />
                        </span>
                        <span className="hidden @min-[38rem]/browser:inline">
                          {label}
                        </span>
                      </Tabs.Tab>
                    );
                  })}
                </Tabs.List>
              </div>
              <TooltipGroup>
                <div className="flex h-11 shrink-0 items-center gap-0.5 border-b border-line px-1.5 text-muted @sm/browser:gap-1 @sm/browser:px-2">
                  <Tooltip label="Previous tab">
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label="Previous tab"
                      onClick={() =>
                        setActive((active + apps.length - 1) % apps.length)
                      }
                    >
                      <IconArrowLeft />
                    </Button>
                  </Tooltip>
                  <Tooltip label="Next tab">
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label="Next tab"
                      onClick={() => setActive((active + 1) % apps.length)}
                    >
                      <IconArrowRight />
                    </Button>
                  </Tooltip>
                  <Tooltip label="Reload tab">
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label="Reload tab"
                      onClick={() =>
                        setReloads((values) =>
                          values.map((count, i) =>
                            i === active ? count + 1 : count,
                          ),
                        )
                      }
                    >
                      <IconArrowClockwise />
                    </Button>
                  </Tooltip>
                  <div className="mx-1 flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-inset px-2.5 text-xs">
                    <IconLock size={14} />
                    <span className="truncate text-ink">
                      {apps[active].address}
                    </span>
                    <IconStar className="ml-auto hidden shrink-0 @sm/browser:block" />
                  </div>
                  <div
                    aria-hidden
                    className="flex shrink-0 items-center gap-3 px-1"
                  >
                    <IconPuzzlePiece className="hidden @sm/browser:block" />
                    <span className="hidden h-4 w-px bg-border @sm/browser:block" />
                    <IconCircleUserFill
                      size={18}
                      className="hidden text-violet-500 @min-[21rem]/browser:block"
                    />
                    <IconEllipsisV />
                  </div>
                </div>
              </TooltipGroup>
              <Pages active={active} visible={visible} reloads={reloads} />
            </Tabs.Root>
            <div className="look-edge" data-edge="left" {...pointer('left')} />
            <div className="look-edge" data-edge="top" {...pointer('top')} />
            <div
              className="look-edge"
              data-edge="right"
              {...pointer('right')}
              {...separator('width')}
            />
            <div
              className="look-edge"
              data-edge="bottom"
              {...pointer('bottom')}
              {...separator('height')}
            />
            <div
              className="look-edge"
              data-edge="corner"
              {...pointer('corner')}
              title="Drag to resize"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
