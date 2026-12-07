import { bindDrag, dragThreshold } from '@ui-sdk/core';
import { useEffect, useRef } from 'react';
import { hasModifier } from '@/lib/keyboard';
import { cn } from '@/lib/utils';
import { IconGripV } from 'fyicons';

type Props = {
  value: number;
  min: number;
  max: number;
  defaultValue: number;
  controls: string;
  label: string;
  /** A finished change: a key, a double-click, or the end of a drag. */
  onValueChange: (value: number) => void;
  /** The width while the handle is held, and null when it is let go. */
  onDraftChange: (value: number | null) => void;
  resizing: boolean;
  className?: string;
};

/** A vertical separator that resizes the pane on its right. */
export function InspectorResizeHandle({
  value,
  min,
  max,
  defaultValue,
  controls,
  label,
  onValueChange,
  onDraftChange,
  resizing,
  className,
}: Props) {
  const stopDrag = useRef<(() => void) | null>(null);
  useEffect(() => () => stopDrag.current?.(), []);
  const clamp = (next: number) => Math.min(max, Math.max(min, next));
  const change = (next: number) => onValueChange(clamp(next));
  return (
    <div
      data-slot="inspector-resize-handle"
      data-resizing={resizing || undefined}
      data-base-ui-swipe-ignore
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-orientation="vertical"
      aria-controls={controls}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(value)}
      aria-valuetext={`${Math.round(value)} pixels`}
      title={`${label}. Drag or use arrow keys. Double-click to reset.`}
      className={cn(
        'absolute inset-y-0 left-0 z-10 flex w-3 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center before:absolute before:inset-y-4 before:w-px before:bg-control-accent before:opacity-0 before:transition-opacity before:duration-150 before:ease-out hover:before:opacity-100 focus-visible:outline-focus focus-visible:before:opacity-100 data-resizing:before:opacity-100 motion-reduce:before:transition-none pointer-coarse:w-11',
        className,
      )}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        stopDrag.current?.();
        const start = { x: event.clientX, width: value };
        let draft: number | null = null;
        const release = () => {
          stopDrag.current = null;
          onDraftChange(null);
        };
        const stop = bindDrag(event.currentTarget, event.nativeEvent, {
          threshold: dragThreshold,
          cancelOnEscape: true,
          onMove: ({ x }) => {
            draft = clamp(start.width + start.x - x);
            onDraftChange(draft);
          },
          onEnd: (_event, canceled) => {
            release();
            if (!canceled && draft !== null) onValueChange(draft);
          },
        });
        stopDrag.current = () => {
          stop();
          release();
        };
        onDraftChange(value);
      }}
      onDoubleClick={() => change(defaultValue)}
      onKeyDown={(event) => {
        if (hasModifier(event)) return;
        const step = event.shiftKey ? 40 : 10;
        if (event.key === 'ArrowLeft') change(value + step);
        else if (event.key === 'ArrowRight') change(value - step);
        else if (event.key === 'Home') change(min);
        else if (event.key === 'End') change(max);
        else return;
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <span
        aria-hidden
        className="relative flex h-6 w-4 items-center justify-center rounded-sm bg-surface text-muted outline outline-offset-(--surface-outline-offset) outline-ink/20"
      >
        <IconGripV />
      </span>
    </div>
  );
}
