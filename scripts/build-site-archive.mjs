import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { decodeCatalog } from '../apps/site/src/lib/catalog-codec.ts';
import { createIconArchive } from '../apps/site/src/lib/icon-archive.ts';
import { getIconComponentName } from '../apps/site/src/lib/icon-names.ts';

const root = new URL('../', import.meta.url);
const defaultOutput = new URL('apps/site/public/downloads/fyicons.zip', root);

/**
 * Build the same complete archive as selection downloads, outside the browser.
 * With `prune`, also delete the icon sources that earlier builds left behind.
 */
export async function buildSiteArchive(
  output = defaultOutput,
  { prune = false } = {},
) {
  const [compact, readme, license] = await Promise.all([
    readFile(new URL('apps/site/src/data/catalog-runtime.json', root), 'utf8'),
    readFile(new URL('apps/site/src/data/README.txt', root), 'utf8'),
    readFile(new URL('LICENSE', root), 'utf8'),
  ]);
  const { icons: catalogIcons, ...metadata } = decodeCatalog(
    JSON.parse(compact),
  );
  for (const { name, componentName } of catalogIcons) {
    if (getIconComponentName(name) !== componentName)
      throw new Error(
        `Examples must label "${name}" as ${componentName}. Handle this name in apps/site/src/lib/icon-names.ts.`,
      );
  }
  const icons = [];
  for (let index = 0; index < catalogIcons.length; index += 24) {
    icons.push(
      ...(await Promise.all(
        catalogIcons.slice(index, index + 24).map(async (icon) => {
          const svg = await readFile(
            new URL(`packages/fyicons/svg/${icon.filename}`, root),
            'utf8',
          );
          if (
            !/^[a-f0-9]{64}$/.test(icon.sha256) ||
            createHash('sha256').update(svg).digest('hex') !== icon.sha256
          )
            throw new Error(`SVG checksum mismatch: ${icon.filename}`);
          return { ...icon, svg };
        }),
      )),
    );
  }
  const archive = createIconArchive(icons, metadata, readme, license);
  const sourceDirectory = new URL('../icon-sources/', output);
  await mkdir(sourceDirectory, { recursive: true });
  for (let index = 0; index < icons.length; index += 24) {
    await Promise.all(
      icons
        .slice(index, index + 24)
        .map((icon) =>
          writeFile(new URL(`${icon.sha256}.svg`, sourceDirectory), icon.svg),
        ),
    );
  }
  await mkdir(dirname(fileURLToPath(output)), { recursive: true });
  await writeFile(output, archive);
  // Sources are named by checksum, so an edited icon leaves its old file in
  // place. Delete only after a complete build, and only files with a generated
  // name. A development session keeps them, because an open tab can still
  // request one.
  let pruned = 0;
  if (prune) {
    const current = new Set(icons.map((icon) => `${icon.sha256}.svg`));
    const stale = (await readdir(sourceDirectory)).filter(
      (name) => /^[a-f0-9]{64}\.svg$/.test(name) && !current.has(name),
    );
    await Promise.all(stale.map((name) => rm(new URL(name, sourceDirectory))));
    pruned = stale.length;
  }
  return { count: icons.length, bytes: archive.byteLength, pruned };
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const { count, bytes, pruned } = await buildSiteArchive(defaultOutput, {
    prune: process.argv.includes('--prune'),
  });
  console.log(`Built website download: ${count} icons, ${bytes} bytes.`);
  if (pruned > 0)
    console.log(`Deleted icon sources from earlier builds: ${pruned}.`);
}
