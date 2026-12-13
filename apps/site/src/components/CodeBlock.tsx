'use client';

import {
  useId,
  useRef,
  type CSSProperties,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { IconCopySm, IconCheck } from 'fyicons';

import { IconButton } from '@/components/IconButton';
import { copyWithToast, useCopied } from '@/components/copy-feedback';
import { cn } from '@/lib/utils';

export function CodeBlock({
  children,
  className,
  copyLabel = 'Copy code',
  copyToast,
  maxHeight,
  ...props
}: ComponentPropsWithoutRef<'pre'> & {
  copyLabel?: string;
  copyToast?: { title: ReactNode; icon?: ReactNode };
  maxHeight?: CSSProperties['maxHeight'];
}) {
  const toastId = useId();
  const pre = useRef<HTMLPreElement>(null);
  const [copied, markCopied] = useCopied();

  async function copyCode() {
    if (!pre.current) return;
    const success = await copyWithToast(pre.current.textContent, {
      title: copyToast?.title ?? 'Copied code',
      id: `code-copy:${toastId}`,
      icon: copyToast?.icon,
      failure: 'Clipboard unavailable. Select the code to copy it.',
    });
    markCopied(success ? true : null);
  }

  return (
    <ScrollArea.Root
      data-slot="code-block"
      className="relative flex max-w-full items-start rounded-xl bg-current/10 text-ink dark:outline dark:outline-line"
    >
      <ScrollArea.Viewport
        aria-label={props['aria-label'] ?? 'Code example'}
        role="region"
        className="mr-10 flex-1"
        style={{ maxHeight }}
      >
        <ScrollArea.Content
          render={<pre {...props} ref={pre} />}
          className={cn('m-0 p-3 text-[.875em]/[2] tab-2', className)}
        >
          {children}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal" className="ms-3 me-12" />
      {maxHeight !== undefined && <ScrollArea.Scrollbar className="me-10" />}
      <IconButton
        label={copied ? 'Copied' : copyLabel}
        icon={copied ? <IconCheck /> : <IconCopySm />}
        onClick={() => void copyCode()}
        size="icon-sm"
        data-copied={copied ?? undefined}
        className="absolute top-1 right-1"
      />
    </ScrollArea.Root>
  );
}
