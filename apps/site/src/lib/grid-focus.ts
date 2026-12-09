import {
  createRovingFocus,
  definePrimitive,
  selects,
  spatialMove,
  type RovingFocusMoveContext,
} from '@ui-sdk/core';
import { hasModifier } from '@/lib/keyboard';

type GridFocusOptions = {
  /** Runs when a key moves focus to another item. */
  onFocusMove?: (value: string) => void;
  /** Space calls it on the focused item. Without it, Space presses the item. */
  onToggle?: (value: string) => void;
};

type GridFocusState = { focused: string | null };

type Items = RovingFocusMoveContext['items'];

const nearest = spatialMove();

const steps: Partial<Record<string, 1 | -1>> = { ArrowLeft: -1, ArrowRight: 1 };

/** The items on the visual row of `el`, in document order. */
function rowOf(el: HTMLElement, items: Items) {
  const { top, bottom } = el.getBoundingClientRect();
  return items.filter((item) => {
    const box = item.el.getBoundingClientRect();
    const middle = (box.top + box.bottom) / 2;
    return middle > top && middle < bottom;
  });
}

/** The next or previous item in document order, which continues on the next row. */
function sideways(key: string, { from, items, rtl }: RovingFocusMoveContext) {
  const step = steps[key];
  if (!step) return undefined;
  const index =
    items.findIndex((item) => item.key === from.key) + (rtl ? -step : step);
  return index < 0 ? from.key : (items.at(index)?.key ?? from.key);
}

// Items flow into rows, and nothing here knows how many fit in one. Up and
// Down follow the layout. At an edge the item keeps focus, so the page stays.
function gridMove(event: KeyboardEvent, group: RovingFocusMoveContext) {
  const { from, items } = group;
  const whole = event.ctrlKey || event.metaKey;
  if (event.key === 'Home' || event.key === 'End') {
    const row = whole ? items : rowOf(from.el, items);
    return row.at(event.key === 'Home' ? 0 : -1)?.key;
  }
  if (whole) return undefined;
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown')
    return nearest(event, group) ?? from.key;
  return sideways(event.key, group);
}

const isToggleKey = (event: KeyboardEvent) =>
  event.key === ' ' && !event.shiftKey && !hasModifier(event);

/**
 * One tab stop for items that flow into rows, such as icon tiles or the keys
 * of an on-screen keyboard, with arrow keys between them.
 */
export const gridFocus = definePrimitive({
  name: 'grid-focus',
  options: { onFocusMove: 'callback', onToggle: 'callback' },
  state: (_options: GridFocusOptions): GridFocusState => ({ focused: null }),
  api: (context) => {
    const roving = createRovingFocus(context, {
      slot: 'item',
      key: 'focused',
      move: gridMove,
    });
    return {
      roving,
      keydown(event: KeyboardEvent, el: HTMLElement, key: string) {
        if (event.defaultPrevented) return;
        const { onFocusMove, onToggle } = context.options();
        if (onToggle && isToggleKey(event)) {
          event.preventDefault();
          if (!event.repeat) onToggle(key);
          return;
        }
        const moved = roving.keydown(event, el);
        if (moved && moved.key !== moved.from) onFocusMove?.(moved.key);
      },
      // Firefox presses a button when Space comes up, whatever keydown did.
      keyup(event: KeyboardEvent) {
        if (context.options().onToggle && isToggleKey(event))
          event.preventDefault();
      },
    };
  },
  slots: (slot) => ({
    root: slot({}),
    item: slot<{ value: string }>({
      props: { value: 'string' },
      selects: selects({ focused: ({ key }) => [key, null] }),
      attrs: (state, part) => ({
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        keydown: (event, { el, key, api }) => {
          if (el) api.keydown(event, el, key);
        },
        keyup: (event, { api }) => api.keyup(event),
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
});
