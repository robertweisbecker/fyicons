import type { CSSProperties } from 'react';
import { inspectorGapClassName } from '@/components/browser/browser-layout';

/** The inspector's closed layout, shown until its code loads. */
export function InspectorGap({
  style = { width: 'var(--inspector-resting-gap)' },
}: {
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      data-slot="inspector-gap"
      className={inspectorGapClassName}
      style={style}
    />
  );
}
