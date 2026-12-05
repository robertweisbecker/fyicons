import type { ToastManager } from '@base-ui/react/toast';
import type { ReactNode } from 'react';
import { lazyModule, useLazyModule } from '@/lib/lazy-module';
import '@/components/ui/toast.css';

export type ToastData = { icon?: ReactNode };
type BaseManager = ToastManager<ToastData>;

// Base UI's toast manager and viewport load with the first notification, so
// pages that show no toast do not download them. Calls made before Base UI's
// provider subscribes wait here and replay in order.
const viewport = lazyModule(() => import('@/components/ui/toast-viewport'));
let manager: BaseManager | null = null;
const pendingCalls: ((manager: BaseManager) => void)[] = [];
let nextToastId = 0;

/** Loads Base UI's toast viewport. A failed load retries on the next toast. */
export const loadToastViewport = viewport.load;

function withManager(call: (manager: BaseManager) => void) {
  if (manager) return call(manager);
  pendingCalls.push(call);
  loadToastViewport().catch(() => {});
}

/** Receives the manager once Base UI's provider subscribes to it, else null. */
function setManager(subscribed: BaseManager | null) {
  manager = subscribed;
  if (manager) for (const call of pendingCalls.splice(0)) call(manager);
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

export function ToastProvider({ children }: { children: ReactNode }) {
  const loaded = useLazyModule(viewport);
  return (
    <>
      {children}
      {loaded && <loaded.ToastViewport onManagerChange={setManager} />}
    </>
  );
}
