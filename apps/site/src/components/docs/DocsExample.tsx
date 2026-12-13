import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

type FrameProps = ComponentPropsWithoutRef<'div'> & { 'aria-label': string };

/** Bordered group that sits outside the docs typography. */
export function DocsFrame({ className, ...props }: FrameProps) {
  return (
    <div
      data-not-typeset=""
      role="group"
      {...props}
      className={cn(
        'my-6 rounded-xl border border-line bg-surface p-5 sm:p-8',
        className,
      )}
    />
  );
}

export function DocsExample({ className, ...props }: FrameProps) {
  return (
    <DocsFrame
      {...props}
      className={cn(
        'flex min-h-32 items-center justify-center overflow-hidden',
        className,
      )}
    />
  );
}
