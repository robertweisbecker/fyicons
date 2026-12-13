'use client';
import * as fy from 'fyicons';

import type { ComponentProps, ReactElement } from 'react';
import { createIconLookup } from '@/components/icon-lookup';

/** Interface icon for the site chrome and the shared controls. */
export const UIIcon = createIconLookup({
  'file-text': fy.IconFileText,
  'arrow-down': fy.IconArrowDown,
  'arrow-left': fy.IconArrowLeft,
  'arrow-right': fy.IconArrowRight,
  atom: fy.IconAtom,
  'atom-react': fy.IconAtomReact,
  'book-open': fy.IconBookOpen,
  bookmark: fy.IconBookmark,
  'bookmark-fill': fy.IconBookmarkFill,
  'chevron-left': fy.IconChevronLeft,
  'chevron-right': fy.IconChevronRight,
  'circle-x-fill': fy.IconCircleXFill,
  'download-square': fy.IconDownloadSquare,
  eye: fy.IconEye,
  'eye-closed': fy.IconEyeClosed,
  ghost: fy.IconGhost,
  info: fy.IconInfo,
  'kbd-return': fy.IconKbdReturn,
  'layout-pin': fy.IconLayoutPin,
  'layout-pinned': fy.IconLayoutPinned,
  note: fy.IconNote,
  palette: fy.IconPalette,
  search: fy.IconSearch,
  terminal: fy.IconTerminal,
  x: fy.IconX,
});

export type UIIconName = ComponentProps<typeof UIIcon>['name'];

/** A `UIIcon` name, or an element for an icon outside that set. */
export type IconSlot = UIIconName | ReactElement;
