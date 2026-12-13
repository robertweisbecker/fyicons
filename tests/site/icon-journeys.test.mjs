import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import { act } from 'react';
import { unzipSync, strFromU8 } from 'fflate';
import releaseHistory from '../../apps/site/src/data/icon-releases.json' with { type: 'json' };
import categoryRules from '../../apps/site/public/icon-categories.json' with { type: 'json' };
import searchSynonyms from '../../apps/site/src/data/search-synonyms.json' with { type: 'json' };
import { browserPage } from '../package/helpers/browser-element.mjs';
import { mountApp } from './helpers/app-harness.mjs';
import { createDomFixture } from './helpers/dom-fixture.mjs';

// A category of the current rules that has some of the icons, not all of them.
function pickCategory(catalog, id) {
  const iconsIn = (categoryId) =>
    catalog.icons.filter(({ categories }) => categories.includes(categoryId));
  const category = catalog.categories.find(
    (category) =>
      (id === undefined || category.id === id) &&
      iconsIn(category.id).length >= 2 &&
      iconsIn(category.id).length < catalog.icons.length,
  );
  assert.ok(category);
  return { ...category, icons: iconsIn(category.id) };
}
const tileIds = (h) => h.tiles.map((tile) => tile.dataset.id).sort();

function assertIconDownload(link, icon) {
  assert.ok(link, 'icon download link exists');
  assert.equal(link.closest('[inert]'), null, 'icon download is available');
  assert.equal(link.download, icon.filename);
  assert.equal(
    link.href,
    `https://example.test/icon-sources/${icon.sha256}.svg`,
  );
}

function captureSelectionDownload(t, window) {
  const blobs = new Map();
  const downloads = [];
  const { promise, resolve, reject } = Promise.withResolvers();
  const timeout = setTimeout(
    () => reject(new Error('Download did not complete')),
    10_000,
  );
  t.after(() => clearTimeout(timeout));
  t.mock.method(URL, 'createObjectURL', (blob) => {
    const url = `blob:download-${blobs.size}`;
    blobs.set(url, blob);
    return url;
  });
  t.mock.method(URL, 'revokeObjectURL', () => {});
  t.mock.method(window.HTMLAnchorElement.prototype, 'click', function () {
    downloads.push({
      filename: this.download,
      blob: blobs.get(this.href),
    });
    clearTimeout(timeout);
    resolve();
  });
  return { downloads, completed: promise };
}

const click = (element) =>
  act(async () => {
    assert.ok(element, 'requested control exists');
    assert.notEqual(element.disabled, true, 'requested control is enabled');
    assert.notEqual(element.getAttribute('aria-disabled'), 'true');
    assert.equal(
      element.closest('[inert]'),
      null,
      'requested control is interactive',
    );
    element.click();
  });

async function typeSearch(h, value) {
  const input = h.document.querySelector('input[aria-label="Search icons"]');
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      h.window.HTMLInputElement.prototype,
      'value',
    ).set.call(input, value);
    input.dispatchEvent(new h.window.Event('input', { bubbles: true }));
  });
  return input;
}

async function search(t, h, value) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  try {
    await typeSearch(h, value);
    await act(async () => t.mock.timers.runAll());
    if (value)
      assert.equal(
        new URL(h.window.location.href).searchParams.get('q'),
        value,
      );
  } finally {
    t.mock.timers.reset();
  }
}

function waitForCopyButton(h) {
  const selector = '#inspector button[aria-label="Copy SVG"]:enabled';
  return new Promise((resolve, reject) => {
    const observer = new h.window.MutationObserver(check);
    const timeout = setTimeout(() => {
      observer.disconnect();
      reject(new Error('The inspector did not enable Copy SVG'));
    }, 5000);
    function check() {
      const button = h.document.querySelector(selector);
      if (button) {
        clearTimeout(timeout);
        observer.disconnect();
        resolve(button);
      }
    }
    observer.observe(h.document.querySelector('#inspector'), {
      attributes: true,
      childList: true,
      subtree: true,
    });
    check();
  });
}

for (const [sort, label, field] of [
  ['addedAt', 'Newest', 'added'],
  ['updatedAt', 'Last updated', 'updated'],
]) {
  test(`${label} keeps all icons and orders them by descending ${field} release`, async (t) => {
    const h = await mountApp(t, 'https://example.test/icons/');
    const allIds = h.tiles.map((tile) => tile.dataset.id);
    const recentIds = h.tiles
      .filter((tile) => tile.hasAttribute('aria-description'))
      .map((tile) => tile.dataset.id);
    assert.ok(recentIds.length > 0 && recentIds.length < allIds.length);

    const releaseOrder = new Map();
    releaseHistory.releases.forEach((release, index) => {
      for (const id of release[field]) releaseOrder.set(id, index);
    });
    const rank = (id) => releaseOrder.get(id) ?? -1;
    const expectedIds = allIds.toSorted((a, b) => rank(b) - rank(a));

    await click(h.document.querySelector('[data-icon-sort]'));
    await click(h.document.querySelector(`[data-sort-value="${sort}"]`));
    assert.equal(h.tiles.length, allIds.length);
    assert.deepEqual(
      h.tiles.map((tile) => tile.dataset.id),
      expectedIds,
    );
    assert.deepEqual(
      h.tiles
        .filter((tile) => tile.hasAttribute('aria-description'))
        .map((tile) => tile.dataset.id)
        .sort(),
      recentIds.sort(),
    );

    await click(h.document.querySelector('[data-icon-sort]'));
    await click(h.document.querySelector('[data-sort-value="alphabetical"]'));
    assert.deepEqual(
      h.tiles.map((tile) => tile.dataset.id),
      allIds,
    );
  });
}

for (const mobile of [false, true]) {
  test(`${mobile ? 'mobile' : 'desktop'} users can find, inspect, copy and download an icon`, async (t) => {
    const h = await mountApp(t, 'https://example.test/icons/', { mobile });
    const copied = [];
    Object.defineProperty(h.window.navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          copied.push(text);
        },
      },
    });
    const icon = h.catalog.icons.find(({ name }) => name === 'home');
    assert.ok(icon);
    await search(t, h, 'no-such-fyicon-987654321');
    assert.equal(h.tiles.length, 0);
    await click(h.document.querySelector('button[aria-label="Clear"]'));
    assert.ok(h.tiles.length > 0);
    await search(t, h, icon.name);
    const tile = h.tiles.find((element) => element.dataset.id === icon.id);
    await click(tile);
    assert.equal(
      new URLSearchParams(h.window.location.search).has('icon'),
      false,
    );
    const title = h.document.querySelector(
      `#inspector button[aria-label="Copy link to ${h.catalog.getIconDisplayName(icon)}"]`,
    );
    h.window.navigator.clipboard.writeText = async () => {
      throw new Error('denied');
    };
    await click(title);
    assert.equal(
      new URLSearchParams(h.window.location.search).has('icon'),
      false,
    );
    h.window.navigator.clipboard.writeText = async (text) => copied.push(text);
    await click(title);
    assert.equal(
      new URLSearchParams(h.window.location.search).get('icon'),
      icon.name,
    );
    assert.equal(new URL(copied.at(-1)).searchParams.get('icon'), icon.name);
    copied.length = 0;
    if (mobile) {
      assert.equal(
        h.document
          .querySelector('button[aria-label="Expand preview"]')
          .getAttribute('aria-expanded'),
        'false',
        'Copying the title must not expand the drawer',
      );
      await click(
        h.document.querySelector('button[aria-label="Expand preview"]'),
      );
      assert.equal(
        h.document
          .querySelector('button[aria-label="Collapse preview"]')
          .getAttribute('aria-expanded'),
        'true',
      );
    }
    const copyButton = await waitForCopyButton(h);
    const sourceSvg = await readFile(
      new URL(`../../packages/fyicons/svg/${icon.filename}`, import.meta.url),
      'utf8',
    );
    await click(copyButton);
    assert.deepEqual(copied, [sourceSvg]);
    assertIconDownload(
      h.document.querySelector(
        '#inspector a[aria-label="Download SVG"][download]',
      ),
      icon,
    );
    // Clipboard denial must report failure rather than claiming another success.
    h.window.navigator.clipboard.writeText = async () => {
      throw new Error('denied');
    };
    await click(copyButton);
    assert.ok(h.document.body.textContent.includes('Clipboard unavailable'));
    assert.equal(copyButton.hasAttribute('data-copied'), false);
    await click(
      h.document.querySelector('button[aria-label="Close icon details"]'),
    );
    assert.equal(
      new URLSearchParams(h.window.location.search).get('icon'),
      icon.name,
      'Closing the inspector must not change the shared URL',
    );
    assert.equal(tile.getAttribute('aria-pressed'), 'false');
  });
}

test('the grid context menu copies from the tile that opened it', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/?q=home');
  const copied = [];
  Object.defineProperty(h.window.navigator, 'clipboard', {
    configurable: true,
    value: { writeText: async (text) => copied.push(text) },
  });
  const contextMenu = (target) =>
    target.dispatchEvent(
      new h.window.MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        button: 2,
      }),
    );
  assert.ok(contextMenu(h.document.querySelector('.icon-grid')));
  const tiles = h.tiles.slice(0, 2);
  assert.equal(tiles.length, 2);
  for (const tile of tiles) {
    const name = h.catalog.getIconDisplayName(
      h.catalog.byId.get(tile.dataset.id),
    );
    await act(async () => contextMenu(tile.querySelector('svg')));
    const menu = h.document.querySelector(
      `[role="menu"][aria-label="${name} actions"]`,
    );
    assert.ok(menu);
    await click(
      [...menu.querySelectorAll('[role="menuitem"]')].find(
        (item) => item.textContent === 'Copy name',
      ),
    );
    assert.equal(copied.at(-1), name);
  }
});

test('a pending SVG copy closes the menu and retries from the same toast', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/?q=home');
  const tile = h.tiles[0];
  const icon = h.catalog.byId.get(tile.dataset.id);
  const expected = await readFile(
    new URL(`../../packages/fyicons/svg/${icon.filename}`, import.meta.url),
    'utf8',
  );
  const sourceGate = Promise.withResolvers();
  let writeStarted = false;
  const writeFailed = Promise.withResolvers();
  const fetchSource = globalThis.fetch;
  t.mock.method(globalThis, 'fetch', async (...args) => {
    await sourceGate.promise;
    return fetchSource(...args);
  });
  const originalItem = Object.getOwnPropertyDescriptor(
    globalThis,
    'ClipboardItem',
  );
  globalThis.ClipboardItem = class {
    constructor(data) {
      this.data = data;
    }
  };
  t.after(() => {
    if (originalItem)
      Object.defineProperty(globalThis, 'ClipboardItem', originalItem);
    else delete globalThis.ClipboardItem;
  });
  let copied;
  Object.defineProperty(h.window.navigator, 'clipboard', {
    value: {
      async write([item]) {
        writeStarted = true;
        await item.data['text/plain'];
        writeFailed.resolve();
        throw new Error('Clipboard access denied');
      },
      async writeText(text) {
        copied = text;
      },
    },
  });
  await act(async () =>
    tile.dispatchEvent(
      new h.window.MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        button: 2,
      }),
    ),
  );
  t.mock.timers.enable({ apis: ['setTimeout'] });
  await click(
    [...h.document.querySelectorAll('[role="menuitem"]')].find(
      (item) => item.textContent === 'Copy SVG',
    ),
  );
  assert.equal(writeStarted, true);
  assert.equal(
    h.document.querySelector('[role="menu"]:not([data-ending-style])'),
    null,
  );
  await act(async () => t.mock.timers.tick(149));
  const currentToast = () => h.document.querySelector('[data-slot="toast"]');
  assert.equal(currentToast(), null);
  await act(async () => t.mock.timers.tick(1));
  const toast = currentToast();
  assert.match(toast.textContent, /Copying/);

  await act(async () => {
    sourceGate.resolve();
    await writeFailed.promise;
  });
  assert.equal(currentToast(), toast);
  assert.match(toast.textContent, /clipboard/);
  await click(
    [...toast.querySelectorAll('button')].find(
      (button) => button.textContent === 'Retry',
    ),
  );
  assert.equal(copied, expected);
  assert.equal(currentToast(), toast);
  assert.match(toast.textContent, /copied/);
  assert.doesNotMatch(toast.textContent, /Retry/);
});

test('Reset clears a pending search before the URL changes', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/');
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const input = await typeSearch(h, 'no-such-fyicon-987654321');
  assert.equal(h.tiles.length, 0);
  await click(
    [...h.document.querySelectorAll('button')].find(
      (button) => button.textContent === 'Reset filters',
    ),
  );
  assert.equal(input.value, '');
  assert.equal(h.tiles.length, h.catalog.icons.length);
  await act(async () => t.mock.timers.runAll());
  assert.equal(h.window.location.search, '');
});

test('a category link shows its icons and reselecting it cancels a pending search', async (t) => {
  const [{ id }] = categoryRules.categories;
  const h = await mountApp(t, `https://example.test/icons/?category=${id}`);
  const category = pickCategory(h.catalog, id);
  const expected = category.icons.map(({ id }) => id).sort();
  assert.deepEqual(h.requests, []);
  assert.deepEqual(tileIds(h), expected);
  const option = h.document.querySelector(
    `[role="listbox"][aria-label="Icon categories"] [role="option"][aria-label="${category.name}"]`,
  );
  assert.equal(option.textContent, `${category.name}${category.icons.length}`);

  t.mock.timers.enable({ apis: ['setTimeout'] });
  const input = await typeSearch(h, 'no-such-fyicon-987654321');
  assert.equal(h.tiles.length, 0);
  await click(option);
  assert.equal(input.value, '');
  assert.deepEqual(tileIds(h), expected);
  await act(async () => t.mock.timers.runAll());
  assert.equal(h.window.location.search, `?category=${id}`);
  assert.equal(h.window.history.length, 1);
});

test('the category list is one tab stop that browses with keys and selects on Enter', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/');
  const { KeyboardEvent } = h.window;
  const list = h.document.querySelector(
    '[role="listbox"][aria-label="Icon categories"]',
  );
  const options = [...list.querySelectorAll('[role="option"]')];
  const names = options.map((option) => option.getAttribute('aria-label'));
  assert.equal(names[0], 'All');
  assert.ok(names.every((name) => !/\d/.test(name)));
  assert.deepEqual(
    options.map((option) => option.tabIndex),
    options.map((_, index) => (index === 0 ? 0 : -1)),
  );
  assert.equal(options[0].getAttribute('aria-selected'), 'true');

  const press = (key) =>
    act(async () =>
      h.document.activeElement.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      ),
    );
  await act(async () => options[0].focus());
  await press('ArrowDown');
  assert.equal(h.document.activeElement, options[1]);
  const revealed = [];
  t.mock.method(h.window.Element.prototype, 'scrollIntoView', function () {
    revealed.push(this);
  });
  await press('End');
  assert.equal(h.document.activeElement, options.at(-1));
  assert.equal(revealed.at(-1), options.at(-1));
  await press('Home');
  assert.equal(h.document.activeElement, options[0]);
  const letter = names.at(-1)[0].toLowerCase();
  await press(letter);
  assert.equal(
    h.document.activeElement,
    options.find(
      (option, index) =>
        index > 0 && names[index].toLowerCase().startsWith(letter),
    ),
  );
  assert.equal(
    new URLSearchParams(h.window.location.search).get('category'),
    null,
  );
  assert.equal(h.tiles.length, h.catalog.icons.length);

  const chosen = h.document.activeElement.getAttribute('aria-label');
  await press('Enter');
  const category = h.catalog.categories.find(({ name }) => name === chosen);
  assert.equal(
    new URLSearchParams(h.window.location.search).get('category'),
    category.id,
  );
  assert.equal(h.document.activeElement.getAttribute('aria-selected'), 'true');
  assert.equal(
    list.querySelectorAll('[role="option"][aria-selected="true"]').length,
    1,
  );
});

test('a link to an unknown category shows all icons', async (t) => {
  const h = await mountApp(
    t,
    'https://example.test/icons/?category=not-a-category',
  );
  assert.equal(h.tiles.length, h.catalog.icons.length);
});

test('a search for a category name finds the icons of that category', async (t) => {
  // A name with punctuation, such as `People & users`, when there is one.
  const { id, name } =
    categoryRules.categories.find(({ name }) => /[^\w\s]/.test(name)) ??
    categoryRules.categories[0];
  const query = name.toLowerCase();
  const h = await mountApp(
    t,
    `https://example.test/icons/?${new URLSearchParams({ q: query })}`,
  );
  const shown = new Set(tileIds(h));
  assert.ok(pickCategory(h.catalog, id).icons.every(({ id }) => shown.has(id)));
  assert.equal(
    h.document.querySelector('input[aria-label="Search icons"]').value,
    query,
  );
});

test('a search finds synonym matches and lists them after the strong matches by relevance', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/');
  const viaSynonym = (words) =>
    h.catalog.icons.filter(({ name }) =>
      name.split('-').some((word) => words.includes(word)),
    );
  // A query that is in some icon names and has synonyms in other names.
  const entry = Object.entries(searchSynonyms.synonyms).find(
    ([query, words]) =>
      h.catalog.icons.some(({ name }) => name.split('-').includes(query)) &&
      viaSynonym(words).some(({ name }) => !name.includes(query)) &&
      // A category name that contains the query would match every icon in it.
      h.catalog.categories.every(
        ({ name }) => !name.toLowerCase().includes(query),
      ),
  );
  assert.ok(entry, 'a synonym with text matches and synonym matches exists');
  const [query, words] = entry;
  // Icons that only a synonym finds: no text of theirs contains the query.
  const categoryNames = new Map(
    h.catalog.categories.map(({ id, name }) => [id, name]),
  );
  const synonymOnly = new Set(
    viaSynonym(words)
      .filter(
        (icon) =>
          ![
            icon.name,
            icon.originalName,
            icon.componentName,
            icon.id,
            ...icon.categories.map((id) => categoryNames.get(id)),
          ].some((text) => text.toLowerCase().includes(query)),
      )
      .map(({ id }) => id),
  );
  assert.ok(synonymOnly.size > 0);
  await search(t, h, query);
  const sortTrigger = () => h.document.querySelector('[data-icon-sort]');
  const names = () =>
    h.tiles.map((tile) => h.catalog.byId.get(tile.dataset.id).name);
  // A search starts in order of relevance.
  assert.match(sortTrigger().getAttribute('aria-label'), /Relevance/);
  const shown = h.tiles.map((tile) => tile.dataset.id);
  assert.ok([...synonymOnly].every((id) => shown.includes(id)));
  // Names with a word that starts with the query are strong matches.
  const firstSynonym = shown.findIndex((id) => synonymOnly.has(id));
  const lastByName = shown.findLastIndex((id) =>
    h.catalog.byId
      .get(id)
      .name.split('-')
      .some((word) => word.startsWith(query)),
  );
  assert.ok(lastByName < firstSynonym, 'strong matches come first');

  // Name (A to Z) lists the same icons by name only.
  await click(sortTrigger());
  await click(h.document.querySelector('[data-sort-value="alphabetical"]'));
  const collator = new Intl.Collator('en', {
    numeric: true,
    sensitivity: 'base',
  });
  const key = (name) => name.replace(/-(?=\d)/g, '');
  assert.deepEqual(
    names(),
    names().sort((a, b) => collator.compare(key(a), key(b))),
  );
  assert.equal(h.tiles.length, shown.length);

  // Relevance is an option only while a search has results.
  await click(sortTrigger());
  assert.ok(h.document.querySelector('[data-sort-value="relevance"]'));
  await click(h.document.querySelector('[data-sort-value="relevance"]'));
  assert.deepEqual(
    h.tiles.map((tile) => tile.dataset.id),
    shown,
  );
  await search(t, h, '');
  assert.match(sortTrigger().getAttribute('aria-label'), /Name/);
  await click(sortTrigger());
  assert.equal(h.document.querySelector('[data-sort-value="relevance"]'), null);
});

test('a search with a typing error or a plural finds the corrected word', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const { icons } = await fixture.load('lib/catalog.ts');
  const { searchIcons } = await fixture.load('lib/icon-search.ts');
  const ids = (query) => searchIcons(icons, query).map(({ id }) => id);
  // A name word of eight or more letters that is not the start of another.
  const words = [...new Set(icons.flatMap(({ name }) => name.split('-')))];
  const word = words.find(
    (candidate) =>
      candidate.length >= 8 &&
      words.every(
        (other) => other === candidate || !other.startsWith(candidate),
      ),
  );
  assert.ok(word);
  const expected = ids(word);
  assert.ok(expected.length > 0);
  // One wrong letter, two letters in the wrong order, and a plural.
  const wrongLetter = `${word.slice(0, 4)}${word[4] === 'q' ? 'z' : 'q'}${word.slice(5)}`;
  const swapped = `${word.slice(0, 3)}${word[4]}${word[3]}${word.slice(5)}`;
  for (const typed of [wrongLetter, swapped, `${word}s`]) {
    assert.deepEqual(ids(typed), expected, typed);
  }
  // A word that is not near a known word finds nothing.
  assert.deepEqual(ids('qqqqzzzz'), []);
});

test('a hand-added synonym ranks before partial text matches in the search dialog', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const { icons } = await fixture.load('lib/catalog.ts');
  const { searchIcons } = await fixture.load('lib/icon-search.ts');
  const wordsOf = ({ name }) => name.split('-');
  // A hand-added query that is also a part of longer words in other names.
  const entry = Object.entries(searchSynonyms.added).find(([query]) =>
    icons.some(
      (icon) => icon.name.includes(query) && !wordsOf(icon).includes(query),
    ),
  );
  assert.ok(entry, 'a hand-added query with partial text matches exists');
  const [query, words] = entry;
  const results = searchIcons(icons, query);
  const lastAdded = results.findLastIndex((icon) =>
    wordsOf(icon).some((word) => words.includes(word)),
  );
  const firstPartial = results.findIndex(
    (icon) =>
      !wordsOf(icon).includes(query) &&
      !wordsOf(icon).some((word) => words.includes(word)),
  );
  assert.ok(lastAdded >= 0 && lastAdded < firstPartial);
});

test('a search lists names that start a word with the query before names that contain it', async (t) => {
  const fixture = createDomFixture(t, 'https://example.test/');
  const { icons } = await fixture.load('lib/catalog.ts');
  const { searchIcons } = await fixture.load('lib/icon-search.ts');
  const starts = (icon, query) =>
    icon.name.split('-').some((word) => word.startsWith(query));
  // The first three letters of a name that are also inside other words.
  const query = icons
    .map(({ name }) => name.slice(0, 3))
    .find(
      (start) =>
        /^[a-z]{3}$/.test(start) &&
        icons.some((icon) => icon.name.includes(start) && !starts(icon, start)),
    );
  assert.ok(query, 'a word start that is also inside other words exists');
  // A name that is typed or pasted with its hyphens, complete or not.
  const typed = icons.find(({ name }) => /-[a-z]{2,}$/.test(name));
  assert.equal(searchIcons(icons, typed.name)[0], typed);
  assert.ok(searchIcons(icons, typed.name.slice(0, -1)).includes(typed));
  const results = searchIcons(icons, query);
  const lastStart = results.findLastIndex((icon) => starts(icon, query));
  const firstInside = results.findIndex(
    (icon) => icon.name.includes(query) && !starts(icon, query),
  );
  assert.ok(firstInside > lastStart, 'word starts come first');
});

test('users can filter, save and remove icons, then export the selection or full library', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/', { actions: true });
  const category = pickCategory(h.catalog);
  let copiedCode;
  Object.defineProperty(h.window.navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: async (text) => {
        copiedCode = text;
      },
    },
  });
  await click(
    h.document.querySelector(
      `[role="listbox"][aria-label="Icon categories"] [role="option"][aria-label="${category.name}"]`,
    ),
  );
  assert.equal(
    new URLSearchParams(h.window.location.search).get('category'),
    category.id,
  );
  assert.equal(h.tiles.length, category.icons.length);
  const selected = h.tiles
    .slice(0, 2)
    .map((tile) => h.catalog.byId.get(tile.dataset.id));
  for (const icon of selected) {
    const tile = h.tiles.find((element) => element.dataset.id === icon.id);
    const toggle = tile.parentElement.querySelector(
      'button[aria-label^="Select "]',
    );
    await click(toggle);
    assert.equal(toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(tile.getAttribute('aria-pressed'), 'false');
  }
  await click(h.document.querySelector('button[data-selection-trigger]'));
  const dialog = h.document.querySelector('[data-selection-dialog]');
  const [jsxTab, shadcnTab] = dialog.querySelectorAll('[role="tab"]');
  const copyShadcnCommand = () =>
    click(
      dialog
        .querySelector('pre[aria-label="shadcn command for selected icons"]')
        ?.closest('[data-slot="code-block"]')
        ?.querySelector('button[aria-label="Copy code"]'),
    );
  assert.equal(dialog.querySelectorAll('li').length, 2);
  assert.equal(jsxTab.getAttribute('aria-selected'), 'true');
  assert.equal(shadcnTab.getAttribute('aria-selected'), 'false');
  await click(shadcnTab);
  assert.equal(shadcnTab.getAttribute('aria-selected'), 'true');
  await copyShadcnCommand();
  assert.equal(
    copiedCode,
    `npx shadcn@latest add robertweisbecker/fyicons/${selected[0].name} robertweisbecker/fyicons/${selected[1].name}`,
  );
  await click(dialog.querySelector('[data-remove-icon]'));
  assert.equal(dialog.querySelectorAll('li').length, 1);
  assertIconDownload(dialog.querySelector('li a[download]'), selected[1]);
  await copyShadcnCommand();
  assert.equal(
    copiedCode,
    `npx shadcn@latest add robertweisbecker/fyicons/${selected[1].name}`,
  );
  await click(jsxTab);
  const jsx = dialog.querySelector(
    'pre[aria-label="React JSX for selected icons"]',
  ).textContent;
  assert.ok(jsx.includes(`<${selected[1].componentName} />`));
  assert.ok(!jsx.includes(`<${selected[0].componentName} />`));
  // Hold the source response to exercise real asynchronous packaging, rather than
  // assuming React's click flush also finishes fetches and Web Crypto work.
  const sourceGate = Promise.withResolvers();
  const fetchSource = globalThis.fetch;
  t.mock.method(globalThis, 'fetch', async (url, ...args) => {
    if (String(url).includes('/icon-sources/')) await sourceGate.promise;
    return fetchSource(url, ...args);
  });
  const { downloads, completed } = captureSelectionDownload(t, h.window);
  await click(dialog.querySelector('button[data-download-icons="selected"]'));
  assert.equal(
    downloads.length,
    0,
    'no archive downloads before its sources resolve',
  );
  await act(async () => {
    sourceGate.resolve();
    await completed;
  });
  assert.equal(downloads.length, 1);
  assert.equal(downloads[0].filename, 'fyicons-selected.zip');
  const { blob } = downloads[0];
  assert.equal(blob.type, 'application/zip');
  const archive = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  const manifest = JSON.parse(strFromU8(archive['manifest.json']));
  assert.ok(!Object.hasOwn(manifest, 'categories'));
  const { categories, ...expectedIcon } = selected[1];
  assert.ok(categories.includes(category.id));
  assert.deepEqual(manifest.icons, [expectedIcon]);
  const fullDownload = h.document.querySelector('a[data-download-icons="all"]');
  assert.ok(fullDownload, 'full library download link exists');
  assert.equal(fullDownload.download, 'fyicons.zip');
  assert.equal(fullDownload.href, 'https://example.test/downloads/fyicons.zip');
  await h.remount();
  await click(h.document.querySelector('button[data-selection-trigger]'));
  const restored = h.document.querySelectorAll(
    '[data-selection-dialog] [data-remove-icon]',
  );
  assert.deepEqual(
    [...restored].map((button) => button.getAttribute('aria-label')),
    [`Remove ${h.catalog.getIconDisplayName(selected[1])}`],
    'only the remaining icon is restored from storage',
  );

  // The copied example and the script must agree after removing an icon.
  const saved = h.document.querySelector('[data-selection-dialog]');
  await click(
    [...saved.querySelectorAll('[role="tab"]')].find(
      (tab) => tab.textContent === 'HTML',
    ),
  );
  const downloadsBeforeCopy = downloads.length;
  await click(saved.querySelector('button[aria-label="Copy HTML"]'));
  const html = copiedCode;
  await click(saved.querySelector('button[aria-label="Copy JavaScript"]'));
  assert.equal(
    downloads.length,
    downloadsBeforeCopy,
    'neither copy action downloads a file',
  );
  const page = browserPage(html, copiedCode);
  t.after(() => page.window.close());
  assert.equal(
    page.document.querySelector('script[defer]').getAttribute('src'),
    './fyicons.js',
  );
  assert.deepEqual([...page.window.FYIcons.names], [selected[1].name]);
  const elements = [...page.document.querySelectorAll('fy-icon')];
  assert.deepEqual(
    elements.map((icon) => icon.name),
    [selected[1].name],
  );
  const template = page.document.createElement('template');
  template.innerHTML = strFromU8(archive[expectedIcon.file]);
  const expected = template.content.firstElementChild;
  expected.setAttribute('part', 'svg');
  expected.setAttribute('aria-hidden', 'true');
  assert.ok(expected.isEqualNode(elements[0].shadowRoot.firstElementChild));
  assert.deepEqual(page.warnings, []);
});

test('the icon grid has two tab stops: arrows follow the layout, the active tile and its toggle take Tab, and the open inspector follows focus', async (t) => {
  const h = await mountApp(t, 'https://example.test/icons/');
  const tiles = h.tiles;
  assert.equal(tiles.length, h.catalog.icons.length);
  const toggles = [
    ...h.document.querySelectorAll(
      '[data-icon-tile] button[aria-label^="Select "]',
    ),
  ];
  assert.equal(toggles.length, tiles.length);
  // The tile with the tab stop, and the toggle with the tab stop.
  const stops = () =>
    [tiles, toggles].map((list) =>
      list.flatMap((element, index) => (element.tabIndex === 0 ? [index] : [])),
    );
  assert.deepEqual(stops(), [[0], [0]]);
  // Pick a layout with a short last row as the catalog grows.
  assert.ok(tiles.length > 0);
  let columns = 4;
  while (tiles.length % columns === 0) columns++;
  const last = tiles.length - 1;
  const measure = h.window.Element.prototype.getBoundingClientRect;
  t.mock.method(
    h.window.Element.prototype,
    'getBoundingClientRect',
    function () {
      const index = tiles.indexOf(this);
      if (index < 0) return measure.call(this);
      const left = (index % columns) * 100;
      const top = Math.floor(index / columns) * 100;
      return { left, top, right: left + 80, bottom: top + 80 };
    },
  );
  const key = async (name, init = {}) => {
    const event = new h.window.KeyboardEvent('keydown', {
      key: name,
      bubbles: true,
      cancelable: true,
      ...init,
    });
    await act(async () => h.document.activeElement.dispatchEvent(event));
    return event;
  };
  const focused = () => tiles.indexOf(h.document.activeElement);

  await act(async () => tiles[0].focus());
  const edge = await key('ArrowUp');
  assert.equal(focused(), 0, 'Up on the first row stays');
  assert.ok(edge.defaultPrevented, 'and does not scroll the page');
  await key('ArrowLeft');
  assert.equal(focused(), 0, 'Left on the first tile stays');
  await key('ArrowRight');
  assert.equal(focused(), 1);
  await key('ArrowDown');
  assert.equal(focused(), 1 + columns, 'Down moves one row');
  await key('Home');
  assert.equal(focused(), columns, 'Home goes to the start of the row');
  await key('End');
  assert.equal(focused(), 2 * columns - 1, 'End goes to the end of the row');
  await key('ArrowRight');
  assert.equal(focused(), 2 * columns, 'Right continues on the next row');
  await key('End', { ctrlKey: true });
  assert.equal(focused(), last);
  await key('ArrowDown');
  assert.equal(focused(), last, 'Down on the last row stays');
  await key('ArrowUp');
  await key('End');
  await key('ArrowDown');
  assert.equal(focused(), last, 'Down past a short last row goes to its end');
  await key('Home', { metaKey: true });
  assert.equal(focused(), 0);
  assert.deepEqual(stops(), [[0], [0]]);

  const space = await key(' ');
  assert.ok(!space.defaultPrevented, 'Space on a tile is its native press');
  assert.equal(toggles[0].getAttribute('aria-pressed'), 'false');
  await key('ArrowRight');
  assert.deepEqual(stops(), [[1], [1]], 'the toggle stop moves with the tile');
  await click(toggles[1]);
  assert.equal(toggles[1].getAttribute('aria-pressed'), 'true');
  assert.equal(
    h.document.querySelectorAll('.icon-tile[aria-pressed="true"]').length,
    0,
    'neither focus nor a toggle opens the inspector',
  );
  await act(async () => toggles[3].focus());
  assert.deepEqual(stops(), [[3], [3]], 'a focused toggle takes the tab stop');
  await act(async () => toggles[1].focus());
  await key('ArrowDown');
  assert.equal(
    focused(),
    1 + columns,
    'an arrow on a toggle moves from its tile',
  );
  await key('ArrowUp');

  await click(tiles[1]);
  assert.equal(tiles[1].getAttribute('aria-pressed'), 'true');
  // The inspector takes focus when it opens.
  await act(async () => tiles[1].focus());
  await key('ArrowRight');
  assert.equal(focused(), 2);
  assert.deepEqual(
    tiles.filter((tile) => tile.getAttribute('aria-pressed') === 'true'),
    [tiles[2]],
    'the open inspector follows focus by one tile',
  );
});
