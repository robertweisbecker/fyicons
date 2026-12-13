import { useState, type ReactNode } from 'react';
import { CatalogIcon } from '@/components/CatalogIcon';
import { IconButton } from '@/components/IconButton';
import { Button, type ButtonProps } from '@/components/ui/button';
import {
  CopiedTitle,
  CopySwapIcon,
  copyWithToast,
  useCopied,
} from '@/components/copy-feedback';
import { getIconDisplayName, type IconRecord } from '@/lib/catalog';
import { useIconSource } from '@/lib/use-icon-source';
import { cn } from '@/lib/utils';

const actionLabels = {
  loading: 'Loading SVG…',
  ready: 'Copy SVG',
  error: 'Retry loading SVG',
};

export function IconCopyButton({
  item,
  size = 'icon-sm',
  showLabel = false,
  className,
  children,
}: {
  item: IconRecord;
  size?: ButtonProps['size'];
  showLabel?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const [copiedText, markCopied] = useCopied<string>();
  const [pending, setPending] = useState(false);
  const source = useIconSource(item);
  const actionLabel = actionLabels[source.status];
  const copied = source.status === 'ready' && copiedText === source.value;

  async function copySvg(svg: string) {
    setPending(true);
    const success = await copyWithToast(svg, {
      title: <CopiedTitle name={getIconDisplayName(item)} />,
      id: `copy:${item.id}`,
      icon: <CatalogIcon name={item.id} />,
    });
    setPending(false);
    markCopied(success ? svg : null);
  }
  const buttonProps = {
    size,
    disabled: pending || source.status === 'loading',
    onClick: () => {
      if (source.status === 'error') source.retry();
      else if (source.status === 'ready') void copySvg(source.value);
    },
    'data-copied': copied || undefined,
  };
  const icon = (
    <CopySwapIcon
      icon={CatalogIcon}
      from="copy"
      to="copied-fill"
      copied={copied}
      className="size-4 shrink-0"
    />
  );

  if (showLabel)
    return (
      <Button
        {...buttonProps}
        variant="neutral"
        className={cn('min-w-0 rounded-full', className)}
        aria-label={actionLabel}
      >
        {icon}
        {children ?? actionLabel}
      </Button>
    );

  return (
    <IconButton
      {...buttonProps}
      label={actionLabel}
      className={className}
      icon={icon}
    />
  );
}
