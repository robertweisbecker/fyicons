import { budgetFor, measureSite } from './lib/site-size.mjs';

// Run from `apps/site` after `next build`.
const { total, pages } = await measureSite('.');
const bytes = total.assets + total.framework + total.prerendered;
console.log(
  `Public assets: ${total.assets} bytes. Framework assets: ${total.framework} bytes. Prerendered HTML and RSC: ${total.prerendered} bytes.`,
);
console.log(`Total: ${(bytes / 1024 / 1024).toFixed(2)} MiB (${bytes} bytes).`);

console.log('First load, gzip-compressed:');
const over = [];
for (const [route, pageBytes] of Object.entries(pages)) {
  const budget = budgetFor(route);
  const size = Math.round(pageBytes / 1024);
  console.log(`  ${route}: ${size} KiB of ${budget} KiB`);
  if (size > budget) over.push(`${route} (${size} KiB of ${budget} KiB)`);
}
if (over.length > 0)
  console.warn(
    `Warning: First load exceeds the page budget on ${over.join(', ')}. Check for code or data that can load after the page is interactive.`,
  );
