import assert from 'node:assert/strict';
import test from 'node:test';
import { renderBrowserBundle } from '../../scripts/lib/browser-element.mjs';
import { browserPage } from './helpers/browser-element.mjs';

const svg = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">${inner}</svg>`;
const sun = '<path stroke="currentColor" d="M8 1v14"/>';
const moon = '<path fill="currentColor" d="M2 2h12v12H2z"/>';
const icons = [
  { name: 'sun', svg: svg(sun), aliases: ['sun-16.svg', 'sunshine'] },
  { name: 'moon', svg: svg(moon), aliases: ['night', 'moon'] },
  { name: 'moon-fill', svg: svg(moon), aliases: ['night'] },
];
const bundle = renderBrowserBundle(icons, '1.2.3');
const drawn = (icon) =>
  icon.shadowRoot.querySelector('svg > path')?.getAttribute('d');

test('an icon owns its artwork and leaves page markup untouched', (t) => {
  const { document, window, warnings } = browserPage(
    '<fy-icon name="sun" class="mine">fallback</fy-icon>',
    bundle,
  );
  t.after(() => window.close());
  const icon = document.querySelector('fy-icon');
  assert.equal(icon.textContent, 'fallback');
  assert.equal(icon.querySelector('svg'), null);
  const art = icon.shadowRoot.querySelector('svg[part="svg"]');
  assert.equal(art.namespaceURI, 'http://www.w3.org/2000/svg');
  assert.equal(art.getAttribute('viewBox'), '0 0 16 16');
  assert.equal(art.getAttribute('aria-hidden'), 'true');
  assert.equal(art.firstElementChild.getAttribute('stroke'), 'currentColor');
  assert.deepEqual(
    new Set(icon.getAttributeNames()),
    new Set(['name', 'class']),
  );

  icon.replaceChildren();
  assert.equal(drawn(icon), 'M8 1v14');
  icon.name = 'moon';
  const copy = icon.cloneNode(true);
  copy.name = 'sun';
  icon.after(copy);
  assert.equal(drawn(copy), 'M8 1v14');
  assert.equal(drawn(icon), 'M2 2h12v12H2z');
  assert.equal(window.FYIcons.version, '1.2.3');
  assert.deepEqual([...window.FYIcons.names], ['sun', 'moon', 'moon-fill']);
  assert.equal(window.FYIcons.has('sunshine'), false);
  assert.deepEqual(warnings, []);
});

test('properties set before a deferred script loads still reflect and update', (t) => {
  const { document, window, warnings } = browserPage('<fy-icon></fy-icon>');
  t.after(() => window.close());
  const icon = document.querySelector('fy-icon');
  icon.name = 'sun';
  icon.size = 24;
  window.eval(bundle);
  assert.equal(drawn(icon), 'M8 1v14');
  assert.equal(icon.getAttribute('size'), '24');
  icon.name = 'moon';
  icon.size = 32;
  assert.equal(drawn(icon), 'M2 2h12v12H2z');
  assert.equal(icon.getAttribute('size'), '32');
  icon.setAttribute('name', 'sun');
  assert.equal(icon.name, 'sun');
  assert.equal(drawn(icon), 'M8 1v14');
  assert.deepEqual(warnings, []);
});

test('a custom SVG root and local definitions survive in each shadow tree', (t) => {
  const drawing = svg(
    '<defs><clipPath id="half"><rect width="8" height="16"/></clipPath>' +
      '<mask id="cut"><rect width="16" height="16" fill="white"/></mask>' +
      '<path id="line" d="M8 1v14"/></defs>' +
      '<use href="#line" clip-path="url(#half)" mask="url(#cut)" stroke="currentColor"/>',
  ).replace('fill="none"', 'fill="none" stroke-width="2"');
  const { document, window } = browserPage(
    '<fy-icon name="test"></fy-icon><fy-icon name="test"></fy-icon>',
    renderBrowserBundle([{ name: 'test', svg: drawing }], '1.2.3'),
  );
  t.after(() => window.close());
  assert.equal(document.getElementById('line'), null);
  for (const icon of document.querySelectorAll('fy-icon')) {
    const root = icon.shadowRoot;
    assert.equal(root.querySelector('svg').getAttribute('stroke-width'), '2');
    const use = root.querySelector('use');
    assert.equal(
      root.querySelector(use.getAttribute('href')).getAttribute('d'),
      'M8 1v14',
    );
    assert.equal(use.getAttribute('clip-path'), 'url(#half)');
    assert.equal(use.getAttribute('mask'), 'url(#cut)');
    assert.equal(
      root.getElementById('cut').firstElementChild.getAttribute('fill'),
      'white',
    );
  }
});

test('unknown names show placeholders and aliases are only suggestions', (t) => {
  const { document, window, warnings } = browserPage(
    '<fy-icon name="sunn"></fy-icon><fy-icon name="sunn"></fy-icon>' +
      '<fy-icon name="sunshine"></fy-icon><fy-icon name="night"></fy-icon>',
    bundle,
  );
  t.after(() => window.close());
  for (const icon of document.querySelectorAll('fy-icon'))
    assert.ok(icon.shadowRoot.querySelector('svg[data-fy-missing] > rect'));
  assert.equal(warnings.length, 3);
  assert.match(warnings[0], /"sunn".*"sun"/);
  assert.match(warnings[1], /"sunshine".*"sun"/);
  assert.match(warnings[2], /"night".*"moon".*"moon-fill"/);
  assert.doesNotMatch(warnings.join(' '), /renamed/i);
});

test('a missing name warns only after page scripts can assign it', async (t) => {
  const { document, window, warnings } = browserPage('', bundle);
  t.after(() => window.close());
  const late = document.createElement('fy-icon');
  document.body.append(late);
  late.name = 'sun';
  const empty = document.createElement('fy-icon');
  document.body.append(empty);
  await new Promise((done) =>
    window.requestAnimationFrame(() => window.requestAnimationFrame(done)),
  );
  assert.equal(drawn(late), 'M8 1v14');
  assert.ok(empty.shadowRoot.querySelector('svg[data-fy-missing]'));
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /name/);
});

test('the first copy stays in use and only a different version warns', (t) => {
  const { document, window, warnings } = browserPage(
    '<fy-icon name="sun"></fy-icon>',
    bundle,
    bundle,
    renderBrowserBundle(icons.slice(1), '2.0.0'),
  );
  t.after(() => window.close());
  assert.equal(window.FYIcons.version, '1.2.3');
  assert.equal(drawn(document.querySelector('fy-icon')), 'M8 1v14');
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /2\.0\.0/);
  assert.match(warnings[0], /1\.2\.3/);
});

test('the bundle rejects missing SVG roots and inline script end tags', () => {
  const reject = (source, pattern) =>
    assert.throws(
      () => renderBrowserBundle([{ name: 'bad', svg: source }], '1.2.3'),
      pattern,
    );
  reject(sun, /Unexpected SVG root/);
  reject(svg('<desc></script></desc>'), /script end tag/);
});
