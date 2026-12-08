import { useState } from 'react';
import { Tooltip as DemoHint } from '@/components/ui/tooltip';
import type { ComponentType } from 'react';
import type { IconProps } from '@/components/icon-lookup';
import {
  IconCopy as CopyGlyph,
  IconCopied as CopiedGlyph,
  IconAlert as AlertGlyph,
} from 'fyicons';

import { useCopied } from '@/components/copy-feedback';
import { createToggleIcon } from '@/components/ToggleIcon';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Toggle, type ToggleProps } from '@/components/ui/toggle';
import { copy } from '@/lib/clipboard';
import { cn } from '@/lib/utils';

export { DemoHint };

const copyFeedback = {
  idle: { StatusIcon: CopyGlyph, status: null, announcement: '' },
  pending: { StatusIcon: CopyGlyph, status: null, announcement: '' },
  copied: {
    StatusIcon: CopiedGlyph,
    status: 'Copied',
    announcement: 'Copied to clipboard',
  },
  error: {
    StatusIcon: AlertGlyph,
    status: 'Clipboard unavailable',
    announcement: 'Clipboard unavailable',
  },
} as const;

export function CopyButton({
  getText,
  label = 'Copy',
  showLabel = false,
  className,
}: {
  getText: () => string;
  label?: string;
  showLabel?: boolean;
  className?: string;
}) {
  const [pending, setPending] = useState(false);
  const [result, markResult] = useCopied<'copied' | 'error'>();
  const state = pending ? 'pending' : (result ?? 'idle');
  async function handleCopy() {
    markResult(null);
    setPending(true);
    const success = await copy(getText());
    setPending(false);
    markResult(success ? 'copied' : 'error');
  }
  const { StatusIcon, announcement, ...feedback } = copyFeedback[state];
  const status = feedback.status ?? label;
  return (
    <DemoHint label={status}>
      <Button
        variant="ghost"
        size={showLabel ? 'sm' : 'icon'}
        className={cn('touch-manipulation', showLabel && 'min-w-24', className)}
        disabled={state === 'pending'}
        aria-label={status}
        onClick={() => void handleCopy()}
      >
        <StatusIcon />
        {showLabel && (state === 'error' ? 'Try again' : status)}
        <span className="sr-only" role="status">
          {announcement}
        </span>
      </Button>
    </DemoHint>
  );
}
/**
 * Bind demo controls to the feature's explicit set of icon imports. The
 * returned controls accept only the icon names of that set.
 */
export function createDemoControls<Name extends string>(
  Icon: ComponentType<IconProps<Name>>,
) {
  const ToggleIcon = createToggleIcon(Icon);

  function DemoIconButton({
    label,
    icon,
    className,
    ...props
  }: { label: string; icon: Name } & ButtonProps) {
    return (
      <DemoHint label={label}>
        <Button
          variant="ghost"
          size="icon"
          aria-label={label}
          {...props}
          className={className}
        >
          <Icon name={icon} />
        </Button>
      </DemoHint>
    );
  }

  function DemoToggle({
    label,
    icon,
    activeIcon,
    className,
    variant = 'default',
    ...props
  }: {
    label: string;
    icon: Name;
    activeIcon?: Name;
  } & ToggleProps) {
    return (
      <DemoHint label={label}>
        <Toggle
          size="icon"
          aria-label={label}
          {...props}
          className={className}
          variant={variant}
        >
          {activeIcon ? (
            <ToggleIcon icon={icon} activeIcon={activeIcon} />
          ) : (
            <Icon name={icon} />
          )}
        </Toggle>
      </DemoHint>
    );
  }

  return { DemoIconButton, DemoToggle };
}

/** Decorative controls in the static Figma specimens stay out of the tab order. */
export function createGlyph<Name extends string>(
  Icon: ComponentType<IconProps<Name>>,
) {
  return function Glyph({
    name,
    className,
    size = 16,
  }: {
    name: Name;
    className?: string;
    size?: number;
  }) {
    return (
      <span
        className={cn(
          'inline-flex size-6 shrink-0 items-center justify-center',
          className,
        )}
      >
        <Icon name={name} size={size} />
      </span>
    );
  };
}
