import { useState } from 'react';
import { createIconLookup } from '@/components/icon-lookup';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { createDemoControls } from '@/home/DemoControls';
import { cn } from '@/lib/utils';
import { Window } from '@/home/desktop/Window';
import { Badge } from '@/components/ui/badge';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  alert: fy.IconAlert,
  apps: fy.IconApps,
  'calendar-solid': fy.IconCalendarSolid,
  'car-front': fy.IconCarFront,
  'caret-down': fy.IconCaretDown,
  'chevron-right-sm': fy.IconChevronRightSm,
  'circle-check-fill': fy.IconCircleCheckFill,
  'circle-question': fy.IconCircleQuestion,
  'circle-user-fill': fy.IconCircleUserFill,
  clock: fy.IconClock,
  cloud: fy.IconCloud,
  collection: fy.IconCollection,
  devices: fy.IconDevices,
  ellipsis: fy.IconEllipsis,
  'ellipsis-v-sm': fy.IconEllipsisVSm,
  'file-code': fy.IconFileCode,
  'file-svg': fy.IconFileSvg,
  'file-text': fy.IconFileText,
  'file-zip': fy.IconFileZip,
  'filter-lines': fy.IconFilterLines,
  'folder-open': fy.IconFolderOpen,
  gauge: fy.IconGauge,
  grid: fy.IconGrid,
  'hard-drive': fy.IconHardDrive,
  'home-simple': fy.IconHomeSimple,
  image: fy.IconImage,
  'lightbulb-simple-fill': fy.IconLightbulbSimpleFill,
  'list-thumbnails': fy.IconListThumbnails,
  plus: fy.IconPlus,
  'search-simple': fy.IconSearchSimple,
  settings: fy.IconSettings,
  sliders: fy.IconSliders,
  'sparkle-fill': fy.IconSparkleFill,
  sparkles: fy.IconSparkles,
  star: fy.IconStar,
  trash: fy.IconTrash,
  'user-fill': fy.IconUserFill,
  'users-three-fill': fy.IconUsersThreeFill,
  'users-two': fy.IconUsersTwo,
  video: fy.IconVideo,
});

const locations = [
  ['home-simple', 'Home'],
  ['collection', 'Projects'],
  ['hard-drive', 'My Drive'],
  ['devices', 'Computers'],
  ['users-two', 'Shared with me'],
  ['clock', 'Recent'],
  ['star', 'Starred'],
  ['alert', 'Spam'],
  ['trash', 'Trash'],
] as const;

const files = [
  ['file.png', 'image', 'text-rose-500'],
  ['file.mp4', 'video', 'text-violet-500'],
  ['file.svg', 'file-svg', 'text-amber-500'],
  ['file.txt', 'file-text', 'text-sky-600'],
  ['file.js', 'file-code', 'text-blue-500'],
  ['file.zip', 'file-zip', 'text-emerald-600'],
] as const;

function DriveLocations() {
  return (
    <div className="flex min-h-full flex-col gap-1 text-xs @2xl/window:ps-2">
      <div className="px-1 pt-px">
        <div
          title="New"
          className="flex min-h-8 w-fit items-center gap-2 rounded-lg bg-surface px-2 text-xs font-medium shadow-xs ring ring-border"
        >
          <Icon name="plus" />
          <span className="sr-only flex px-2 @2xl/window:not-sr-only">New</span>
        </div>
      </div>
      <ul className="space-y-px">
        {locations.map(([icon, label]) => (
          <li
            key={label}
            className="flex min-h-7 items-center justify-center gap-2 rounded-full px-3 text-muted hover:bg-hover hover:text-ink @2xl/window:justify-start"
          >
            <Icon name={icon} />
            <span className="sr-only @2xl/window:not-sr-only">{label}</span>
          </li>
        ))}
      </ul>
      <div className="h-px bg-line" />
      <span className="flex min-h-7 items-center justify-center gap-2 rounded-full px-3 text-muted hover:bg-hover hover:text-ink @2xl/window:justify-start">
        <Icon name="cloud" />
        <span className="sr-only @2xl/window:not-sr-only">Storage</span>
        <Badge
          variant="elevated"
          size="sm"
          icon={<Icon name="gauge" className="-my-1 size-3" />}
          className="ms-auto -me-2 @max-2xl:hidden"
        >
          50%
        </Badge>
      </span>
    </div>
  );
}

export function FilesApp() {
  const [view, setView] = useState(['grid']);
  const list = view[0] === 'list';
  return (
    <Window title="Files" className="bg-canvas">
      <div className="flex min-w-0 shrink-0 items-center gap-2 p-3">
        <div className="flex shrink-0 items-center gap-2 @2xl/window:w-40">
          <Icon name="car-front" />
          <span className="hidden @sm/window:inline">Drive</span>
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-hover px-3 py-2 text-xs text-muted">
          <Icon name="search-simple" />
          <span>Search</span>
          <Icon name="filter-lines" className="ml-auto" />
          <Icon name="sliders" />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {(
            [
              'circle-question',
              'settings',
              'sparkles',
              'apps',
              'circle-user-fill',
            ] as const
          ).map((icon) => (
            <Icon key={icon} name={icon} />
          ))}
        </div>
      </div>
      <div className="flex min-h-0 flex-1 gap-2 pb-3">
        <aside
          className="w-12 shrink-0 overflow-y-auto overscroll-y-contain @2xl/window:w-44"
          aria-label="Drive locations"
        >
          <DriveLocations />
        </aside>
        <div className="min-w-0 flex-1 overflow-y-auto overscroll-y-contain rounded-xl bg-surface p-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="flex items-center gap-2">
              <Icon name="clock" />
              Recent
            </span>
            <Icon name="chevron-right-sm" className="text-muted" />
            <span className="hidden items-center gap-2 @3xl/window:flex">
              <Icon name="ellipsis" />
              <Icon name="chevron-right-sm" />
            </span>
            <span className="flex items-center gap-1">
              <Icon name="folder-open" />
              Album
              <Icon name="caret-down" />
            </span>
            <Icon
              name="users-three-fill"
              className="hidden text-muted @3xl/window:block"
            />
            <ToggleGroup
              value={view}
              onValueChange={(v) => v.length && setView(v)}
              aria-label="File view"
              className="ml-auto gap-0 rounded-lg bg-canvas p-px"
            >
              <DemoToggle
                value="list"
                icon="list-thumbnails"
                label="List view"
                size="icon-sm"
                variant="elevated"
              />
              <DemoToggle
                value="grid"
                icon="grid"
                label="Grid view"
                size="icon-sm"
                variant="elevated"
              />
            </ToggleGroup>
          </div>
          <div className="my-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="flex min-h-7 items-center gap-1 rounded-full bg-selection px-2 text-control-accent">
              <Icon name="sparkle-fill" />
              Ask
            </span>
            <span className="h-4 w-px bg-line" />
            {['Type', 'People', 'Modified'].map((label) => (
              <span
                key={label}
                className="inline-flex min-h-7 items-center gap-1 rounded-lg border border-border px-2"
              >
                {label}
                <Icon name="caret-down" />
              </span>
            ))}
          </div>
          <div
            className={cn(
              'grid gap-2',
              !list && '@sm/window:grid-cols-2 @2xl/window:grid-cols-3',
            )}
            data-view={view[0]}
            aria-label="Album files"
          >
            {files.map(([name, icon, color]) => (
              <div
                key={name}
                className={cn(
                  'min-w-0 rounded-lg bg-canvas p-1',
                  list && 'flex items-center gap-2',
                )}
              >
                <div className="flex min-w-0 flex-1 items-center gap-1 p-1 text-xs">
                  {!list && <Icon name={icon} className={color} />}
                  <span className="truncate">{name}</span>
                  <Icon name="ellipsis-v-sm" className="ml-auto" />
                </div>
                <div
                  className={cn(
                    'flex items-center justify-center rounded-md bg-current/10',
                    color,
                    list ? 'order-first size-10 shrink-0' : 'h-24',
                  )}
                >
                  <Icon name={icon} size={list ? 20 : 32} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className="flex w-8 shrink-0 flex-col items-center gap-5 pt-3"
          aria-hidden
        >
          <Icon name="calendar-solid" className="text-blue-500" />
          <Icon name="lightbulb-simple-fill" className="text-amber-500" />
          <Icon name="circle-check-fill" className="text-sky-600" />
          <Icon name="user-fill" className="text-violet-500" />
          <span className="h-px w-4 bg-line" />
          <Icon name="plus" />
        </div>
      </div>
    </Window>
  );
}

const { DemoToggle } = createDemoControls(Icon);
