import type { ComponentType } from 'react';
import { useId, useRef, useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  MotionConfig,
} from 'motion/react';
import { useReducedMotionPreference } from '@/lib/use-media-query';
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

const dockSpring = { type: 'spring', duration: 0.28, bounce: 0 } as const;

function AppDock({
  activeApp,
  keyboardSwitch,
}: {
  activeApp: AppId;
  keyboardSwitch: boolean;
}) {
  const dockId = useId();
  const reducedMotion = useReducedMotionPreference();
  const dockTransition =
    keyboardSwitch || reducedMotion ? { duration: 0 } : dockSpring;
  return (
    <div className="absolute bottom-2 left-1/2 z-20 w-max max-w-full -translate-x-1/2 translate-y-1/2">
      <MotionConfig reducedMotion="user" transition={dockTransition}>
        <LayoutGroup id={dockId}>
          <Tabs.List
            aria-label="Demo apps"
            render={<motion.div layout style={{ borderRadius: 999 }} />}
            className="relative isolate flex gap-0.5 bg-neutral-700 p-1.5 shadow-lg ring-1 ring-white/10 md:gap-1 dark:bg-dialog"
          >
            {apps.map(({ id, name, Icon }) => (
              <Tabs.Tab
                key={id}
                value={id}
                aria-label={name}
                render={<motion.button layout style={{ borderRadius: 999 }} />}
                className="relative z-1 flex h-8 shrink-0 cursor-pointer items-center justify-center px-2 py-2 text-sm whitespace-nowrap text-white/72 outline-offset-2 transition-colors duration-150 ease-out hover:text-white not-data-active:hover:bg-current/5 focus-visible:outline-2 motion-reduce:transition-none sm:h-9 md:px-3 data-active:px-3 data-active:text-white data-active:outline-focus"
              >
                {activeApp === id && (
                  <motion.span
                    layoutId="active-app"
                    aria-hidden="true"
                    style={{ borderRadius: 999 }}
                    className="pointer-events-none absolute inset-0 -z-10 bg-white/10 text-white shadow-[inset_0_2px_1px_-1px_--alpha(currentColor/10%),var(--shadow-md)] ring-1 ring-black/20"
                  />
                )}
                <motion.span
                  layout
                  className="relative flex min-w-0 items-center overflow-hidden"
                >
                  <motion.span layout="position" className="flex shrink-0">
                    <Icon className="size-4 sm:size-5" />
                  </motion.span>
                  <motion.span
                    layout="position"
                    aria-hidden="true"
                    className="ml-1.5 hidden md:block"
                  >
                    {name}
                  </motion.span>
                  <AnimatePresence initial={false} mode="popLayout">
                    {activeApp === id && (
                      <motion.span
                        key="label"
                        layout="position"
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="ml-1.5 md:hidden"
                      >
                        {name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </LayoutGroup>
      </MotionConfig>
    </div>
  );
}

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
          <AppDock activeApp={activeApp} keyboardSwitch={keyboardSwitch} />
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
