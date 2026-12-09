import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createDomFixture } from './helpers/dom-fixture.mjs';

for (const name of ['Design', 'Files', 'Code', 'Agents', 'Social', 'Music']) {
  test(`${name} demo renders with its explicit icon imports`, async (t) => {
    const fixture = createDomFixture(t, 'https://example.test/');
    const module = await fixture.load(`home/desktop/${name}App.tsx`);
    const html = renderToString(createElement(module[`${name}App`]));
    assert.ok(html.includes('<svg'), 'demo retains its icon artwork');
  });
}

test('the file tree is one tab stop, and only its files can be selected', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const { act, useState } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { FileTree } = await fixture.load('components/FileTree.tsx');
  const files = [
    { path: 'src/lib/a.ts', icon: 'file-text', change: 'M' },
    { path: 'src/b.ts', icon: 'file-text' },
    { path: 'README.md', icon: 'markdown-fill' },
  ];
  const selections = [];
  function Files() {
    const [selected, setSelected] = useState('src/b.ts');
    const [open, setOpen] = useState(['src']);
    return createElement(FileTree, {
      files,
      selected,
      onSelect(path) {
        selections.push(path);
        setSelected(path);
      },
      openFolders: open,
      onOpenFoldersChange: setOpen,
    });
  }
  const container = fixture.window.document.getElementById('root');
  const root = createRoot(container);
  fixture.onUnmount(() => act(async () => root.unmount()));
  await act(async () => root.render(createElement(Files)));

  const tree = container.querySelector('[role="tree"]');
  const rows = () =>
    [...tree.querySelectorAll('[role="treeitem"]')].map((item) => item.title);
  const row = (name) =>
    [...tree.querySelectorAll('[role="treeitem"]')].find(
      (item) =>
        item.querySelector('[data-slot="tree-label"]').textContent === name,
    );
  const press = (key) =>
    act(async () =>
      fixture.window.document.activeElement.dispatchEvent(
        new fixture.window.KeyboardEvent('keydown', {
          key,
          bubbles: true,
          cancelable: true,
        }),
      ),
    );
  const active = () => fixture.window.document.activeElement;

  assert.equal(tree.getAttribute('aria-label'), 'Files');
  assert.deepEqual(rows(), ['', '', 'src/b.ts', 'README.md']);
  assert.deepEqual(
    [...tree.querySelectorAll('[tabindex="0"]')],
    [row('b.ts')],
    'the selected file is the one tab stop',
  );
  assert.equal(row('b.ts').getAttribute('aria-selected'), 'true');
  assert.equal(row('lib').getAttribute('aria-expanded'), 'false');
  assert.equal(
    row('src').getAttribute('aria-description'),
    'Contains changed files',
  );

  await act(async () => row('b.ts').focus());
  await press('ArrowUp');
  assert.equal(active(), row('lib'));
  await press('Enter');
  assert.deepEqual(selections, [], 'a folder is not selected');
  assert.equal(row('lib').getAttribute('aria-selected'), 'false');
  assert.equal(row('b.ts').getAttribute('aria-selected'), 'true');
  assert.equal(row('lib').getAttribute('aria-expanded'), 'true');
  await press('ArrowDown');
  assert.equal(active(), row('a.ts'));
  assert.equal(active().getAttribute('aria-description'), 'Modified');
  assert.deepEqual(selections, [], 'arrow keys only move focus');
  await press('Enter');
  assert.deepEqual(selections, ['src/lib/a.ts']);
  assert.equal(row('a.ts').getAttribute('aria-selected'), 'true');
  assert.equal(row('b.ts').getAttribute('aria-selected'), 'false');
  await press('End');
  assert.equal(active(), row('README.md'));
  await press(' ');
  assert.deepEqual(selections, ['src/lib/a.ts', 'README.md']);
  await act(async () => row('README.md').click());
  assert.deepEqual(
    selections,
    ['src/lib/a.ts', 'README.md', 'README.md'],
    'a press on the selected file reports it again',
  );
  await press(' ');
  await press('Enter');
  assert.deepEqual(
    selections.slice(3),
    ['README.md', 'README.md'],
    'Space and Enter on the selected file report it again',
  );
  await press('Home');
  await press('ArrowLeft');
  assert.equal(row('src').getAttribute('aria-expanded'), 'false');
  assert.deepEqual(rows(), ['', 'README.md']);
});
