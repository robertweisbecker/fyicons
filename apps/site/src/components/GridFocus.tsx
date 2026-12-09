'use client';
import { createParts } from '@ui-sdk/react/primitive';
import { gridFocus } from '@/lib/grid-focus';

/** `GridFocusRoot` renders no element; each `GridFocusItem` is a button. */
export const { Root: GridFocusRoot, Item: GridFocusItem } = createParts(
  gridFocus,
  { item: 'button' },
);
