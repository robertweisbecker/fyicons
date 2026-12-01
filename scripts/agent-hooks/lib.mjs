import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function git(cwd, ...args) {
  return execFileSync('git', ['-C', cwd, ...args], {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
}

/** Return a command's output, or null when Git reports an error. */
export function tryGit(cwd, ...args) {
  try {
    return git(cwd, ...args);
  } catch {
    return null;
  }
}

/** Read the JSON payload that the agent sends on stdin. */
export function readInput() {
  try {
    return JSON.parse(readFileSync(0, 'utf8')) ?? {};
  } catch {
    return {};
  }
}

/** Return the shared Git directory and checkout root for a directory. */
function repository(directory) {
  const output = tryGit(
    directory,
    'rev-parse',
    '--path-format=absolute',
    '--git-common-dir',
    '--show-toplevel',
  );
  const [commonDir, root] = output?.split('\n') ?? [];
  return { commonDir, root };
}
let ownCommonDir;

/**
 * Return the checkout that contains a directory, or null for other repositories.
 * Agents can edit a linked worktree from a session in the main checkout, so the
 * root comes from the file instead of from the agent's project directory.
 */
export function checkoutRoot(directory) {
  ownCommonDir ??= repository(
    path.dirname(fileURLToPath(import.meta.url)),
  ).commonDir;
  const { commonDir, root } = repository(directory);
  return commonDir && commonDir === ownCommonDir ? root : null;
}

/** Resolve a file to its checkout and repository-relative POSIX path. */
export function locate(file, cwd) {
  const absolute = path.resolve(cwd, file);
  let directory = path.dirname(absolute);
  while (!existsSync(directory)) directory = path.dirname(directory);
  const root = checkoutRoot(directory);
  if (!root) return null;
  const resolved = path.join(
    realpathSync(directory),
    path.relative(directory, absolute),
  );
  const relative = path.relative(realpathSync(root), resolved);
  return { root, absolute, relative: relative.split(path.sep).join('/') };
}

/** Parse the files that an apply_patch body touches and the lines it adds. */
export function parsePatch(text) {
  const changes = [];
  if (!text.includes('*** Begin Patch')) return changes;
  let current;
  for (const line of text.split('\n')) {
    const header =
      /^\*\*\* (?:(?:Add|Update|Delete) File|Move to): (.+?)\s*$/.exec(line);
    if (header) changes.push((current = { file: header[1], added: [] }));
    else if (line.startsWith('*** End Patch')) current = undefined;
    else if (line.startsWith('+')) current?.added.push(line.slice(1));
  }
  return changes;
}

/**
 * Convert an agent payload to file changes and a shell command.
 *
 * - Claude Code: Edit and Write with file_path; Bash with command.
 * - Codex: apply_patch or Bash, with the patch or command in command.
 * - Cursor: Write sends the complete new file in content. Delete sends
 *   file_path. Shell sends cwd or working_directory. afterFileEdit sends
 *   file_path at the top level.
 */
export function normalize(input) {
  const args = input.tool_input ?? input;
  const cwd = args.cwd || args.working_directory || input.cwd || process.cwd();
  const command = typeof args.command === 'string' ? args.command : '';
  const changes = parsePatch(command);
  const file = args.file_path ?? args.notebook_path;
  if (typeof file === 'string') {
    const texts = [
      args.content,
      args.new_string,
      args.new_source,
      ...(args.edits ?? []).map((edit) => edit.new_string),
    ];
    changes.push({
      file,
      added: texts
        .filter((text) => typeof text === 'string')
        .flatMap((text) => text.split('\n')),
    });
  }
  return { changes, command, cwd };
}

/** All three agents block on exit code 2 and show stderr to the model. */
export function block(message) {
  process.stderr.write(message.trimEnd() + '\n');
  process.exit(2);
}
