// Scans complete files: node scripts/agent-hooks/check-private-content.mjs <path>...
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { block } from './lib.mjs';
import { reasonsFor, report, scannable } from './private-content.mjs';

const root = process.cwd();
const files = process.argv
  .slice(2)
  .map((file) => path.relative(root, path.resolve(file)));
const found = [];
for (const file of scannable(root, files)) {
  if (!existsSync(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (text.includes('\0')) continue;
  text.split('\n').forEach((line, index) => {
    for (const reason of reasonsFor(line))
      found.push(`${file}:${index + 1}: ${reason}`);
  });
}
if (found.length) block(report(found));
