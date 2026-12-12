import { useLayoutEffect, useRef, useState } from 'react';
import { IconApps } from 'fyicons';
import { DesktopBar, WindowLights } from '@/home/desktop/Desktop';
import {
  DemoActivityBoundary,
  useNearViewport,
} from '@/components/DeferredContent';
import { Tooltip, TooltipGroup } from '@/components/ui/tooltip';
import { apps, type AppName } from '@/prototypes/take-a-look/apps';
import '@/prototypes/take-a-look/stack.css';

export function Stack() {
  const [active, setActive] = useState<AppName | null>(null);
  const root = useRef<HTMLElement>(null);
  const { visible } = useNearViewport(root);
  const overview = useRef<HTMLButtonElement>(null);
  const front = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (active) front.current?.focus({ preventScroll: true });
  }, [active]);

  return (
    <section
      ref={root}
      aria-label="Icons in use"
      className="@container/desktop mx-auto max-w-250 pb-4"
      onKeyDown={(event) => {
        if (active && event.key === 'Escape' && !event.defaultPrevented) {
          setActive(null);
          overview.current?.focus({ preventScroll: true });
        }
      }}
    >
      <DemoActivityBoundary active={visible}>
        <div className="look-desktop relative isolate flex h-(--screen-height) flex-col overflow-hidden rounded-2xl border border-border">
          <DesktopBar title={active ?? 'Desktop'} />
          <div
            className="look-workspace relative isolate flex-1"
            data-inspecting={active || undefined}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Return to desktop"
              hidden={!active}
              className="absolute inset-0 cursor-zoom-out"
              onClick={() => setActive(null)}
            />
            {apps.map(({ name, App }) => {
              const focused = active === name;
              return (
                <div
                  key={name}
                  className="look-window"
                  data-window={name}
                  data-focused={focused || undefined}
                >
                  <div
                    ref={focused ? front : undefined}
                    tabIndex={-1}
                    className="h-full rounded-xl focus-visible:outline-2 focus-visible:outline-white"
                    inert={!focused}
                    role="region"
                    aria-label={`${name} window`}
                  >
                    <DemoActivityBoundary active={focused && visible}>
                      <App />
                    </DemoActivityBoundary>
                  </div>
                  <WindowLights />
                  {!focused && (
                    <button
                      type="button"
                      className="absolute inset-0 z-20 cursor-zoom-in rounded-xl"
                      tabIndex={-1}
                      aria-label={`Inspect ${name}`}
                      onClick={() => setActive(name)}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div role="group" aria-label="Desktop dock" className="look-dock">
            <TooltipGroup>
              <Tooltip label="Show all windows">
                <button
                  ref={overview}
                  type="button"
                  aria-label="Show all windows"
                  aria-pressed={!active}
                  className="bg-slate-500"
                  onClick={() => setActive(null)}
                >
                  <IconApps />
                </button>
              </Tooltip>
              <span
                aria-hidden="true"
                className="mx-0.5 h-6 w-px bg-white/40"
              />
              {apps.map(({ name, Icon, color }) => (
                <Tooltip key={name} label={name}>
                  <button
                    type="button"
                    aria-label={name}
                    aria-pressed={active === name}
                    className={color}
                    onClick={() => setActive(active === name ? null : name)}
                  >
                    <Icon />
                  </button>
                </Tooltip>
              ))}
            </TooltipGroup>
          </div>
        </div>
      </DemoActivityBoundary>
    </section>
  );
}
