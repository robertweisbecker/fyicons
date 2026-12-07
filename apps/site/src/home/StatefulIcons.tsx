import { createIconLookup } from '@/components/icon-lookup';
import { useRef, useState } from 'react';
import { Field } from '@base-ui/react/field';
import { Switch } from '@/components/ui/switch';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { createDemoControls } from '@/home/DemoControls';
import { cn } from '@/lib/utils';
import { play } from '@/lib/sounds';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  'arrow-counter-clockwise': fy.IconArrowCounterClockwise,
  'chevrons-expand': fy.IconChevronsExpand,
  'chevrons-collapse': fy.IconChevronsCollapse,
  'arrows-expand': fy.IconArrowsExpand,
  'arrows-collapse': fy.IconArrowsCollapse,
  'arrows-maximize': fy.IconArrowsMaximize,
  'arrows-minimize': fy.IconArrowsMinimize,
  'list-expand': fy.IconListExpand,
  'list-collapse': fy.IconListCollapse,
  'row-expand': fy.IconRowExpand,
  'row-collapse': fy.IconRowCollapse,
  'book-open': fy.IconBookOpen,
  'book-reading': fy.IconBookReading,
  door: fy.IconDoor,
  'door-open': fy.IconDoorOpen,
  notebook: fy.IconNotebook,
  'notebook-open': fy.IconNotebookOpen,
  'envelope-simple': fy.IconEnvelopeSimple,
  'envelope-simple-open': fy.IconEnvelopeSimpleOpen,
  'eye-closed': fy.IconEyeClosed,
  eye: fy.IconEye,
  folder: fy.IconFolder,
  'folder-open': fy.IconFolderOpen,
  archive: fy.IconArchive,
  'archive-open': fy.IconArchiveOpen,
  'panel-left-closed': fy.IconPanelLeftClosed,
  'panel-left': fy.IconPanelLeft,
  'panel-right-closed': fy.IconPanelRightClosed,
  'panel-right': fy.IconPanelRight,
  'header-collapsed': fy.IconHeaderCollapsed,
  'header-expanded': fy.IconHeaderExpanded,
  'footer-collapsed': fy.IconFooterCollapsed,
  'footer-expanded': fy.IconFooterExpanded,
  'lightbulb-simple': fy.IconLightbulbSimple,
  'lightbulb-simple-on': fy.IconLightbulbSimpleOn,
  'brightness-low': fy.IconBrightnessLow,
  'brightness-high': fy.IconBrightnessHigh,
  'flashlight-sm': fy.IconFlashlightSm,
  'flashlight-on-sm': fy.IconFlashlightOnSm,
  'lock-open': fy.IconLockOpen,
  'lock-fill': fy.IconLockFill,
  'switch-off': fy.IconSwitchOff,
  'switch-on': fy.IconSwitchOn,
});

const statefulIconPairs = [
  ['chevrons-expand', 'chevrons-collapse'],
  ['arrows-expand', 'arrows-collapse'],
  ['arrows-maximize', 'arrows-minimize'],
  ['list-expand', 'list-collapse'],
  ['row-expand', 'row-collapse'],
  ['book-open', 'book-reading'],
  ['door', 'door-open'],
  ['notebook', 'notebook-open'],
  ['envelope-simple', 'envelope-simple-open'],
  ['eye-closed', 'eye'],
  ['folder', 'folder-open'],
  ['archive', 'archive-open'],
  ['panel-left-closed', 'panel-left'],
  ['panel-right-closed', 'panel-right'],
  ['header-collapsed', 'header-expanded'],
  ['footer-collapsed', 'footer-expanded'],
  ['lightbulb-simple', 'lightbulb-simple-on'],
  ['brightness-low', 'brightness-high'],
  ['flashlight-sm', 'flashlight-on-sm'],
  ['lock-open', 'lock-fill'],
  ['switch-off', 'switch-on'],
] as const;

const pairs = statefulIconPairs.map(([icon, activeIcon]) => ({
  id: `${icon}/${activeIcon}`,
  icon,
  activeIcon,
}));
const pairIds = pairs.map(({ id }) => id);

export function StatefulIcons() {
  const toggleAllRef = useRef<HTMLSpanElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [activePairs, setActivePairs] = useState<string[]>([]);
  const canReset = flipped
    ? activePairs.length !== pairIds.length
    : activePairs.length > 0;

  function flipAll(checked: boolean) {
    play('toggle', {
      emphasis: 'subtle',
      direction: checked ? 'forward' : 'back',
    });
    setFlipped(checked);
    // Invert every pair, including any that were toggled individually.
    setActivePairs((current) => {
      const active = new Set(current);
      return pairIds.filter((id) => !active.has(id));
    });
  }

  return (
    <div
      role="group"
      aria-label="Toggles"
      className="flex min-w-0 flex-1 flex-col justify-center gap-4 rounded-xl bg-surface p-4 sm:rounded-2xl sm:p-5 lg:p-8"
    >
      <ToggleGroup
        multiple
        value={activePairs}
        onValueChange={setActivePairs}
        aria-label="Icon states"
        className="flex-wrap justify-center gap-1"
      >
        {pairs.map(({ id, icon, activeIcon }) => (
          <DemoToggle
            key={id}
            value={id}
            label={`${icon} / ${activeIcon}`}
            icon={icon}
            activeIcon={activeIcon}
            variant="text"
            className="size-9 touch-manipulation text-ink [&>svg]:size-5 sm:[&>svg]:size-6"
          />
        ))}
      </ToggleGroup>
      <div className="relative mx-auto flex min-h-11 items-center justify-center">
        <Field.Root>
          <Field.Label className="flex min-h-11 min-w-11 items-center justify-center gap-2.5 text-sm text-muted">
            {flipped ? 'Close sesame?' : 'Open sesame'}
            <Switch
              ref={toggleAllRef}
              checked={flipped}
              onCheckedChange={flipAll}
            />
          </Field.Label>
        </Field.Root>
        <DemoIconButton
          label="Reset states"
          icon="arrow-counter-clockwise"
          className={cn(
            'absolute left-full ml-2 size-9 text-muted',
            !canReset && 'invisible',
          )}
          disabled={!canReset}
          onClick={() => {
            setActivePairs(flipped ? pairIds : []);
            toggleAllRef.current?.focus();
          }}
        />
      </div>
    </div>
  );
}

const { DemoIconButton, DemoToggle } = createDemoControls(Icon);
