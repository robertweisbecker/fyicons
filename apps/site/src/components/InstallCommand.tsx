import {
  CopySwapIcon,
  copyWithToast,
  useCopied,
} from '@/components/copy-feedback';
import { createIconLookup } from '@/components/icon-lookup';
import { IconButton } from '@/components/IconButton';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  'copied-fill': fy.IconCopiedFill,
  copy: fy.IconCopy,
  'terminal-bash': fy.IconTerminalBash,
  'terminal-square': fy.IconTerminalSquare,
});

export function InstallCommand({
  command,
  label,
  className,
  appearance = 'code',
  variant = 'outline',
}: {
  command: string;
  label: string;
  className?: string;
  appearance?: 'code' | 'button';
  variant?: ButtonProps['variant'];
}) {
  const [copiedCommand, markCopied] = useCopied<string>();
  const copied = copiedCommand === command;

  async function copyCommand() {
    const success = await copyWithToast(command, {
      title: 'Copied command',
      id: `install:${command}`,
      icon: <Icon name="terminal-square" />,
    });
    markCopied(success ? command : null);
  }
  const onClick = () => void copyCommand();

  const copyIcon = (
    <CopySwapIcon
      icon={Icon}
      from="copy"
      to="copied-fill"
      copied={copied}
      hiddenClassName="scale-75 opacity-0 blur-[2px]"
    />
  );

  if (appearance === 'button') {
    return (
      <Button
        onClick={onClick}
        aria-label={`Copy ${label} install command`}
        data-copied={copied || undefined}
        className={className}
        variant={variant}
        size="lg"
      >
        <Icon name="terminal-bash" opacity={0.5} />
        <code className="text-sm font-light">{command}</code>
        {copyIcon}
      </Button>
    );
  }

  return (
    <div
      className={cn(
        'flex min-w-0 items-start gap-2 rounded-md bg-current/5 p-1 text-xs',
        className,
      )}
    >
      <code className="min-w-0 flex-1 self-center px-1 leading-5 wrap-anywhere">
        {command}
      </code>
      <IconButton
        label={`Copy ${label} install command`}
        size="icon-xs"
        onClick={onClick}
        data-copied={copied || undefined}
        icon={copyIcon}
      />
    </div>
  );
}
