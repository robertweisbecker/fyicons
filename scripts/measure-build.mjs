import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

async function fileBytes(directory, include = () => true) {
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  });
  const files = entries.filter(
    (entry) => entry.isFile() && include(entry.name),
  );
  const sizes = await Promise.all(
    files.map((entry) => stat(join(entry.parentPath, entry.name))),
  );
  return sizes.reduce((total, file) => total + file.size, 0);
}

const [assets, framework, pages] = await Promise.all([
  fileBytes('public'),
  fileBytes('.next/static'),
  fileBytes('.next/server/app', (name) => /\.(html|rsc)$/.test(name)),
]);
const bytes = assets + framework + pages;
console.log(
  `Public assets: ${assets} bytes. Framework assets: ${framework} bytes. Prerendered HTML and RSC: ${pages} bytes.`,
);
console.log(`Total: ${(bytes / 1024 / 1024).toFixed(2)} MiB (${bytes} bytes).`);
if (bytes > 7.25 * 1024 * 1024)
  console.warn(
    'Warning: Build exceeds the 7.25 MiB deployment budget. Check for duplicate icon data or media.',
  );
