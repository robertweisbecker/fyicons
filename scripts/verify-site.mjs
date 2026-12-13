import assert from 'node:assert/strict';
import { withSiteServer } from './lib/site-server.mjs';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { docsNavigation } from '../apps/site/src/lib/docs-navigation.ts';

const routes = [
  '/',
  '/icons/',
  '/examples/',
  ...docsNavigation.flatMap(({ items }) => items.map(({ href }) => href)),
];
await withSiteServer(async (base) => {
  for (const route of routes) {
    const response = await fetch(base + route, { redirect: 'manual' });
    assert.equal(response.status, 200, route);
    assert.equal(
      response.headers.get('referrer-policy'),
      'strict-origin',
      `${route}: referrer policy`,
    );
    const html = await response.text();
    const { document } = new JSDOM(html).window;
    assert.ok(document.title.includes('FYIcons'), `${route}: page title`);
    assert.ok(
      document.querySelector('meta[name="description"]')?.content,
      `${route}: description`,
    );
    assert.ok(document.querySelector('main'), `${route}: main landmark`);
    if (route.startsWith('/docs/')) {
      assert.ok(
        document.querySelector('article h1')?.textContent,
        `${route}: pre-rendered content`,
      );
      for (const { href } of docsNavigation.flatMap(({ items }) => items)) {
        assert.ok(
          document.querySelector(`nav[aria-label="Docs"] a[href$="${href}"]`),
          `${route}: sidebar link ${href}`,
        );
      }
    }
    if (route === '/icons/') {
      // React sends the content of a large Suspense boundary in a hidden element.
      const tiles = [...document.querySelectorAll('main .icon-tile')];
      assert.equal(tiles.length, 96, 'initial icon tiles');
      assert.ok(
        tiles.every((tile) => !tile.closest('[hidden]')),
        'visible initial tiles',
      );
    }
    assert.equal(
      document.querySelector('a[href*="/library/"]'),
      null,
      `${route}: obsolete link`,
    );
    assert.equal(
      document.querySelector('a[href$="/prototypes/"], a[href$="/prototypes"]'),
      null,
      `${route}: internal prototypes link`,
    );
  }
  for (const path of [
    '/prototypes/',
    '/prototypes.html',
    '/og/',
    '/og-editor/',
    '/missing-page/',
  ]) {
    assert.equal((await fetch(base + path)).status, 404, path);
  }
  for (const path of [
    '/licenses/stageshow.txt',
    '/downloads/fyicons.zip',
    '/brand-wordmarks.svg',
    '/icon-categories.json',
    '/icon-categories.schema.json',
    '/og-image.png',
    '/og-image-square.png',
    '/twitter-image.png',
  ]) {
    assert.equal(
      (await fetch(base + path, { method: 'HEAD' })).status,
      200,
      path,
    );
  }
  const catalog = JSON.parse(
    await readFile(
      new URL('../apps/site/src/data/catalog-runtime.json', import.meta.url),
      'utf8',
    ),
  );
  const checksum = catalog.iconRows[0][catalog.iconFields.indexOf('sha256')];
  const svg = await fetch(base + '/icon-sources/' + checksum + '.svg');
  assert.equal(svg.status, 200);
  assert.equal(
    createHash('sha256')
      .update(Buffer.from(await svg.arrayBuffer()))
      .digest('hex'),
    checksum,
  );
  const search = '?q=arrow%20up&icon=arrow-up';
  for (const path of ['/library', '/library/', '/library/index.html']) {
    let url = base + path + search;
    const redirect = async () => {
      const response = await fetch(url, { redirect: 'manual' });
      assert.ok([301, 308].includes(response.status), url);
      return new URL(response.headers.get('location'), url).href;
    };
    url = await redirect();
    if (path === '/library' && url === base + '/library/' + search)
      url = await redirect();
    assert.equal(url, base + '/icons/' + search);
    assert.equal((await fetch(url, { redirect: 'manual' })).status, 200);
  }
  console.log(
    `Verified ${routes.length} production pages, legacy redirects, assets, and public/private boundaries.`,
  );
});
