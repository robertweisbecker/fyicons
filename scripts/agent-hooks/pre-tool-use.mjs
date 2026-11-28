// Runs before an agent edits a file or runs a shell command. It blocks edits to
// generated files, and edits or commits that would add private content.
import { existsSync, readFileSync } from 'node:fs';
import { commitFindings } from './commit.mjs';
import { generatorFor } from './generated.mjs';
import { block, locate, normalize, readInput } from './lib.mjs';
import { reasonsFor, report, scannable } from './private-content.mjs';

const { changes, command, cwd } = normalize(readInput());
const found = [];
for (const { file, added } of changes) {
  const target = locate(file, cwd);
  if (!target) continue;
  const generator = generatorFor(target.relative);
  if (generator)
    block(
      `${target.relative} is generated. Change its source or generator, then run \`${generator}\`. See docs/icon-sources.md.`,
    );
  const matches = added.flatMap((line) =>
    reasonsFor(line).map((reason) => ({ line, reason })),
  );
  if (!matches.length || !scannable(target.root, [target.relative]).length)
    continue;
  // Some agents send the complete file. Report only lines that are new to it.
  const existing = new Set(
    existsSync(target.absolute)
      ? readFileSync(target.absolute, 'utf8').split('\n')
      : [],
  );
  for (const { line, reason } of matches)
    if (!existing.has(line)) found.push(`${target.relative}: ${reason}`);
}
found.push(...commitFindings(command, cwd));
if (found.length) block(report([...new Set(found)]));
