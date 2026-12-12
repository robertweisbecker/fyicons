import type { ComponentType } from 'react';
import { useRef, useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import {
  DemoActivityBoundary,
  DeferredModule,
  useNearViewport,
} from '@/components/DeferredContent';
import { desktopApps as apps } from '@/home/desktop/apps';
import { DesktopBar, WindowLights } from '@/home/desktop/Desktop';
import '@/home/desktop/DesktopShowcase.css';

type AppId = (typeof apps)[number]['id'];

const appLoaders: Record<AppId, () => Promise<ComponentType>> = {
  design: () =>
    import('@/home/desktop/DesignApp').then((module) => module.DesignApp),
  files: () =>
    import('@/home/desktop/FilesApp').then((module) => module.FilesApp),
  code: () => import('@/home/desktop/CodeApp').then((module) => module.CodeApp),
  music: () =>
    import('@/home/desktop/MusicApp').then((module) => module.MusicApp),
  social: () =>
    import('@/home/desktop/SocialApp').then((module) => module.SocialApp),
  agents: () =>
    import('@/home/desktop/AgentsApp').then((module) => module.AgentsApp),
};

export function DesktopShowcase() {
  const [activeApp, setActiveApp] = useState<AppId>('design');
  const [visitedApps, setVisitedApps] = useState(() => new Set(['design']));
  const activeIndex = apps.findIndex((app) => app.id === activeApp);
  const [keyboardSwitch, setKeyboardSwitch] = useState(false);
  const root = useRef<HTMLElement>(null);
  const { near, visible } = useNearViewport(root);
  const [requested, setRequested] = useState(false);

  return (
    <section
      ref={root}
      aria-label="Icons in use"
      className="@container/desktop mx-auto max-w-250 pb-4"
    >
      <DemoActivityBoundary active={visible}>
        <Tabs.Root
          value={activeApp}
          onValueChange={(value, { event }) => {
            const app = apps.find(({ id }) => id === value);
            if (!app) return;
            const target = event.target;
            setKeyboardSwitch(
              event instanceof KeyboardEvent ||
                (target instanceof Element && target.matches(':focus-visible')),
            );
            setRequested(true);
            setActiveApp(app.id);
            setVisitedApps((previous) =>
              previous.has(app.id) ? previous : new Set(previous).add(app.id),
            );
          }}
          data-instant={keyboardSwitch || undefined}
          className="desktop-showcase relative"
        >
          <div className="absolute bottom-2 left-1/2 z-20 w-max max-w-full -translate-x-1/2 translate-y-1/2">
            <Tabs.List
              aria-label="Demo apps"
              className="group/dock relative isolate flex items-center gap-0.5 rounded-full bg-neutral-700 p-1.5 text-white shadow-lg ring-1 ring-white/10 dark:bg-dialog"
            >
              {apps.map(({ id, name, Icon }) => (
                <Tabs.Tab
                  key={id}
                  value={id}
                  aria-label={name}
                  className="group relative flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-2 text-sm text-white/75 hover:text-white sm:h-9 md:px-3 data-active:text-white"
                >
                  <Icon className="size-4 sm:size-5" />
                  <span className="hidden group-data-active:inline md:inline">
                    {name}
                  </span>
                </Tabs.Tab>
              ))}
              <Tabs.Indicator className="showcase-indicator pointer-events-none absolute top-1.5 left-0 -z-10 h-8 w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-white/10 shadow-sm ring-1 ring-black/15 transition-[translate,width] duration-200 ease-out group-has-focus-visible/dock:transition-none motion-reduce:transition-none sm:h-9" />
            </Tabs.List>
          </div>
          <div className="showcase-screen relative isolate overflow-hidden rounded-2xl border border-border">
            <div
              aria-hidden="true"
              data-app={activeApp}
              className="showcase-mesh pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
              {['a', 'b', 'c', 'd', 'e', 'f'].map((point) => (
                <span
                  key={point}
                  style={{
                    color: `var(--${point})`,
                    transform: `var(--${point}-position)`,
                  }}
                />
              ))}
            </div>

            <DesktopBar title={apps[activeIndex].name} />
            <div className="showcase-workspace grid">
              <div
                className="showcase-windows relative isolate min-h-0 min-w-0"
                data-app={activeApp}
              >
                <div
                  aria-hidden="true"
                  className="showcase-window-shadow pointer-events-none absolute inset-0 -z-10"
                />
                <div className="showcase-window-frame grid h-full place-items-center bg-surface">
                  {apps.map((app, index) => (
                    <Tabs.Panel
                      key={app.id}
                      value={app.id}
                      keepMounted
                      data-app={app.id}
                      data-side={index < activeIndex ? 'left' : 'right'}
                      className="showcase-panel relative z-1 col-start-1 row-start-1 grid h-full min-h-0 w-full min-w-0 rounded-xl bg-surface focus-visible:-outline-offset-2"
                    >
                      {visitedApps.has(app.id) && (
                        <DeferredModule
                          loader={appLoaders[app.id]}
                          enabled={near || requested}
                          active={visible && activeApp === app.id}
                          componentProps={{}}
                          fallback={
                            <div className="absolute inset-0 grid place-items-center text-sm text-muted">
                              Loading demo…
                            </div>
                          }
                        />
                      )}
                    </Tabs.Panel>
                  ))}
                  <div className="showcase-window-controls pointer-events-none absolute inset-x-0 top-0 z-10">
                    <WindowLights />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tabs.Root>
      </DemoActivityBoundary>
    </section>
  );
}
