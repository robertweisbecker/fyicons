const arrowSteps: Record<string, 1 | -1> = {
  ArrowLeft: -1,
  ArrowUp: -1,
  ArrowRight: 1,
  ArrowDown: 1,
};

/** -1 for Left and Up, 1 for Right and Down, and undefined for other keys. */
export const arrowKeyStep = (key: string): 1 | -1 | undefined =>
  Object.hasOwn(arrowSteps, key) ? arrowSteps[key] : undefined;

export const isEditableTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.matches('input, textarea, select, [contenteditable=true]') ||
    !!target.closest(
      '[role=combobox], [role=listbox], [role=menu], [role=tree], [data-slot=toggle-group], [role=slider], [role=separator], [data-selection-dialog], [data-display-popover]',
    ));

/** Command, Control, or Alt (Option) is down. Shift does not count. */
export const hasModifier = (
  event: Pick<KeyboardEvent, 'metaKey' | 'ctrlKey' | 'altKey'>,
) => event.metaKey || event.ctrlKey || event.altKey;

/**
 * The arrow step of a key press that is free to move between icons: no handler
 * took it, no modifier is down, and its target does not use arrow keys.
 */
export const navigationArrowStep = (
  event: Pick<
    KeyboardEvent,
    'defaultPrevented' | 'metaKey' | 'ctrlKey' | 'altKey' | 'target' | 'key'
  >,
) =>
  event.defaultPrevented || hasModifier(event) || isEditableTarget(event.target)
    ? undefined
    : arrowKeyStep(event.key);

/** A main-button click without modifier keys, which the page can handle. */
export const isPlainClick = (
  event: Pick<
    MouseEvent,
    'button' | 'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey'
  >,
) => event.button === 0 && !event.shiftKey && !hasModifier(event);
