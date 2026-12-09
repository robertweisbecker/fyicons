import test from 'node:test';
import assert from 'node:assert/strict';
import { act, createElement } from 'react';
import { createDomFixture } from './helpers/dom-fixture.mjs';

const byName = (a, b) => a.name.localeCompare(b.name);

// Base UI registers its properties one time for each process, so this file
// must hold the only test that mounts a drawer with the API present.
test('the head script registers the same properties as the Base UI drawer', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/icons/');
  const { drawerProperties, drawerPropertiesScript } = await fixture.load(
    'lib/drawer-properties.ts',
  );
  const fromBaseUi = [];
  globalThis.CSS = {
    registerProperty: (property) => fromBaseUi.push(property),
  };
  t.after(() => delete globalThis.CSS);
  const { Drawer, DrawerContent } = await fixture.load(
    'components/ui/drawer.tsx',
  );
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(fixture.window.document.getElementById('root'));
  fixture.onUnmount(() => act(() => root.unmount()));
  await act(async () =>
    root.render(
      createElement(
        Drawer,
        { open: true },
        createElement(DrawerContent, { expanded: false }, 'Content'),
      ),
    ),
  );
  assert.equal(fromBaseUi.length, 5);
  assert.deepEqual(
    fromBaseUi.toSorted(byName),
    drawerProperties.toSorted(byName),
  );

  const fromScript = [];
  new Function('CSS', drawerPropertiesScript)({
    registerProperty: (property) => fromScript.push(property),
  });
  assert.deepEqual(fromScript.toSorted(byName), fromBaseUi.toSorted(byName));
});

test('the head script does nothing without the API and continues after a refused property', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/icons/');
  const { drawerProperties, drawerPropertiesScript } = await fixture.load(
    'lib/drawer-properties.ts',
  );
  new Function(drawerPropertiesScript)();
  new Function('CSS', drawerPropertiesScript)({});
  const accepted = [];
  new Function('CSS', drawerPropertiesScript)({
    registerProperty(property) {
      if (property.name === drawerProperties[0].name)
        throw new Error('already registered');
      accepted.push(property.name);
    },
  });
  assert.deepEqual(
    accepted,
    drawerProperties.slice(1).map(({ name }) => name),
  );
});
