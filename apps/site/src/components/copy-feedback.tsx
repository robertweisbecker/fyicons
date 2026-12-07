import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react';
import { notify } from '@/components/ui/toast';
import { copy } from '@/lib/clipboard';
import { cn } from '@/lib/utils';

export const clipboardUnavailable = 'Clipboard unavailable. Please try again.';

/** Toast title for a copied icon: its name in quotes. */
export function CopiedTitle({ name }: { name: string }) {
  return (
    <>
      &quot;<span className="font-semibold">{name}</span>&quot; copied
    </>
  );
}

/**
 * Copy `text` and report the result in a toast. The success toast uses `id`;
 * the failure toast shows `failure`. Resolves to whether the copy succeeded.
 */
export async function copyWithToast(
  text: string | Promise<string>,
  {
    title,
    icon,
    id,
    failure = clipboardUnavailable,
  }: { title: ReactNode; icon?: ReactNode; id?: string; failure?: string },
) {
  const success = await copy(text);
  if (success) notify(title, { id, icon });
  else notify(failure);
  return success;
}

const swapIconClassName =
  'col-start-1 row-start-1 transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none';

/** Crossfades the `from` icon to the `to` icon while `copied` is true. */
export function CopySwapIcon<Name extends string>({
  icon: Icon,
  from,
  to,
  copied,
  className,
  hiddenClassName = 'scale-90 opacity-0',
}: {
  icon: ComponentType<{ name: Name; className?: string }>;
  from: Name;
  to: Name;
  copied: boolean;
  className?: string;
  hiddenClassName?: string;
}) {
  return (
    <span className={cn('grid', className)} aria-hidden="true">
      <Icon
        name={from}
        className={cn(swapIconClassName, copied && hiddenClassName)}
      />
      <Icon
        name={to}
        className={cn(swapIconClassName, !copied && hiddenClassName)}
      />
    </span>
  );
}

/**
 * What was copied last, cleared again after `duration` milliseconds. Call
 * `mark(null)` to clear it at once. It is safe to call `mark` after an
 * awaited clipboard write, also after unmount.
 */
export function useCopied<T = true>(duration = 2200) {
  const [copied, setCopied] = useState<T | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const mark = useCallback(
    (value: T | null) => {
      clearTimeout(timer.current);
      setCopied(value);
      if (value !== null)
        timer.current = setTimeout(() => setCopied(null), duration);
    },
    [duration],
  );
  return [copied, mark] as const;
}
