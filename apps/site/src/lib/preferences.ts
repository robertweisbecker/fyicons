import { createLocalStorage, createPreference } from '@ui-sdk/core';
import { useSyncExternalStore, type SetStateAction } from 'react';
import { themeStorageKey } from '@/lib/theme';

export const themePreference = createPreference({
  values: ['light', 'dark'],
  defaultValue: 'light',
  attribute: 'data-theme',
  global: true,
  storage: createLocalStorage(themeStorageKey),
});

// Earlier versions saved these as JSON booleans, which are the same strings.
export const soundPreference = createPreference({
  values: ['false', 'true'],
  defaultValue: 'false',
  attribute: 'data-sound',
  storage: createLocalStorage('fyicons-sound-v1'),
});

export const inspectorDockedPreference = createPreference({
  values: ['false', 'true'],
  defaultValue: 'false',
  attribute: 'data-inspector-docked',
  storage: createLocalStorage('fyicons-inspector-docked-v1'),
});

export const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

type StoredValue<T> = {
  fallback: T;
  get: () => T;
  set: (next: SetStateAction<T>) => void;
  subscribe: (listener: () => void) => () => void;
};

const isUpdater = <T>(next: SetStateAction<T>): next is (previous: T) => T =>
  typeof next === 'function';

export function createStoredValue<T>(
  key: string,
  fallback: T,
  validate: (value: unknown) => value is T,
): StoredValue<T> {
  const storage = createLocalStorage(key);
  const listeners = new Set<() => void>();
  let saved: string | null | undefined;
  let value = fallback;
  const load = (text: string | null) => {
    saved = text;
    try {
      const parsed: unknown = JSON.parse(text ?? 'null');
      value = validate(parsed) ? parsed : fallback;
    } catch {
      value = fallback;
    }
    listeners.forEach((listener) => listener());
  };
  const store: StoredValue<T> = {
    fallback,
    get() {
      if (saved !== undefined) return value;
      load(storage.get());
      // Follow other tabs for the life of the page. Keep the value in memory, so blocked storage still changes it.
      storage.subscribe((text) => text !== saved && load(text));
      return value;
    },
    set(next) {
      const current = store.get();
      const updated = isUpdater(next) ? next(current) : next;
      if (Object.is(updated, current)) return;
      value = updated;
      saved = JSON.stringify(updated);
      listeners.forEach((listener) => listener());
      storage.set(saved);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
  return store;
}

// The saved selection. The key keeps its first name, "shortlist", so that
// selections saved before the rename stay selected.
export const selectedIdsStore = createStoredValue<string[]>(
  'fyicons-shortlist-v1',
  [],
  isStringArray,
);

export const inspectorWidthStore = createStoredValue<number | null>(
  'fyicons-inspector-width-v2',
  null,
  (value): value is number | null =>
    typeof value === 'number' && Number.isFinite(value),
);

/** Reads a stored value. Every reader of one store has the same value. */
export function useStoredValue<T>(store: StoredValue<T>) {
  const value = useSyncExternalStore(
    store.subscribe,
    store.get,
    () => store.fallback,
  );
  return [value, store.set] as const;
}
