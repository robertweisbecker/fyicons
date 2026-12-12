// Outputs that generators rebuild. Keep this list in step with AGENTS.md.
const commands = [
  ['packages/fyicons/src/', 'npm run generate:icons'],
  ['apps/site/src/icons/registry.ts', 'npm run generate:icons'],
  ['apps/site/src/data/catalog-runtime.json', 'npm run generate:icons'],
  ['apps/site/src/data/catalog-summary.json', 'npm run generate:icons'],
  ['apps/site/public/icon-categories.schema.json', 'npm run generate:icons'],
  ['apps/site/src/data/search-synonyms.json', 'npm run generate:search'],
  ['apps/site/src/data/similar-icons.json', 'npm run generate:search'],
  ['registry.json', 'npm run generate:registry'],
  ['apps/site/src/data/icon-releases.json', 'npm run version:packages'],
];

/** Return the command that rebuilds a path, or undefined for source files. */
export function generatorFor(relative) {
  return commands.find(([file]) =>
    file.endsWith('/') ? relative.startsWith(file) : relative === file,
  )?.[1];
}
