import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// False for the static HTML and its first hydration render. Client-side
// navigations start with true.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
