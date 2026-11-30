// Runs after an agent edits a file. It formats files that were already formatted
// at HEAD, and new files, so that it does not change unrelated lines.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { generatorFor } from './generated.mjs';
import { locate, normalize, readInput, tryGit } from './lib.mjs';

const { changes, cwd } = normalize(readInput());
for (const { file } of changes) {
  const target = locate(file, cwd);
  if (!target || !existsSync(target.absolute) || generatorFor(target.relative))
    continue;
  try {
    const { root, absolute, relative } = target;
    const prettier = createRequire(path.join(root, 'package.json'))('prettier');
    const info = await prettier.getFileInfo(absolute, {
      ignorePath: ['.gitignore', '.prettierignore'].map((name) =>
        path.join(root, name),
      ),
    });
    if (info.ignored || !info.inferredParser) continue;
    const options = {
      ...(await prettier.resolveConfig(absolute)),
      filepath: absolute,
    };
    const previous = tryGit(root, 'show', `HEAD:${relative}`);
    if (previous !== null && !(await prettier.check(previous, options)))
      continue;
    const source = readFileSync(absolute, 'utf8');
    const formatted = await prettier.format(source, options);
    if (formatted !== source) writeFileSync(absolute, formatted);
  } catch {
    // Formatting is a convenience. Missing dependencies and syntax errors must
    // not interrupt the agent.
  }
}
