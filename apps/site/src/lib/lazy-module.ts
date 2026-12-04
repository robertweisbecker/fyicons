import { useSyncExternalStore } from 'react';

export type LazyModule<T> = {
  /** Starts the import once. A failed import is forgotten, so the next call retries. */
  load: () => Promise<T>;
  /** The loaded value, or undefined until the import succeeds. */
  get: () => T | undefined;
  subscribe: (listener: () => void) => () => void;
};

/** Shares one dynamic import, so code can stay out of the initial page load. */
export function lazyModule<T>(importer: () => Promise<T>): LazyModule<T> {
  let value: T | undefined;
  let request: Promise<T> | undefined;
  const listeners = new Set<() => void>();
  return {
    load: () =>
      (request ??= importer().then(
        (loaded) => {
          value = loaded;
          listeners.forEach((listener) => listener());
          return loaded;
        },
        (error: unknown) => {
          request = undefined;
          throw error;
        },
      )),
    get: () => value,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** Renders again when the module loads. Undefined until then, and on the server. */
export function useLazyModule<T>(module: LazyModule<T>) {
  return useSyncExternalStore(module.subscribe, module.get, () => undefined);
}
