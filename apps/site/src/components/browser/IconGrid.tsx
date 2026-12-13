import { useState, type ReactNode } from 'react';
import { ContextMenu } from '@base-ui/react/context-menu';
import { byId, getIconDisplayName, type IconRecord } from '@/lib/catalog';
import { useIconSource } from '@/lib/use-icon-source';
import { CatalogIcon } from '@/components/CatalogIcon';
import {
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
} from '@/components/ui/menu';
import { downloadIcon } from '@/lib/downloads';
import { CopiedTitle, copyWithToast } from '@/components/copy-feedback';
import {
  iconGridClassName,
  previewSizeStyle,
} from '@/components/browser/browser-layout';
import { copyMenuSvg } from '@/components/browser/copy-menu-svg';

function tileFor(target: EventTarget | null) {
  return target instanceof Element
    ? target.closest<HTMLElement>('[data-icon-tile]')
    : null;
}

export function IconGrid({
  previewSize,
  children,
}: {
  previewSize: number;
  children: ReactNode;
}) {
  const [icon, setIcon] = useState<IconRecord | null>(null);
  return (
    <ContextMenu.Root
      onOpenChange={(open, details) => {
        if (!open) return;
        const tile = tileFor(details.event.target);
        const item = byId.get(tile?.dataset.iconTile ?? '');
        if (item) setIcon(item);
        else details.cancel();
      }}
      onOpenChangeComplete={(open) => {
        if (!open) setIcon(null);
      }}
    >
      <ContextMenu.Trigger
        onContextMenuCapture={(event) => {
          if (!tileFor(event.target)) {
            // Keep the native menu in the space between tiles.
            event.stopPropagation();
          }
        }}
        onTouchStart={(event) => {
          if (!tileFor(event.target)) event.preventBaseUIHandler();
        }}
        className={iconGridClassName}
        style={previewSizeStyle(previewSize)}
      >
        {children}
      </ContextMenu.Trigger>
      {icon && <TileMenu key={icon.id} icon={icon} />}
    </ContextMenu.Root>
  );
}

function TileMenu({ icon }: { icon: IconRecord }) {
  const source = useIconSource(icon);
  const name = getIconDisplayName(icon);

  return (
    <MenuContent aria-label={`${name} actions`} sideOffset={0}>
      <MenuGroup>
        <MenuGroupLabel>{name}</MenuGroupLabel>
        <MenuItem
          onClick={() =>
            void copyWithToast(name, {
              title: <CopiedTitle name={name} />,
              id: `copy:${icon.id}:Name`,
              icon: <CatalogIcon name={icon.id} />,
            })
          }
        >
          <CatalogIcon name="text-title" />
          Copy name
        </MenuItem>
        <MenuItem
          onClick={() =>
            copyMenuSvg(
              icon,
              source.status === 'ready' ? source.value : undefined,
            )
          }
        >
          <CatalogIcon name="copy" />
          Copy SVG
        </MenuItem>
        <MenuItem onClick={() => downloadIcon(icon)}>
          <CatalogIcon name="download-square" />
          Download
        </MenuItem>
      </MenuGroup>
    </MenuContent>
  );
}
