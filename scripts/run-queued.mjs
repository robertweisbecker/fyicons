// Runs a heavy command after other heavy commands on this machine finish:
//   node scripts/run-queued.mjs <command> [arguments]
// Several worktrees often build and test at the same time. Together they can
// use all memory, and then each command takes longer than it would in a queue.
import { execFileSync, spawn } from 'node:child_process';
import { connect, createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';

// The process that listens on this port holds the turn. The system closes the
// port when the process ends, so a crash cannot leave a stale lock.
const port = Number(process.env.FYICONS_QUEUE_PORT || 47616);
const maxWait = Number(process.env.FYICONS_QUEUE_MAX_WAIT_MS || 10 * 60_000);
const greeting = 'fyicons-queue ';
const [command, ...args] = process.argv.slice(2);
if (!command)
  throw new Error('Usage: node scripts/run-queued.mjs <command> [arguments]');

/** Listen on the port. Resolve to undefined when another process has it. */
function takeTurn() {
  return new Promise((resolve, reject) => {
    const sockets = new Set();
    const server = createServer((socket) => {
      sockets.add(socket);
      socket.on('error', () => {});
      socket.on('close', () => sockets.delete(socket));
      socket.write(
        `${greeting}${process.cwd()}: ${[command, ...args].join(' ')}\n`,
      );
    });
    server.once('error', (error) =>
      error.code === 'EADDRINUSE' ? resolve(undefined) : reject(error),
    );
    server.listen(port, '127.0.0.1', () =>
      resolve(() => {
        server.close();
        for (const socket of sockets) socket.destroy();
      }),
    );
  });
}

/** Wait until the process with the turn ends. Resolve to false on a timeout. */
function waitForTurn(deadline, onHolder) {
  return new Promise((resolve, reject) => {
    const socket = connect(port, '127.0.0.1');
    let received = '';
    let known = false;
    const timers = [
      setTimeout(() => finish(false), Math.max(0, deadline - Date.now())),
      // A different program can own the port. Do not wait for it.
      setTimeout(() => {
        if (!known) finish(undefined, new Error('unknown program on the port'));
      }, 5_000),
    ];
    function finish(value, error) {
      timers.forEach(clearTimeout);
      socket.destroy();
      if (error) reject(error);
      else resolve(value);
    }
    socket.setEncoding('utf8');
    socket.on('data', (text) => {
      if (known) return;
      received += text;
      if (!received.includes('\n')) return;
      if (!received.startsWith(greeting))
        return finish(undefined, new Error('unknown program on the port'));
      known = true;
      onHolder(received.slice(greeting.length).trim());
    });
    // The other process can end between the two calls. Try to listen again.
    socket.on('error', () => {});
    socket.on('close', () => finish(true));
  });
}

let release = () => {};
// Commands that a queued command starts already have the turn. CI machines run
// one job each.
if (!process.env.CI && !process.env.FYICONS_QUEUE) {
  const deadline = Date.now() + maxWait;
  let announced = false;
  try {
    for (;;) {
      const turn = await takeTurn();
      if (turn) {
        release = turn;
        break;
      }
      const ended = await waitForTurn(deadline, (holder) => {
        if (!announced) console.error(`Waiting for another command: ${holder}`);
        announced = true;
      });
      if (!ended) {
        console.error('The other command is still running. Starting anyway.');
        break;
      }
    }
  } catch (error) {
    // The queue only saves resources. A sandbox without network access, for
    // example, must not stop the command.
    console.error(`Running without the queue: ${error.message}`);
  }
}

const child = spawn(command, args, {
  stdio: 'inherit',
  env: { ...process.env, FYICONS_QUEUE: 'held' },
});

// npm and shells can end before the processes that they started. After a
// signal, `tree` holds the processes that must end before the next turn.
const tree = new Set([child.pid]);
/** Remove ended processes from the tree and add new descendants. */
function updateTree() {
  let processes;
  try {
    processes = execFileSync('ps', ['-A', '-o', 'pid=,ppid=,stat='], {
      encoding: 'utf8',
    })
      .trim()
      .split('\n')
      .map((line) => line.trim().split(/\s+/))
      .filter(([, , state]) => !state.startsWith('Z'))
      .map(([pid, parent]) => [Number(pid), Number(parent)]);
  } catch {
    // Without a process list, only the command itself can be tracked.
    if (child.exitCode !== null || child.signalCode !== null) tree.clear();
    return;
  }
  let size;
  do {
    size = tree.size;
    for (const [pid, parent] of processes) if (tree.has(parent)) tree.add(pid);
  } while (tree.size > size);
  const running = new Set(processes.map(([pid]) => pid));
  for (const pid of tree) if (!running.has(pid)) tree.delete(pid);
}
function signalTree(signal, signaled = new Set()) {
  updateTree();
  for (const pid of tree) {
    if (signaled.has(pid)) continue;
    signaled.add(pid);
    try {
      process.kill(pid, signal);
    } catch {
      // The process ended after the list was made.
    }
  }
  return signaled;
}

let stopping;
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'])
  process.on(signal, () => {
    stopping = { signal, signaled: signalTree(signal) };
  });
child.on('error', (error) => {
  release();
  console.error(error.message);
  process.exitCode = 1;
});
child.on('exit', async (code, signal) => {
  process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 143);
  while (stopping) {
    // Also stop processes that started after the signal.
    signalTree(stopping.signal, stopping.signaled);
    if (tree.size === 0) break;
    await delay(100);
  }
  release();
});
