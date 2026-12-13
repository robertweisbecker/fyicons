'use client';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
  type RefObject,
} from 'react';
import { decodeHash } from '@/lib/navigation';
import { useRetryable } from '@/lib/use-retryable';

const DemoActivity = createContext(true);
export function DemoActivityBoundary({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return <DemoActivity value={active}>{children}</DemoActivity>;
}
export const useDemoActivity = () => useContext(DemoActivity);

const subscribeNever = () => () => {};

export function useNearViewport(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  // Without observers, every demo counts as near and visible after hydration.
  const unobservable = useSyncExternalStore(
    subscribeNever,
    () => !('IntersectionObserver' in window),
    () => false,
  );
  useEffect(() => {
    const node = ref.current;
    if (!node || unobservable) return undefined;
    const preload = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          preload.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    let intersecting = false;
    const updateVisibility = () => setVisible(intersecting && !document.hidden);
    const visibility = new IntersectionObserver((entries) => {
      intersecting = entries.some((entry) => entry.isIntersecting);
      updateVisibility();
    });
    document.addEventListener('visibilitychange', updateVisibility);
    preload.observe(node);
    visibility.observe(node);
    const reveal = () => setNear(true);
    const anchor = () => {
      const target = location.hash && document.getElementById(decodeHash());
      if (
        target &&
        (node.contains(target) || target.closest('section')?.contains(node))
      )
        reveal();
    };
    node.addEventListener('focusin', reveal);
    window.addEventListener('hashchange', anchor);
    anchor();
    return () => {
      preload.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
      node.removeEventListener('focusin', reveal);
      window.removeEventListener('hashchange', anchor);
    };
  }, [ref, unobservable]);
  return { near: near || unobservable, visible: visible || unobservable };
}

export function DeferredModule<P extends object>({
  loader,
  enabled,
  active = true,
  componentProps,
  fallback,
}: {
  loader: () => Promise<ComponentType<P>>;
  enabled: boolean;
  active?: boolean;
  componentProps: P;
  fallback?: ReactNode;
}) {
  // The key stays the same: a loaded component stays when `loader` changes.
  const loaded = useRetryable(loader, 'module', enabled);
  const error = loaded.status === 'error';
  if (loaded.status === 'ready') {
    const Component = loaded.value;
    return (
      <DemoActivity value={active}>
        <div
          data-demo-active={active || undefined}
          className={
            active
              ? 'contents'
              : 'contents [&_*]:[animation-play-state:paused]!'
          }
        >
          <Component {...componentProps} />
        </div>
      </DemoActivity>
    );
  }
  return (
    <div className="relative">
      <div aria-hidden={error || undefined} inert={error || undefined}>
        {fallback}
      </div>
      {enabled && !error && (
        <span className="sr-only" role="status">
          Loading demo…
        </span>
      )}
      {error && (
        <div
          role="alert"
          className="absolute inset-0 grid place-content-center rounded-xl bg-surface p-4 text-center text-sm"
        >
          <p>This demo could not be loaded.</p>
          <button
            type="button"
            className="mt-2 underline"
            onClick={loaded.retry}
          >
            Retry demo
          </button>
        </div>
      )}
    </div>
  );
}

export function DeferredContent<P extends object>({
  loader,
  componentProps,
  fallback,
  className,
}: {
  loader: () => Promise<ComponentType<P>>;
  componentProps: P;
  fallback: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { near, visible } = useNearViewport(ref);
  return (
    <div ref={ref} className={className}>
      <DeferredModule
        loader={loader}
        enabled={near}
        active={visible}
        componentProps={componentProps}
        fallback={fallback}
      />
    </div>
  );
}
