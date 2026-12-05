import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeCatalog } from '../../apps/site/src/lib/catalog-codec.ts';

// Round-trip fixtures through JSON text, as the site imports the generated file.
function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

test('production decoder preserves metadata, Unicode, optional omissions and row order', () => {
  const metadata = { name: 'Catalogue café ☕', source: { id: 'fixture' } };
  const sourceSvgs = [
    '<svg><title>Café ☕ &amp; 図形</title></svg>\r\n',
    '<svg/>\n',
  ];
  const decoded = decodeCatalog({
    metadata: plain(metadata),
    iconFields: ['filename', 'id', 'aliases', 'variantProperties', 'addedAt'],
    iconRows: plain([
      [
        'café-16.svg',
        '12:34',
        ['coffee', '☕'],
        { Style: '図形' },
        '2026-10-01T00:00:00.000Z',
      ],
      ['second-16.svg', '90:12', [], null, null],
    ]),
    svgArchive: 'Source SVGs are no longer part of the runtime payload',
  });
  assert.deepEqual(decoded, {
    ...metadata,
    icons: [
      {
        filename: 'café-16.svg',
        id: '12:34',
        aliases: ['coffee', '☕'],
        variantProperties: { Style: '図形' },
        addedAt: '2026-10-01T00:00:00.000Z',
        width: 16,
        height: 16,
        file: 'icons/café-16.svg',
      },
      {
        filename: 'second-16.svg',
        id: '90:12',
        aliases: [],
        width: 16,
        height: 16,
        file: 'icons/second-16.svg',
      },
    ],
  });
});

test('production decoder discards legacy private provenance and never reconstructs links', () => {
  const compact = {
    metadata: plain({ source: { fileKey: 'fixture-file' } }),
    iconFields: ['id', 'filename', 'sourceUrl'],
    iconRows: plain([
      [
        '1:2',
        'custom-16.svg',
        'https://www.figma.com/design/other-file/source?node-id=9-8',
      ],
      ['3:4', 'default-16.svg', null],
      ['5:6', 'empty-16.svg', ''],
    ]),
    svgArchive: 'Legacy SVG payloads are ignored',
  };
  const decoded = decodeCatalog(compact);
  assert.deepEqual(decoded.source, { id: '' });
  assert.deepEqual(
    decoded.icons.map(({ id }) => id),
    ['1:2', '3:4', '5:6'],
  );
  assert.doesNotMatch(
    JSON.stringify(decoded),
    /sourceUrl|fileKey|figma\.com|fixture-file|other-file/,
  );
});
