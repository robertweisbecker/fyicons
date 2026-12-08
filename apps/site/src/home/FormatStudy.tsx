import { useState } from 'react';
import * as fy from 'fyicons';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { createDemoControls } from '@/home/DemoControls';
import { createIconLookup } from '@/components/icon-lookup';
import { cn } from '@/lib/utils';

const Icon = createIconLookup({
  bold: fy.IconBold,
  italic: fy.IconItalic,
  'text-underline': fy.IconTextUnderline,
  'text-strikethrough': fy.IconTextStrikethrough,
  minus: fy.IconMinus,
  'list-ordered': fy.IconListOrdered,
  'list-bullet': fy.IconListBullet,
  'text-align-start': fy.IconTextAlignStart,
  'text-align-center': fy.IconTextAlignCenter,
  'text-align-end': fy.IconTextAlignEnd,
  'align-top': fy.IconArrowToTop,
  'align-middle': fy.IconArrowsToMiddle,
  'align-bottom': fy.IconArrowToBottom,
});
type IconName = Parameters<typeof Icon>[0]['name'];

const { DemoToggle } = createDemoControls(Icon);

/** A segmented single-choice group; an empty selection keeps the previous value. */
function Choice({
  label,
  options,
  initial,
  className,
}: {
  label: string;
  options: readonly (readonly [value: string, icon: IconName, label: string])[];
  initial: string;
  className?: string;
}) {
  const [value, setValue] = useState([initial]);
  return (
    <ToggleGroup
      value={value}
      onValueChange={(next) => next.length && setValue(next)}
      aria-label={label}
      className={cn(
        'grid min-w-0 grid-cols-3 gap-0 rounded-md bg-inset p-0',
        className,
      )}
    >
      {options.map(([option, icon, optionLabel]) => (
        <DemoToggle
          key={option}
          value={option}
          icon={icon}
          label={optionLabel}
          size="icon-xs"
          variant="elevated"
          className="w-full min-w-0"
        />
      ))}
    </ToggleGroup>
  );
}

const marks = [
  ['bold', 'bold', 'Bold'],
  ['italic', 'italic', 'Italic'],
  ['underline', 'text-underline', 'Underline'],
  ['strike', 'text-strikethrough', 'Strikethrough'],
] as const;

export function FormatControls({ className }: { className?: string }) {
  const [selected, setSelected] = useState(['bold']);
  return (
    <div
      className={cn('grid grid-cols-2 items-center gap-x-1 text-xs', className)}
    >
      <ToggleGroup
        multiple
        value={selected}
        onValueChange={setSelected}
        aria-label="Text formatting"
        className="grid min-w-0 grid-cols-4 gap-0"
      >
        {marks.map(([value, icon, label]) => (
          <DemoToggle
            key={value}
            value={value}
            icon={icon}
            label={label}
            size="icon-xs"
            className="w-full min-w-0"
          />
        ))}
      </ToggleGroup>
      <div className="flex min-w-0 items-center">
        <Choice
          label="List style"
          initial="none"
          className="flex-1"
          options={[
            ['none', 'minus', 'None'],
            ['ordered', 'list-ordered', 'Numbered list'],
            ['bullet', 'list-bullet', 'Bullet list'],
          ]}
        />
      </div>
    </div>
  );
}

export function TextAlignment({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'grid w-full flex-1 grid-cols-2 items-center gap-x-1',
        className,
      )}
    >
      <Choice
        label="Text alignment"
        initial="start"
        options={(['start', 'center', 'end'] as const).map(
          (value) => [value, `text-align-${value}`, `Align ${value}`] as const,
        )}
      />
      <div className="flex min-w-0 items-center">
        <Choice
          label="Vertical alignment"
          initial="top"
          className="w-fit flex-1"
          options={(['top', 'middle', 'bottom'] as const).map(
            (value) => [value, `align-${value}`, `Align ${value}`] as const,
          )}
        />
      </div>
    </div>
  );
}
