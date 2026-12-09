import {
  createRovingFocus,
  definePrimitive,
  selects,
  spatialMove,
  type RovingFocusMoveContext,
} from '@ui-sdk/core';

type GridFocusOptions = {
  /** Runs when a key moves focus to another item. */
  onFocusMove?: (value: string) => void;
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

/**
 * One tab stop for items that flow into rows, such as icon tiles or the keys
 * of an on-screen keyboard, with arrow keys between them. An item can have an
 * action, such as a tile's save button, which is the next tab stop after it.
 */
export const gridFocus = definePrimitive({
  name: 'grid-focus',
  options: { onFocusMove: 'callback' },
  state: (_options: GridFocusOptions): GridFocusState => ({ focused: null }),
  api: (context) => {
    const roving = createRovingFocus(context, {
      slot: 'item',
      key: 'focused',
      move: gridMove,
    });
    function keydown(event: KeyboardEvent, el: HTMLElement) {
      if (event.defaultPrevented) return;
      const moved = roving.keydown(event, el);
      if (moved && moved.key !== moved.from)
        context.options().onFocusMove?.(moved.key);
    }
    return {
      roving,
      keydown,
      /** A key on an action moves focus as it does from the action's item. */
      actionKeydown(event: KeyboardEvent, key: string) {
        const item = roving.items().find((entry) => entry.key === key);
        if (item) keydown(event, item.el);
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
        keydown: (event, { el, api }) => {
          if (el) api.keydown(event, el);
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    // Its `value` is the value of its item, and it has the tab stop with it.
    action: slot<{ value: string }>({
      props: { value: 'string' },
      selects: selects({ focused: ({ key }) => [key, null] }),
      attrs: (state, part) => ({
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        // A press can focus an action whose item does not have the tab stop.
        focus: (_event, { key, api }) => api.roving.remember(key),
        keydown: (event, { key, api }) => api.actionKeydown(event, key),
      },
    }),
  }),
});
