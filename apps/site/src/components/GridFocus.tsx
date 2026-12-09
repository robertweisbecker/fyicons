'use client';
import { createParts } from '@ui-sdk/react/primitive';
import { gridFocus } from '@/lib/grid-focus';

/** `GridFocusRoot` renders no element; the items and actions are buttons. */
export const {
  Root: GridFocusRoot,
  Item: GridFocusItem,
  Action: GridFocusAction,
} = createParts(gridFocus, { item: 'button', action: 'button' });
