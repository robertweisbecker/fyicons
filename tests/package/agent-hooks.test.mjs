import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, beforeEach, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const source = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
// Assemble samples at run time so this file does not contain private data.
const key = ['aB3dE6gH9j', 'K2mN5pQ8sT1v'].join('');
const home = ['', 'Users', 'alice', 'project', 'notes.md'].join('/');
const figmaUrl = ['https://www.figma', `com/design/${key}/File`].join('.');
const chat = ['https://claude', 'ai/chat/123'].join('.');

let root;
const git = (cwd, ...args) =>
  execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8' });
const commit = (cwd) =>
  git(
    cwd,
    '-c',
    'user.name=t',
    '-c',
    'user.email=t@example.com',
    'commit',
    '-qm',
    'x',
  );
const run = (script, input, cwd = root) =>
  spawnSync(
    process.execPath,
    [path.join(root, 'scripts/agent-hooks', script)],
    {
      input: JSON.stringify(input),
      cwd,
      encoding: 'utf8',
      env: { ...process.env, CLAUDE_PROJECT_DIR: root },
    },
  );
const pre = (input, cwd) => run('pre-tool-use.mjs', input, cwd);
const blocked = (result, pattern) => {
  assert.equal(result.status, 2, result.stderr);
  assert.match(result.stderr, pattern);
};
const allowed = (result) => {
  assert.equal(result.status, 0, result.stderr);
  // Cursor rejects output that does not match its schema.
  assert.equal(result.stdout, '');
};

const patch = (...lines) =>
  ['*** Begin Patch', ...lines, '*** End Patch', ''].join('\n');
// The same one-line addition as each agent reports it.
const formats = {
  'Claude Code Write': (file, line) => ({
    tool_name: 'Write',
    cwd: root,
    tool_input: { file_path: path.join(root, file), content: `${line}\n` },
  }),
  'Claude Code Edit': (file, line) => ({
    tool_name: 'Edit',
    cwd: root,
    tool_input: {
      file_path: path.join(root, file),
      old_string: 'a',
      new_string: line,
    },
  }),
  'Codex apply_patch': (file, line) => ({
    tool_name: 'apply_patch',
    cwd: root,
    tool_input: { command: patch(`*** Add File: ${file}`, `+${line}`) },
  }),
  'Codex apply_patch in a shell': (file, line) => ({
    tool_name: 'Bash',
    cwd: root,
    tool_input: {
      command: `apply_patch <<'EOF'\n${patch(`*** Update File: ${file}`, '@@', '-a', `+${line}`)}EOF`,
    },
  }),
  'Cursor Write': (file, line) => ({
    hook_event_name: 'preToolUse',
    tool_name: 'Write',
    cwd: root,
    tool_input: { file_path: path.join(root, file), content: `${line}\n` },
  }),
};

describe('agent hooks', () => {
  before(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'fyicons-hooks-'));
    git(root, 'init', '-q');
    await cp(
      path.join(source, 'scripts/agent-hooks'),
      path.join(root, 'scripts/agent-hooks'),
      { recursive: true },
    );
    await symlink(
      path.join(source, 'node_modules'),
      path.join(root, 'node_modules'),
    );
    await writeFile(
      path.join(root, '.gitignore'),
      'artifacts/\nnode_modules\n.claude/worktrees/\n',
    );
    await writeFile(
      path.join(root, '.prettierrc.json'),
      '{"singleQuote":true}\n',
    );
    await writeFile(path.join(root, 'clean.mjs'), "export const a = 'a';\n");
    await writeFile(path.join(root, 'legacy.mjs'), 'export const a   =  "a"\n');
    await writeFile(path.join(root, 'old.md'), `first\n${home}\n`);
    git(root, 'add', '.');
    commit(root);
  });
  beforeEach(() => {
    git(root, 'reset', '-q', '--hard');
    git(root, 'clean', '-fdq');
  });
  after(() => rm(root, { recursive: true, force: true }));

  for (const [name, input] of Object.entries(formats)) {
    test(`${name}: guards generated files and private content`, () => {
      blocked(
        pre(input('packages/fyicons/src/IconX.tsx', 'x')),
        /npm run generate:icons/,
      );
      blocked(pre(input('docs/a.md', chat)), /docs\/a\.md.*: private chat/);
      allowed(pre(input('docs/a.md', 'plain text')));
    });
  }

  test('private content rules', async () => {
    const { reasonsFor } = await import(
      path.join(source, 'scripts/agent-hooks/private-content.mjs')
    );
    for (const line of [home, figmaUrl, chat, key, `KEY=${key}`, `"${key}"`])
      assert.equal(reasonsFor(line).length > 0, true, line);
    for (const line of [
      `${home} private-content: allow`,
      "import Landing from '@/home/Landing';",
      '~/project/notes.md',
      ['', 'Users', 'you', 'project'].join('/'),
      'a'.repeat(22),
      `sha512-${key}==`,
    ])
      assert.deepEqual(reasonsFor(line), [], line);
  });

  test('names the generator and skips ignored files', () => {
    const write = formats['Claude Code Write'];
    blocked(pre(write('registry.json', 'x')), /npm run generate:registry/);
    allowed(pre(write('artifacts/a.md', home)));
  });

  test('reports a match without repeating the private value', () => {
    const { stderr } = pre(formats['Claude Code Write']('a.md', figmaUrl));
    assert.doesNotMatch(stderr, new RegExp(key));
  });

  test('whole-file writes report only new matches', () => {
    const write = (content) => ({
      tool_name: 'Write',
      cwd: root,
      tool_input: { file_path: path.join(root, 'old.md'), content },
    });
    allowed(pre(write(`second\n${home}\n`)));
    blocked(pre(write(`${home}\n${chat}\n`)), /chat/);
  });

  test('a patch is checked at every file and move target', () => {
    const codex = (...lines) =>
      pre({
        tool_name: 'apply_patch',
        cwd: root,
        tool_input: { command: patch(...lines) },
      });
    blocked(
      codex(
        '*** Update File: old.md',
        '*** Move to: registry.json',
        '@@',
        '+x',
      ),
      /registry/,
    );
    blocked(codex('*** Delete File: registry.json'), /registry/);
    blocked(
      codex('*** Add File: a.md', '+ok', '*** Add File: b.md', `+${chat}`),
      /b\.md/,
    );
    allowed(codex('*** Update File: old.md', '@@', `-${home}`, '+ok'));
  });

  test('a Codex patch resolves paths from the session directory', async () => {
    await mkdir(path.join(root, 'apps/site/src/icons'), { recursive: true });
    blocked(
      pre({
        tool_name: 'apply_patch',
        cwd: path.join(root, 'apps/site'),
        tool_input: {
          command: patch('*** Add File: src/icons/registry.ts', '+x'),
        },
      }),
      /generated/,
    );
  });

  test('Cursor deletes are guarded', () => {
    blocked(
      pre({
        tool_name: 'Delete',
        cwd: root,
        tool_input: { file_path: path.join(root, 'registry.json') },
      }),
      /generated/,
    );
  });

  test('files in a linked worktree are checked against that worktree', () => {
    const tree = path.join(root, '.claude/worktrees/w');
    git(root, 'worktree', 'add', '-q', tree);
    try {
      const write = (file, content) =>
        pre({
          tool_name: 'Write',
          cwd: tree,
          tool_input: { file_path: path.join(tree, file), content },
        });
      blocked(write('registry.json', 'x'), /generated/);
      blocked(write('a.md', chat), /chat/);
      allowed(write('artifacts/a.md', chat));
    } finally {
      git(root, 'worktree', 'remove', '--force', tree);
    }
  });

  test('files outside this repository are ignored', async () => {
    const other = await mkdtemp(path.join(tmpdir(), 'fyicons-other-'));
    git(other, 'init', '-q');
    allowed(
      pre({
        tool_name: 'Write',
        cwd: other,
        tool_input: {
          file_path: path.join(other, 'registry.json'),
          content: chat,
        },
      }),
    );
    await rm(other, { recursive: true });
  });

  describe('git commit', () => {
    const shell = {
      'Claude Code and Codex': (command, cwd = root) => ({
        tool_name: 'Bash',
        cwd,
        tool_input: { command },
      }),
      'Cursor (documented)': (command, cwd = root) => ({
        tool_name: 'Shell',
        cwd: '/',
        tool_input: { command, working_directory: cwd },
      }),
      'Cursor (observed)': (command, cwd = root) => ({
        tool_name: 'Shell',
        cwd: '/',
        tool_input: { command, cwd },
      }),
    };
    for (const [name, input] of Object.entries(shell)) {
      test(`${name}: scans staged lines`, async () => {
        await writeFile(path.join(root, 'new.md'), `${chat}\n`);
        allowed(pre(input('git commit -m x')));
        allowed(pre(input('git status')));
        git(root, 'add', 'new.md');
        blocked(pre(input('git commit -m x')), /new\.md:1: private chat/);
        blocked(pre(input('git -c user.name=t commit -m x')), /new\.md/);
        blocked(
          pre(input(`cd "${root}" && git commit -m x`, tmpdir())),
          /new\.md/,
        );
        blocked(
          pre(input(`git -C "${root}" commit -m x`, tmpdir())),
          /new\.md/,
        );
      });
    }
    const bash = shell['Claude Code and Codex'];

    test('scans what the same command is about to stage', async () => {
      await writeFile(path.join(root, 'new.md'), `${chat}\n`);
      blocked(pre(bash('git add -A && git commit -m x')), /new\.md:1/);
      await rm(path.join(root, 'new.md'));
      await writeFile(path.join(root, 'clean.mjs'), `// ${chat}\n`);
      allowed(pre(bash('git commit -m x')));
      blocked(pre(bash('git commit -am x')), /clean\.mjs:1/);
    });

    test('keeps line numbers and paths correct', async () => {
      await writeFile(
        path.join(root, 'héllo.md'),
        `++ b/decoy.md\nok\n${chat}\n`,
      );
      git(root, 'config', 'diff.noprefix', 'true');
      git(root, 'add', '.');
      blocked(pre(bash('git commit -m x')), /héllo\.md:3: /);
      git(root, 'config', '--unset', 'diff.noprefix');
    });

    test('ignores removed lines', () => {
      git(root, 'rm', '-q', 'old.md');
      allowed(pre(bash('git commit -m x')));
    });
  });

  test('malformed or unrelated input does not block', () => {
    for (const input of [
      {},
      null,
      { tool_name: 'Read', tool_input: {} },
      { tool_name: 'Bash' },
    ])
      allowed(pre(input));
  });

  describe('format after edit', () => {
    const messy = 'export const a   =  "b"\n';
    const inputs = {
      'Claude Code': (file) => ({
        tool_name: 'Edit',
        cwd: root,
        tool_input: { file_path: path.join(root, file) },
      }),
      Codex: (file) => ({
        tool_name: 'apply_patch',
        cwd: root,
        tool_input: { command: patch(`*** Update File: ${file}`, '@@', '+x') },
      }),
      Cursor: (file) => ({
        hook_event_name: 'afterFileEdit',
        file_path: path.join(root, file),
        edits: [{ old_string: 'a', new_string: 'b' }],
      }),
    };
    for (const [name, input] of Object.entries(inputs)) {
      test(name, async () => {
        const edit = async (file) => {
          await writeFile(path.join(root, file), messy);
          allowed(run('post-tool-use.mjs', input(file)));
          return readFile(path.join(root, file), 'utf8');
        };
        assert.equal(await edit('clean.mjs'), "export const a = 'b';\n");
        assert.equal(await edit('added.mjs'), "export const a = 'b';\n");
        // Formatting a file that was not clean would change unrelated lines.
        assert.equal(await edit('legacy.mjs'), messy);
        assert.equal(await edit('icon.svg'), messy);
      });
    }
    test('leaves files with syntax errors alone', async () => {
      await writeFile(path.join(root, 'clean.mjs'), 'export const = (\n');
      allowed(run('post-tool-use.mjs', inputs.Cursor('clean.mjs')));
      assert.equal(
        await readFile(path.join(root, 'clean.mjs'), 'utf8'),
        'export const = (\n',
      );
    });
  });
});
