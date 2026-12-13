import { useEffect, useState } from 'react';
import { CodeBlock } from '@/components/CodeBlock';
import { Button } from '@/components/ui/button';
import type { IconRecord } from '@/lib/catalog';

type Script =
  | { status: 'loading' }
  | { status: 'failed' }
  | { status: 'ready'; code: string };

// The tab mounts this component for one selection. A new key discards the old
// script and copy feedback before the next selection can be copied.
export function SavedIconsHtml({ icons }: { icons: readonly IconRecord[] }) {
  const [script, setScript] = useState<Script>({ status: 'loading' });
  const html = [
    '<script defer src="./fyicons.js"></script>',
    '',
    ...icons.map(({ name }) => `<fy-icon name="${name}"></fy-icon>`),
  ].join('\n');

  useEffect(() => {
    if (script.status !== 'loading') return undefined;
    let active = true;
    function update(next: Script) {
      if (active) setScript(next);
    }
    async function prepare() {
      try {
        const { createSelectedScript } = await import('@/lib/selected-script');
        if (!active) return;
        const code = await createSelectedScript(icons);
        update({ status: 'ready', code });
      } catch {
        update({ status: 'failed' });
      }
    }
    void prepare();
    return () => {
      active = false;
    };
  }, [icons, script.status]);

  return (
    <div className="flex flex-col gap-3">
      <CodeBlock
        aria-label="HTML for selected icons"
        copyLabel="Copy HTML"
        copyToast={{ title: 'Copied HTML' }}
        className="text-xs leading-5"
        maxHeight="9rem"
      >
        <code>{html}</code>
      </CodeBlock>
      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted">
          Save this script as <code className="text-ink">fyicons.js</code> next
          to your HTML file.
        </p>
        {script.status === 'ready' ? (
          <CodeBlock
            aria-label="JavaScript for selected icons"
            copyLabel="Copy JavaScript"
            copyToast={{ title: 'Copied JavaScript' }}
            className="text-xs leading-5"
            maxHeight="6.5rem"
          >
            <code>{script.code}</code>
          </CodeBlock>
        ) : (
          <div className="flex h-26 items-center justify-center gap-2 rounded-xl bg-inset text-xs text-muted">
            <span role="status">
              {script.status === 'failed'
                ? 'Could not load the script.'
                : 'Preparing JavaScript…'}
            </span>
            {script.status === 'failed' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setScript({ status: 'loading' })}
              >
                Try again
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
