import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { TooltipGroup } from '@/components/ui/tooltip';

export function Window({
  title,
  header,
  children,
  className,
}: {
  title?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        '@container/window flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl bg-surface text-sm text-ink shadow-xl outline outline-offset-(--surface-outline-offset) outline-border',
        className,
      )}
    >
      <TooltipGroup>
        {header ?? (
          <div className="flex h-9 shrink-0 items-center justify-center border-b border-line bg-bg px-20 text-xs text-muted">
            <span className="flex items-center gap-1">{title}</span>
          </div>
        )}
        {children}
      </TooltipGroup>
    </div>
  );
}
