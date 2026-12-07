const arrowSteps: Record<string, 1 | -1> = {
  ArrowLeft: -1,
  ArrowUp: -1,
  ArrowRight: 1,
  ArrowDown: 1,
};

/** -1 for Left and Up, 1 for Right and Down, and undefined for other keys. */
export const arrowKeyStep = (key: string): 1 | -1 | undefined =>
  Object.hasOwn(arrowSteps, key) ? arrowSteps[key] : undefined;

/**
 * The arrow step of a key press that is free to move between icons: no handler
 * took it, no shortcut modifier is down, and its target does not use arrow keys.
 */
export const navigationArrowStep = (
  event: Pick<
    KeyboardEvent,
    'defaultPrevented' | 'metaKey' | 'ctrlKey' | 'altKey' | 'target' | 'key'
  >,
) =>
  event.defaultPrevented ||
  event.metaKey ||
  event.ctrlKey ||
  event.altKey ||
  isEditableTarget(event.target)
    ? undefined
    : arrowKeyStep(event.key);

export const isEditableTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.matches('input, textarea, select, [contenteditable=true]') ||
    !!target.closest(
      '[role=combobox], [role=listbox], [role=menu], [data-slot=toggle-group], [role=slider], [role=separator], [data-selection-dialog], [data-display-popover]',
    ));
