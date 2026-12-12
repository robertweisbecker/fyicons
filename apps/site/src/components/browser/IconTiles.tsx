import { memo, startTransition, useEffect, useState } from 'react';
import { IconTile } from '@/components/browser/IconTile';
import { TilePlaceholders } from '@/components/browser/TilePlaceholders';
import { GridFocusRoot } from '@/components/GridFocus';
import type { IconRecord } from '@/lib/catalog';

// The prerendered HTML holds about one large screen of tiles. The others mount
// in interruptible batches after hydration, so input stays responsive.
const initialTileCount = 96;
const batchSize = 160;

export const IconTiles = memo(function IconTiles({
  icons,
  inspectedId,
  selectedIds,
  inspect,
  toggleSelection,
  followFocus,
}: {
  icons: IconRecord[];
  inspectedId: string | null;
  selectedIds: ReadonlySet<string>;
  inspect: (icon: IconRecord) => void;
  toggleSelection?: (id: string) => void;
  followFocus: (id: string) => void;
}) {
  const [limit, setLimit] = useState(initialTileCount);
  // The select buttons are invisible until hover or focus, and they do nothing
  // before hydration. Leave them out of the HTML and the hydration.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    startTransition(() => setHydrated(true));
  }, []);
  useEffect(() => {
    if (hydrated && limit < icons.length)
      startTransition(() => setLimit(limit + batchSize));
  }, [hydrated, limit, icons.length]);

  return (
    <GridFocusRoot onFocusMove={followFocus}>
      {icons.slice(0, limit).map((icon) => (
        <IconTile
          key={icon.id}
          icon={icon}
          inspected={inspectedId === icon.id}
          selected={toggleSelection !== undefined && selectedIds.has(icon.id)}
          inspect={inspect}
          toggleSelection={hydrated ? toggleSelection : undefined}
        />
      ))}
      <TilePlaceholders start={limit} count={icons.length - limit} />
    </GridFocusRoot>
  );
});
