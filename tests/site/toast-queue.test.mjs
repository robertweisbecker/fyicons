import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { createDomFixture } from './helpers/dom-fixture.mjs';

test('toasts raised before the viewport loads appear in order with their actions', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const document = fixture.window.document;
  const { ToastProvider, notify, toastManager, loadToastViewport } =
    await fixture.load('components/ui/toast.tsx');
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(document.getElementById('root'));
  fixture.onUnmount(() => act(() => root.unmount()));
  await act(async () =>
    root.render(createElement(ToastProvider, null, createElement('p'))),
  );
  const toasts = () =>
    [...document.querySelectorAll('[data-slot="toast"]')].map((toast) =>
      toast.textContent.trim(),
    );
  assert.deepEqual(toasts(), []);

  let retried = 0;
  notify('First');
  const id = toastManager.add({
    title: 'Second',
    actionProps: { children: 'Retry', onClick: () => retried++ },
  });
  toastManager.update(id, { title: 'Second, updated' });
  notify('Third');
  await act(async () => {
    await loadToastViewport();
  });
  assert.deepEqual(
    toasts().map((text) => text.replace(/Retry$/, '')),
    ['Third', 'Second, updated', 'First'],
  );

  const retry = [
    ...document.querySelectorAll('[data-slot="toast"] button'),
  ].find((button) => button.textContent === 'Retry');
  await act(async () => retry.click());
  assert.equal(retried, 1);

  // Toasts raised after the viewport loads appear at once.
  await act(async () => notify('Fourth'));
  assert.equal(toasts()[0], 'Fourth');
});
