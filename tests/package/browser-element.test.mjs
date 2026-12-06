import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { renderBrowserBundle } from '../../scripts/lib/browser-element.mjs';

const svg = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">${inner}</svg>`;
const sun = '<path stroke="currentColor" d="M8 1v14"/>';
const moon = '<path fill="currentColor" d="M2 2h12v12H2z"/>';
/** The path data that an element shows. */
const drawn = (icon) => icon.querySelector('svg > path')?.getAttribute('d');
const icons = [
  { name: 'sun', svg: svg(sun), aliases: ['sun-16.svg', 'sunshine'] },
  { name: 'moon', svg: svg(moon), aliases: ['night', 'moon'] },
  { name: 'moon-fill', svg: svg(moon), aliases: ['night'] },
];

/** Run bundles in a page. jsdom has no constructed stylesheets, so add the two members the element calls. */
function page(body, ...bundles) {
  const dom = new JSDOM(`<!doctype html><body>${body}</body>`, {
    runScripts: 'dangerously',
    pretendToBeVisual: true,
  });
  const { window } = dom;
  window.CSSStyleSheet.prototype.replaceSync = () => {};
  window.document.adoptedStyleSheets = [];
  const warnings = [];
  window.console.warn = (message) => warnings.push(message);
  for (const bundle of bundles) window.eval(bundle);
  // The element checks for a missing name after the page loads, plus a frame.
  const frame = () =>
    new Promise((done) => window.requestAnimationFrame(() => done()));
  const settled = async () => {
    if (window.document.readyState === 'loading')
      await new Promise((done) =>
        window.document.addEventListener('DOMContentLoaded', done, {
          once: true,
        }),
      );
    await frame();
    await frame();
  };
  return { window, document: window.document, warnings, settled };
}

const bundle = renderBrowserBundle(icons, '1.2.3');

test('the element draws an icon by name and writes no attributes', () => {
  const { document, window, warnings } = page(
    '<fy-icon name="sun" class="mine"></fy-icon>',
    bundle,
  );
  const icon = document.querySelector('fy-icon');
  const art = icon.firstElementChild;
  assert.equal(icon.childNodes.length, 1);
  assert.equal(art.namespaceURI, 'http://www.w3.org/2000/svg');
  assert.deepEqual(
    art.getAttributeNames().map((name) => [name, art.getAttribute(name)]),
    [
      ['xmlns', 'http://www.w3.org/2000/svg'],
      ['viewBox', '0 0 16 16'],
      ['fill', 'none'],
      ['aria-hidden', 'true'],
    ],
  );
  assert.equal(drawn(icon), 'M8 1v14');
  assert.equal(art.firstElementChild.getAttribute('stroke'), 'currentColor');
  assert.deepEqual(icon.getAttributeNames(), ['name', 'class']);

  icon.name = 'moon';
  assert.equal(drawn(icon), 'M2 2h12v12H2z');
  const copy = icon.cloneNode(true);
  copy.name = 'sun';
  icon.after(copy);
  assert.equal(drawn(copy), 'M8 1v14');
  assert.equal(drawn(icon), 'M2 2h12v12H2z');
  assert.deepEqual(icon.getAttributeNames(), ['name', 'class']);

  assert.equal(window.FYIcons.version, '1.2.3');
  assert.deepEqual([...window.FYIcons.names], ['sun', 'moon', 'moon-fill']);
  assert.equal(window.FYIcons.has('sunshine'), false);
  assert.deepEqual(warnings, []);
});

test('an unknown name shows a placeholder and gives one useful warning', () => {
  const { document, warnings } = page(
    '<fy-icon name="sunn"></fy-icon><fy-icon name="sunn"></fy-icon>' +
      '<fy-icon name="sunshine"></fy-icon><fy-icon name="night"></fy-icon>',
    bundle,
  );
  for (const icon of document.querySelectorAll('fy-icon'))
    assert.ok(icon.querySelector('svg[data-fy-missing] > rect'));
  assert.deepEqual(warnings, [
    '[fyicons] Unknown icon "sunn". Did you mean "sun"?',
    '[fyicons] Unknown icon "sunshine". It was renamed to "sun".',
    '[fyicons] Unknown icon "night". It was renamed to "moon" or "moon-fill".',
  ]);
});

test('an element without a name warns after the page had time to set one', async () => {
  const { document, warnings, settled } = page('', bundle);
  const late = document.createElement('fy-icon');
  document.body.append(late);
  late.name = 'sun';
  const empty = document.createElement('fy-icon');
  document.body.append(empty);
  await settled();
  assert.equal(drawn(late), 'M8 1v14');
  assert.ok(empty.querySelector('svg[data-fy-missing]'));
  assert.deepEqual(warnings, ['[fyicons] <fy-icon> has no name.']);
});

test('the first copy of the script stays in use', () => {
  const { document, window, warnings } = page(
    '<fy-icon name="sun"></fy-icon>',
    bundle,
    bundle,
    renderBrowserBundle(icons.slice(1), '2.0.0'),
  );
  assert.equal(window.FYIcons.version, '1.2.3');
  assert.equal(drawn(document.querySelector('fy-icon')), 'M8 1v14');
  assert.deepEqual(warnings, [
    '[fyicons] Version 2.0.0 loaded after 1.2.3. The first copy stays in use.',
  ]);
});

test('the bundle rejects artwork that it cannot draw safely', () => {
  const reject = (inner, pattern) =>
    assert.throws(
      () => renderBrowserBundle([{ name: 'bad', svg: inner }], '1.2.3'),
      pattern,
    );
  reject(sun, /Unexpected SVG root/);
  reject(
    svg(sun).replace('fill="none"', 'fill="none" stroke-width="2"'),
    /Unexpected SVG root/,
  );
  reject(svg('<path id="a" d="M0 0"/>'), /cannot contain an ID/);
  reject(svg('<path fill="url(#a)" d="M0 0"/>'), /cannot contain an ID/);
  reject(svg('<desc></script></desc>'), /script end tag/);
});
