import test from 'node:test';
import assert from 'node:assert/strict';
import { act, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createDomFixture } from './helpers/dom-fixture.mjs';

const selectionKey = 'fyicons-shortlist-v1';
const themeKey = 'fyicons-theme-v1';

test('saved selections validate current data', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const { createStoredValue, isStringArray } =
    await fixture.load('lib/preferences.ts');
  for (const [saved, expected] of [
    [null, []],
    ['["current-id"]', ['current-id']],
    ['[]', []],
    ['{}', []],
    ['["icon-id",42]', []],
    ['[broken', []],
  ]) {
    if (saved === null) localStorage.removeItem(selectionKey);
    else localStorage.setItem(selectionKey, saved);
    const selection = createStoredValue(selectionKey, [], isStringArray);
    assert.deepEqual(selection.get(), expected, saved);
  }
});

test('unavailable or blocked storage returns the fallback and keeps changes for the session', async (t) => {
  for (const storage of [
    undefined,
    {
      getItem() {
        throw new Error('Storage is blocked');
      },
      setItem() {
        throw new Error('Storage is blocked');
      },
    },
  ])
    await t.test(storage ? 'blocked' : 'unavailable', async (t) => {
      const fixture = createDomFixture(t, 'https://example.test/');
      for (const target of [fixture.window, globalThis])
        Object.defineProperty(target, 'localStorage', {
          configurable: true,
          get() {
            if (!storage)
              throw new DOMException('Access denied', 'SecurityError');
            return storage;
          },
        });
      const { createStoredValue, isStringArray, themePreference } =
        await fixture.load('lib/preferences.ts');
      const selection = createStoredValue(selectionKey, [], isStringArray);
      assert.deepEqual(selection.get(), []);
      selection.set((previous) => [...previous, 'icon-id']);
      assert.deepEqual(selection.get(), ['icon-id']);
      assert.equal(themePreference.get().value, 'light');
      assert.equal(themePreference.set('dark'), true);
      assert.equal(themePreference.get().value, 'dark');
    });
});

test('the head script saves a legacy JSON theme as a plain value', async (t) => {
  for (const [saved, expected, theme] of [
    ['"dark"', 'dark', 'dark'],
    ['"light"', 'light', 'light'],
    ['dark', 'dark', 'dark'],
    ['"sepia"', '"sepia"', 'light'],
    [null, null, 'light'],
  ])
    await t.test(String(saved), async (t) => {
      const fixture = createDomFixture(t, 'https://example.test/');
      const { document } = fixture.window;
      document.documentElement.dataset.theme = 'light';
      document.head.innerHTML = '<meta name="theme-color" content="#f5f5f5">';
      if (saved !== null) localStorage.setItem(themeKey, saved);
      const { themeScript } = await fixture.load('lib/theme.ts');
      new Function(themeScript)();
      assert.equal(localStorage.getItem(themeKey), expected, saved);
      assert.equal(document.documentElement.dataset.theme, theme, saved);
      assert.equal(
        document.querySelector('meta[name="theme-color"]').content,
        theme === 'dark' ? '#0a0a0a' : '#f5f5f5',
      );
      const { themePreference } = await fixture.load('lib/preferences.ts');
      assert.equal(themePreference.get().value, theme, saved);
    });
});

test('boolean preferences read values saved as JSON booleans', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  localStorage.setItem('fyicons-sound-v1', JSON.stringify(true));
  localStorage.setItem('fyicons-inspector-docked-v1', JSON.stringify(false));
  const { soundPreference, inspectorDockedPreference } =
    await fixture.load('lib/preferences.ts');
  assert.equal(soundPreference.get().value, 'true');
  assert.equal(inspectorDockedPreference.get().value, 'false');
  inspectorDockedPreference.set('true');
  assert.equal(
    JSON.parse(localStorage.getItem('fyicons-inspector-docked-v1')),
    true,
  );
});

test('readers of one key stay in step, also with another tab', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  localStorage.setItem(selectionKey, '["first"]');
  const { useStoredValue, isStringArray, soundPreference } =
    await fixture.load('lib/preferences.ts');
  const { usePreference } = await import('@ui-sdk/react/preferences');
  const setters = [];
  function Reader({ name }) {
    const [ids, setIds] = useStoredValue(selectionKey, [], isStringArray);
    const { value: sound } = usePreference(soundPreference);
    setters.push(setIds);
    return createElement('output', {
      'data-name': name,
      'data-ids': ids.join(','),
      'data-sound': sound,
    });
  }
  const container = fixture.window.document.getElementById('root');
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(container);
  fixture.onUnmount(() => act(() => root.unmount()));
  await act(async () => {
    root.render([
      createElement(Reader, { key: 'a', name: 'a' }),
      createElement(Reader, { key: 'b', name: 'b' }),
    ]);
  });
  const read = (attribute) =>
    [...container.querySelectorAll('output')].map(
      (output) => output.dataset[attribute],
    );
  assert.deepEqual(read('ids'), ['first', 'first']);

  await act(async () => setters.at(-1)((previous) => [...previous, 'second']));
  assert.deepEqual(read('ids'), ['first,second', 'first,second']);
  assert.equal(localStorage.getItem(selectionKey), '["first","second"]');

  await act(async () => soundPreference.set('true'));
  assert.deepEqual(read('sound'), ['true', 'true']);

  await act(async () => {
    for (const [key, newValue] of [
      [selectionKey, '["from-other-tab"]'],
      ['fyicons-sound-v1', 'false'],
    ]) {
      const oldValue = localStorage.getItem(key);
      localStorage.setItem(key, newValue);
      fixture.window.dispatchEvent(
        new fixture.window.StorageEvent('storage', {
          key,
          oldValue,
          newValue,
          storageArea: localStorage,
        }),
      );
    }
  });
  assert.deepEqual(read('ids'), ['from-other-tab', 'from-other-tab']);
  assert.deepEqual(read('sound'), ['false', 'false']);
});

test('hydration preserves saved preferences and applies browser media queries without a mismatch', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  localStorage.setItem(themeKey, 'dark');
  localStorage.setItem(selectionKey, '["saved-id"]');
  const originalMatchMedia = globalThis.matchMedia;
  globalThis.matchMedia = (query) => ({
    ...originalMatchMedia(query),
    matches: true,
  });
  const { themePreference, useStoredValue, isStringArray } =
    await fixture.load('lib/preferences.ts');
  const { usePreference } = await import('@ui-sdk/react/preferences');
  const { useMobile, useReducedMotionPreference } = await fixture.load(
    'lib/use-media-query.ts',
  );
  function Preferences() {
    const { value: theme } = usePreference(themePreference);
    const [ids] = useStoredValue(selectionKey, [], isStringArray);
    return createElement('output', {
      'data-theme': theme,
      'data-ids': ids.join(','),
      'data-mobile': useMobile(),
      'data-reduced-motion': useReducedMotionPreference(),
    });
  }
  const container = fixture.window.document.getElementById('root');
  container.innerHTML = renderToString(createElement(Preferences));
  const output = () => container.firstElementChild.dataset;
  assert.equal(output().theme, 'light');
  assert.equal(output().ids, '');
  assert.equal(output().reducedMotion, 'false');
  const errors = [];
  const { hydrateRoot } = await import('react-dom/client');
  let root;
  await act(async () => {
    root = hydrateRoot(container, createElement(Preferences), {
      onRecoverableError: (error) => errors.push(error),
    });
  });
  fixture.onUnmount(() => act(() => root.unmount()));
  assert.equal(output().theme, 'dark');
  assert.equal(output().ids, 'saved-id');
  assert.equal(output().mobile, 'true');
  assert.equal(output().reducedMotion, 'true');
  assert.equal(localStorage.getItem(themeKey), 'dark');
  assert.equal(localStorage.getItem(selectionKey), '["saved-id"]');
  assert.deepEqual(errors, []);
});
