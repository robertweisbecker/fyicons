import { memo } from 'react';
import { IconRaysCorner } from 'fyicons';

import { CatalogIcon } from '@/components/CatalogIcon';
import { GridFocusItem } from '@/components/GridFocus';
import { buttonVariants } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { getIconDisplayName, type IconRecord } from '@/lib/catalog';
import { getRecentIconAddition } from '@/lib/icon-releases';

const tileButtonClassName = buttonVariants({
  variant: 'unstyled',
  size: 'unstyled',
});

export const IconTile = memo(function IconTile({
  icon,
  inspected,
  selected,
  inspect,
  toggleSelection,
}: {
  icon: IconRecord;
  inspected: boolean;
  selected: boolean;
  inspect: (icon: IconRecord) => void;
  toggleSelection?: (id: string) => void;
}) {
  const name = getIconDisplayName(icon);
  const addedVersion = getRecentIconAddition(icon.id);
  const addedLabel = addedVersion ? `Added in v${addedVersion}` : undefined;

  return (
    <div
      data-icon-tile={icon.id}
      className={cn(
        'group/tile relative min-w-0 rounded-lg outline outline-transparent hover:outline-line',
        inspected &&
          'bg-selection outline-2 outline-focus hover:bg-selection hover:outline-focus',
        selected && 'bg-surface outline-line',
      )}
    >
      <GridFocusItem
        value={icon.id}
        type="button"
        className={cn(
          tileButtonClassName,
          // --tile-height comes from the grid, which sizes the placeholders with it.
          'icon-tile flex h-(--tile-height) min-h-16 w-full min-w-0 flex-col items-center justify-center gap-2 rounded-lg p-2',
        )}
        data-id={icon.id}
        aria-label={'Inspect ' + name}
        aria-description={addedLabel}
        aria-pressed={inspected}
        title={addedLabel}
        onClick={() => inspect(icon)}
      >
        {addedVersion && (
          <IconRaysCorner
            aria-hidden="true"
            className="absolute top-1 right-[75%] size-4 text-control-accent"
          />
        )}
        <CatalogIcon name={icon.id} className="bg-grid size-(--preview-size)" />
        <span
          className={cn(
            'tile-name hidden max-w-full truncate text-[11px] leading-none font-normal wrap-anywhere text-muted opacity-0 group-focus-within/tile:opacity-100 group-hover/tile:opacity-100 md:block',
            (inspected || selected) && 'opacity-100',
          )}
          title={name}
        >
          {name}
        </span>
      </GridFocusItem>
      {toggleSelection && (
        <Checkbox
          checked={selected}
          // The grid is one tab stop. Space on a tile selects it.
          tabIndex={-1}
          aria-label={'Select ' + name}
          onCheckedChange={() => toggleSelection(icon.id)}
          className="absolute top-0 right-0 opacity-0 group-focus-within/tile:opacity-100 group-hover/tile:opacity-100 data-checked:opacity-100 [@media(hover:none)]:opacity-100"
        />
      )}
    </div>
  );
});
