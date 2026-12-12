import { useState } from 'react';
import {
  IconApps,
  IconArrowUp,
  IconCarFront,
  IconChevronDownSm,
  IconCircleQuestion,
  IconClock,
  IconCloud,
  IconEllipsisV,
  IconFileAudio,
  IconFileImage,
  IconFilePdf,
  IconFileSvg,
  IconFileTable,
  IconFileZip,
  IconFilter,
  IconGrid,
  IconHardDrive,
  IconHomeSimple,
  IconListThumbnails,
  IconPlus,
  IconSearchSimple,
  IconSettings,
  IconSliders,
  IconStar,
  IconStarFill,
  IconTrash,
  IconUsersTwo,
} from 'fyicons';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { Toggle } from '@/components/ui/toggle';
import { Window } from '@/home/desktop/Window';
import { cn } from '@/lib/utils';

const files = [
  [
    'Album artwork.svg',
    IconFileSvg,
    'text-violet-500',
    'me',
    'Oct 11',
    '18 KB',
  ],
  [
    'Cover photo.jpg',
    IconFileImage,
    'text-rose-500',
    'Sam',
    'Oct 10',
    '2.1 MB',
  ],
  ['Credits.pdf', IconFilePdf, 'text-red-500', 'me', 'Oct 9', '95 KB'],
  ['Press kit.zip', IconFileZip, 'text-amber-600', 'Ana', 'Oct 8', '6.4 MB'],
  [
    'Soft Signal.wav',
    IconFileAudio,
    'text-blue-500',
    'Sam',
    'Oct 7',
    '38 MB',
    true,
  ],
  ['Track list.csv', IconFileTable, 'text-emerald-600', 'me', 'Oct 6', '7 KB'],
] as const;

const ownerColors = {
  me: 'bg-teal-700',
  Ana: 'bg-rose-600',
  Sam: 'bg-indigo-500',
};

const locations = [
  ['Home', IconHomeSimple],
  ['My Drive', IconHardDrive],
  ['Shared with me', IconUsersTwo],
  ['Recent', IconClock],
  ['Starred', IconStar],
  ['Trash', IconTrash],
] as const;

export function FilesApp() {
  const [layout, setLayout] = useState(['list']);
  const grid = layout[0] === 'grid';

  return (
    <Window title="Drive">
      <div className="flex min-h-0 flex-1 flex-col gap-2 bg-[#f5f8fd] p-2 text-xs dark:bg-[#121417]">
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex w-8 shrink-0 items-center gap-2 pl-2 text-base @sm/window:w-10 @sm/window:pl-3 @2xl/window:w-38 @2xl/window:pl-2">
            <IconCarFront size={20} />
            <span className="hidden @2xl/window:inline">Drive</span>
          </div>
          <div
            aria-hidden="true"
            className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full bg-[#e7eef8] px-3 dark:bg-white/10"
          >
            <IconSearchSimple />
            <span className="flex-1 truncate text-muted">Search in Drive</span>
            <IconSliders />
          </div>
          <div className="hidden gap-3 px-1 @md/window:flex">
            <IconCircleQuestion />
            <IconSettings />
            <IconApps />
          </div>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-teal-700 font-medium text-white">
            R
          </span>
        </div>
        <div className="flex min-h-0 flex-1 gap-2">
          <aside
            aria-label="Drive locations"
            className="flex w-9 shrink-0 flex-col gap-0.5 overflow-y-auto overscroll-contain @sm/window:w-11 @2xl/window:w-39"
          >
            <span
              title="New"
              className="mt-1 mb-2 flex size-9 shrink-0 items-center justify-center gap-2 self-center rounded-xl bg-surface font-medium shadow-sm @2xl/window:ml-1 @2xl/window:w-fit @2xl/window:self-start @2xl/window:px-3"
            >
              <IconPlus />
              <span className="sr-only @2xl/window:not-sr-only">New</span>
            </span>
            {locations.map(([label, Icon]) => (
              <span
                key={label}
                title={label}
                className={cn(
                  'flex h-7 shrink-0 items-center justify-center gap-2 rounded-full @2xl/window:justify-start @2xl/window:px-3',
                  label === 'My Drive' &&
                    'bg-[#c3e1ff] font-medium dark:bg-sky-900',
                )}
              >
                <Icon />
                <span className="sr-only @2xl/window:not-sr-only">{label}</span>
              </span>
            ))}
            <div
              title="Storage"
              className="mt-2 flex shrink-0 items-center justify-center gap-2 text-muted @2xl/window:justify-start @2xl/window:px-3"
            >
              <IconCloud />
              <span className="sr-only @2xl/window:not-sr-only">Storage</span>
            </div>
            <div className="mx-3 mt-1 hidden h-1 shrink-0 rounded-full bg-inset @2xl/window:block">
              <div className="h-full w-2/5 rounded-full bg-blue-500" />
            </div>
          </aside>
          <section
            aria-label="Drive files"
            className="flex min-w-0 flex-1 flex-col rounded-2xl bg-surface px-2 pt-2 @md/window:px-4"
          >
            <div className="mb-1.5 flex shrink-0 items-center gap-2">
              <h3 className="mr-auto truncate text-sm font-medium @md/window:text-base">
                My Drive
              </h3>
              <span
                aria-hidden="true"
                title="Filter by type"
                className="flex h-7 shrink-0 items-center gap-1 rounded-md border border-line px-1.5 @xs/window:px-2"
              >
                <IconFilter className="@xs/window:hidden" />
                <span className="hidden @xs/window:inline">Type</span>
                <IconChevronDownSm className="hidden @xs/window:block" />
              </span>
              <ToggleGroup
                aria-label="Drive view"
                value={layout}
                onValueChange={(value) => {
                  if (value.length) setLayout(value);
                }}
                className="gap-0 overflow-hidden rounded-full border border-border"
              >
                {(
                  [
                    ['list', IconListThumbnails],
                    ['grid', IconGrid],
                  ] as const
                ).map(([name, Icon]) => (
                  <Toggle
                    key={name}
                    value={name}
                    aria-label={name === 'list' ? 'List view' : 'Grid view'}
                    size="sm"
                    className="rounded-none px-2.5 focus-visible:-outline-offset-2 data-pressed:bg-[#c3e1ff] dark:data-pressed:bg-sky-900"
                  >
                    <Icon />
                  </Toggle>
                ))}
              </ToggleGroup>
            </div>
            <div className="flex h-7 shrink-0 items-center border-b border-line px-1 text-[11px] font-medium text-muted">
              <span className="mr-auto flex items-center gap-1 px-1.5">
                Name <IconArrowUp />
              </span>
              {!grid && (
                <>
                  <span className="hidden w-24 @lg/window:block">Owner</span>
                  <span className="hidden w-24 @xl/window:block">
                    Date modified
                  </span>
                  <span className="mr-7 hidden w-16 @md/window:block">
                    File size
                  </span>
                </>
              )}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <ul
                className={cn(
                  grid && 'grid grid-cols-2 gap-2 py-2 @xl/window:grid-cols-3',
                )}
              >
                {files.map(([name, Icon, color, owner, date, size, saved]) => (
                  <li
                    key={name}
                    className={cn(
                      'flex items-center px-1',
                      grid
                        ? 'relative flex-col rounded-xl bg-inset py-3'
                        : 'h-8.5 border-b border-line last:border-transparent',
                    )}
                  >
                    <Icon
                      size={grid ? 32 : 16}
                      className={cn(color, grid ? 'my-2' : 'mx-1.5')}
                    />
                    <div
                      className={cn(
                        'flex min-w-0 items-center gap-1.5',
                        grid ? 'max-w-full px-1' : 'flex-1 pr-1',
                      )}
                    >
                      <span
                        title={name}
                        className={
                          grid ? 'line-clamp-2 text-center' : 'truncate'
                        }
                      >
                        {name}
                      </span>
                      {saved && (
                        <IconStarFill
                          size={12}
                          className={cn(
                            'shrink-0 text-muted',
                            grid && 'absolute top-3 left-2',
                          )}
                        />
                      )}
                    </div>
                    {!grid && (
                      <>
                        <span className="hidden w-24 items-center gap-1.5 text-muted @lg/window:flex">
                          <span
                            className={cn(
                              'grid size-5 place-items-center rounded-full text-[10px] text-white',
                              ownerColors[owner],
                            )}
                          >
                            {owner === 'me' ? 'R' : owner[0]}
                          </span>
                          {owner}
                        </span>
                        <span className="hidden w-24 text-muted @xl/window:block">
                          {date}
                        </span>
                        <span className="hidden w-16 text-muted @md/window:block">
                          {size}
                        </span>
                      </>
                    )}
                    <IconEllipsisV
                      className={grid ? 'absolute top-2.5 right-2.5' : 'mx-1.5'}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Window>
  );
}
