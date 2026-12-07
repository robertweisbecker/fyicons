import test from 'node:test';
import assert from 'node:assert/strict';
import { act, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime.js';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime.js';
import { createDomFixture } from './helpers/dom-fixture.mjs';

const pause = () =>
  act(() => new Promise((resolve) => setTimeout(resolve, 20)));

async function waitFor(check, message) {
  for (let tries = 0; tries < 50 && !check(); tries++) await pause();
  assert.ok(check(), message);
}

async function renderTrigger(fixture) {
  const { SearchTrigger, SearchTriggerContext } = await fixture.load(
    'components/site/SearchTrigger.tsx',
  );
  return createElement(
    SearchTriggerContext,
    { value: () => {} },
    createElement(SearchTrigger, { iconCount: 1458 }),
  );
}

// Keep this test first, and load ui-sdk only inside the tests: setPlatform also
// sets the platform that hydration expects.
test('the search hint hydrates on Apple platforms, then shows the glyph', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const { window } = fixture;
  Object.defineProperty(window.navigator, 'platform', { value: 'MacIntel' });
  Object.defineProperty(window.navigator, 'userAgent', {
    value:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36',
  });
  const element = await renderTrigger(fixture);
  const container = window.document.getElementById('root');
  container.innerHTML = renderToString(element);
  assert.equal(container.querySelector('kbd'), null);

  const errors = [];
  const { hydrateRoot } = await import('react-dom/client');
  let root;
  await act(async () => {
    root = hydrateRoot(container, element, {
      onRecoverableError: (error) => errors.push(error),
    });
  });
  fixture.onUnmount(() => act(() => root.unmount()));
  assert.deepEqual(errors, []);
  const button = container.querySelector('button');
  assert.equal(button.getAttribute('aria-keyshortcuts'), 'Meta+K');
  assert.ok(button.querySelector('kbd svg'));
});

test('the search hint shows Control+K on other platforms', async (t) => {
  const { setPlatform } = await import('@ui-sdk/core/testing');
  setPlatform('other');
  const fixture = createDomFixture(t, 'https://example.test/');
  const { createRoot } = await import('react-dom/client');
  const container = fixture.window.document.getElementById('root');
  const root = createRoot(container);
  fixture.onUnmount(() => act(() => root.unmount()));
  await act(async () => root.render(await renderTrigger(fixture)));
  const button = container.querySelector('button');
  assert.equal(button.getAttribute('aria-keyshortcuts'), 'Control+K');
  const kbd = button.querySelector('kbd');
  assert.equal(kbd.querySelector('svg'), null);
  assert.match(kbd.textContent, /Ctrl\+K/);
});

test('search shortcuts open and close the search, and leave typing alone', async (t) => {
  const { setPlatform } = await import('@ui-sdk/core/testing');
  setPlatform('other');
  const fixture = createDomFixture(t, 'https://example.test/');
  const { document, KeyboardEvent, NodeFilter } = fixture.window;
  // Base UI walks the dialog with a TreeWalker; the shared fixture omits this global.
  globalThis.NodeFilter = NodeFilter;
  t.after(() => delete globalThis.NodeFilter);
  const { SiteShell } = await fixture.load('components/site/SiteShell.tsx');
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(document.getElementById('root'));
  fixture.onUnmount(() => act(() => root.unmount()));
  await act(async () =>
    root.render(
      createElement(
        AppRouterContext.Provider,
        { value: { prefetch() {}, push() {} } },
        createElement(
          PathnameContext.Provider,
          { value: '/' },
          createElement(
            SiteShell,
            null,
            createElement('input', { 'aria-label': 'Filter' }),
            createElement(
              'div',
              { 'data-selection-dialog': '' },
              createElement('button', null, 'Copy'),
            ),
          ),
        ),
      ),
    ),
  );

  const searchInput = () =>
    document.querySelector('input[aria-label="Search all icons"]');
  const press = async (init) => {
    const event = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      ...init,
    });
    await act(async () => document.activeElement.dispatchEvent(event));
    return event.defaultPrevented;
  };
  const open = () => waitFor(() => document.activeElement === searchInput());
  const closed = () => waitFor(() => searchInput() === null);

  assert.equal(await press({ key: '/' }), true);
  await open();
  assert.equal(await press({ key: '/' }), false, 'a slash types in the search');
  assert.equal(
    await press({ key: 'k', ctrlKey: true }),
    true,
    'Control+K closes the search from its input',
  );
  await closed();

  assert.equal(await press({ key: 'k', ctrlKey: true }), true);
  await open();
  assert.equal(await press({ key: 'k', ctrlKey: true }), true);
  await closed();

  document.querySelector('input[aria-label="Filter"]').focus();
  assert.equal(await press({ key: '/' }), false);
  assert.equal(await press({ key: 'k', ctrlKey: true }), false);

  document.querySelector('[data-selection-dialog] button').focus();
  assert.equal(await press({ key: '/' }), false);
  assert.equal(await press({ key: 'k', ctrlKey: true }), false);
  await pause();
  assert.equal(searchInput(), null);
});
