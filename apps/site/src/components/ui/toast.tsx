import type { ToastManager } from '@base-ui/react/toast';
import { useSyncExternalStore, type ReactNode } from 'react';
import '@/components/ui/toast.css';

export type ToastData = { icon?: ReactNode };
type BaseManager = ToastManager<ToastData>;
type ViewportModule = typeof import('@/components/ui/toast-viewport');

// Base UI's toast manager and viewport load with the first notification, so
// pages that show no toast do not download them. Calls made before Base UI's
// provider subscribes wait here and replay in order.
let viewportModule: ViewportModule | undefined;
let viewportRequest: Promise<ViewportModule> | undefined;
let providerReady = false;
const pendingCalls: ((manager: BaseManager) => void)[] = [];
const moduleListeners = new Set<() => void>();
let nextToastId = 0;

/** Loads Base UI's toast viewport. A failed load retries on the next toast. */
export function loadToastViewport() {
  return (viewportRequest ??= import('@/components/ui/toast-viewport').then(
    (module) => {
      viewportModule = module;
      moduleListeners.forEach((listener) => listener());
      return module;
    },
    (error) => {
      viewportRequest = undefined;
      throw error;
    },
  ));
}

function withManager(call: (manager: BaseManager) => void) {
  if (providerReady && viewportModule) {
    call(viewportModule.toastManager);
    return;
  }
  pendingCalls.push(call);
  loadToastViewport().catch(() => {});
}

function setProviderReady(ready: boolean) {
  providerReady = ready;
  if (!ready || !viewportModule) return;
  const manager = viewportModule.toastManager;
  for (const call of pendingCalls.splice(0)) call(manager);
}

/**
 * The site's handle on Base UI's toast manager. It forwards to the manager
 * once the viewport loads. Before that, `add` assigns the ID itself so that
 * callers can update or close the toast at once.
 */
export const toastManager = {
  add(options: Parameters<BaseManager['add']>[0]) {
    const id = options.id || `toast-${++nextToastId}`;
    withManager((manager) => manager.add({ ...options, id }));
    return id;
  },
  update(id: string, updates: Parameters<BaseManager['update']>[1]) {
    withManager((manager) => manager.update(id, updates));
  },
  close(id: string) {
    withManager((manager) => manager.close(id));
  },
};

export function notify(
  title: ReactNode,
  options?: ToastData & { id?: string },
) {
  toastManager.add({
    id: options?.id ?? (typeof title === 'string' ? title : undefined),
    title,
    data: { icon: options?.icon },
  });
}

function subscribeModule(listener: () => void) {
  moduleListeners.add(listener);
  return () => {
    moduleListeners.delete(listener);
  };
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const module = useSyncExternalStore(
    subscribeModule,
    () => viewportModule,
    () => undefined,
  );
  return (
    <>
      {children}
      {module && <module.ToastViewport onReadyChange={setProviderReady} />}
    </>
  );
}
