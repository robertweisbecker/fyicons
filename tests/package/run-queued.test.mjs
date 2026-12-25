import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(
  new URL('../../scripts/run-queued.mjs', import.meta.url),
);

async function freePort() {
  const server = createServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();
  server.close();
  await once(server, 'close');
  return port;
}

function start(port, code, env = {}) {
  const { CI: _ci, FYICONS_QUEUE: _queue, ...inherited } = process.env;
  const child = spawn(
    process.execPath,
    [script, process.execPath, '-e', code],
    {
      env: { ...inherited, FYICONS_QUEUE_PORT: String(port), ...env },
    },
  );
  const run = { child, stdout: '', stderr: '' };
  for (const name of ['stdout', 'stderr'])
    child[name].setEncoding('utf8').on('data', (text) => {
      run[name] += text;
      child.emit('output');
    });
  run.closed = once(child, 'close').then(([status]) => status);
  run.shows = async (name, pattern) => {
    while (!pattern.test(run[name])) await once(child, 'output');
  };
  return run;
}
// Runs until its input closes.
const hold = "console.log('started'); process.stdin.resume()";

test('a second command waits, then runs and keeps its exit code', async () => {
  const port = await freePort();
  const first = start(port, hold);
  await first.shows('stdout', /started/);
  const second = start(port, "console.log('ran'); process.exit(3)");
  await second.shows('stderr', /Waiting for another command: .*started/);
  assert.equal(second.stdout, '');
  first.child.stdin.end();
  assert.equal(await first.closed, 0);
  assert.equal(await second.closed, 3);
  assert.match(second.stdout, /ran/);
});

test('a killed command gives up its turn', async () => {
  const port = await freePort();
  const first = start(port, hold);
  await first.shows('stdout', /started/);
  const second = start(port, "console.log('ran')");
  await second.shows('stderr', /Waiting/);
  first.child.kill('SIGKILL');
  first.child.stdin.end();
  assert.equal(await second.closed, 0);
});

test('a stopped command keeps its turn until its workers end', async (t) => {
  const port = await freePort();
  // The worker needs some time to stop. Its parent ends immediately.
  const worker = `
    process.on('SIGTERM', () =>
      setTimeout(() => { console.log('worker stopped'); process.exit(); }, 500));
    process.stdin.on('end', () => process.exit()).resume();
    console.log('started');`;
  const first = start(
    port,
    `require('node:child_process').spawn(process.execPath, ['-e', ${JSON.stringify(worker)}], { stdio: 'inherit' })`,
  );
  t.after(() => first.child.stdin.end());
  await first.shows('stdout', /started/);
  const second = start(port, "console.log('ran')");
  await second.shows('stderr', /Waiting/);
  first.child.kill('SIGTERM');
  await second.shows('stdout', /ran/);
  assert.match(first.stdout, /worker stopped/);
  assert.equal(await first.closed, 143);
});

test('nested commands, CI, long waits and other programs do not block', async (t) => {
  const port = await freePort();
  const first = start(port, hold);
  t.after(() => first.child.stdin.end());
  await first.shows('stdout', /started/);
  for (const env of [
    { FYICONS_QUEUE: 'held' },
    { CI: 'true' },
    { FYICONS_QUEUE_MAX_WAIT_MS: '50' },
  ])
    assert.equal(await start(port, '', env).closed, 0);

  const other = createServer((socket) => socket.end('HTTP/1.1 400\n'));
  other.listen(0, '127.0.0.1');
  t.after(() => other.close());
  await once(other, 'listening');
  const run = start(other.address().port, '');
  assert.equal(await run.closed, 0);
  assert.match(run.stderr, /Running without the queue/);
});
