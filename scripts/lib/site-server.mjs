import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { createInterface } from 'node:readline';

const site = new URL('../../apps/site/', import.meta.url);
const require = createRequire(new URL('package.json', site));

// Run the production CLI on an OS-assigned port so concurrent checks are isolated.
export async function withSiteServer(check) {
  const child = spawn(
    process.execPath,
    [
      require.resolve('next/dist/bin/next'),
      'start',
      '--hostname',
      '127.0.0.1',
      '--port',
      '0',
    ],
    { cwd: site, stdio: ['ignore', 'pipe', 'inherit'] },
  );
  const closed = once(child, 'close');
  const lines = createInterface({ input: child.stdout });
  const startupTimeout = setTimeout(() => child.kill('SIGKILL'), 60_000);
  try {
    for await (const line of lines) {
      const address = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (address) {
        clearTimeout(startupTimeout);
        const base = address + (process.env.NEXT_PUBLIC_BASE_PATH || '');
        return await check(base);
      }
    }
    throw new Error('Next.js exited before publishing the preview address.');
  } finally {
    clearTimeout(startupTimeout);
    lines.close();
    child.kill('SIGTERM');
    const shutdownTimeout = setTimeout(() => child.kill('SIGKILL'), 5_000);
    try {
      await closed;
    } finally {
      clearTimeout(shutdownTimeout);
    }
  }
}
