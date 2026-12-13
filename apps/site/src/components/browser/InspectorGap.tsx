/**
 * Balances the category rail. The inspector renders it, and so does the
 * placeholder that shows while the inspector loads. Only a docked panel wider
 * than the page margin needs more space; pass its width in pixels.
 */
export function InspectorGap({ dockedWidth }: { dockedWidth?: number }) {
  return (
    <div
      aria-hidden
      data-slot="inspector-gap"
      className="hidden [--inspector-resting-gap:0px] md:block lg:[--inspector-resting-gap:calc(var(--sidebar-width)+1.5rem)]"
      style={{
        width:
          dockedWidth === undefined
            ? 'var(--inspector-resting-gap)'
            : `max(var(--inspector-resting-gap), calc(${dockedWidth}px - max(0px, (100vw - var(--icon-browser-max-width)) / 2)))`,
      }}
    />
  );
}
