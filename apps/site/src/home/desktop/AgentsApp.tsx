import { Collapsible } from '@base-ui/react/collapsible';
import { useRef, useState } from 'react';
import {
  IconAgent,
  IconThoughtBubble,
  IconChevronRightSm,
  IconPlug,
  IconFileSkill,
  IconNotepad,
  IconWrenchTilt,
  IconApps,
  IconCirclePause,
  IconCirclePlay,
  IconTargetBullseye,
  IconTimer,
  IconArrowsRotate,
  IconBookReading,
  IconGlobeSimple,
  IconImageBadgePlus,
  IconTelescope,
  IconThumbsDown,
  IconThumbsDownFill,
  IconThumbsUp,
  IconThumbsUpFill,
  IconX,
  IconChatRoundPlus,
  IconChevronDownSm,
  IconCode,
  IconEllipsis,
  IconFolderPlus,
  IconGas,
  IconImages,
  IconMicrophone,
  IconPanelLeft,
  IconPanelLeftClosed,
  IconPlus,
  IconSearchSimple,
  IconShare,
  IconWaveform,
} from 'fyicons';
import { Button } from '@/components/ui/button';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { createIconLookup } from '@/components/icon-lookup';
import { CopyButton, createDemoControls } from '@/home/DemoControls';
import { Window } from '@/home/desktop/Window';
import { useCompactWindow } from '@/home/desktop/use-compact-window';
import { cn } from '@/lib/utils';
import { Menu, MenuTrigger, MenuContent, MenuItem } from '@/components/ui/menu';

const { DemoToggle } = createDemoControls(
  createIconLookup({
    up: IconThumbsUp,
    down: IconThumbsDown,
    upFill: IconThumbsUpFill,
    downFill: IconThumbsDownFill,
    pause: IconCirclePause,
    play: IconCirclePlay,
  }),
);

const chats = [
  {
    title: 'The road to Gas Town',
    goal: 'Immortan Joe',
    prompt:
      'So we take the War Rig and charge it right through the middle of them. We can decouple the tanker at the pass, shut it off behind us.',
    answers: [
      'It’ll take two weeks to skirt the wall of mountains.',
      'About two weeks around the range. The pass would cut the trip short.',
    ],
  },
  {
    title: 'War Rig checklist',
    prompt: 'What should we pack for the War Rig?',
    answers: [
      'Take water, fuel, and two spare tires. Keep a toolkit and a paper map within reach.',
      'Pack the essentials first. Water and fuel go in the tanker, tools and maps in the cab.',
    ],
  },
  {
    title: 'Designing a map',
    prompt: 'Which icons should mark a stop on the map?',
    answers: [
      'Use a fuel pump for Gas Town, a droplet for water, and a wrench for repairs.',
      'Try a small pin at each stop. Add a fuel pump or a wrench where it helps explain the stop.',
    ],
  },
];

const tools = [
  ['Create image', IconImageBadgePlus],
  ['Deep research', IconTelescope],
  ['Study and learn', IconBookReading],
  ['Web search', IconGlobeSimple],
] as const;

function ComposerTools() {
  const [tool, setTool] = useState<(typeof tools)[number]>();
  const ToolIcon = tool?.[1];
  return (
    <>
      <Menu>
        <MenuTrigger
          aria-label="Chat tools"
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="-ml-1.5 rounded-full"
            />
          }
        >
          <IconPlus />
        </MenuTrigger>
        <MenuContent side="top">
          {tools.map((item) => {
            const [name, Icon] = item;
            return (
              <MenuItem key={name} size="sm" onClick={() => setTool(item)}>
                <Icon />
                {name}
              </MenuItem>
            );
          })}
        </MenuContent>
      </Menu>
      {tool && ToolIcon ? (
        <Button
          size="sm"
          variant="neutral"
          className="mr-auto min-w-0 shrink rounded-full text-control-accent"
          aria-label={'Remove ' + tool[0]}
          onClick={() => setTool(undefined)}
        >
          <ToolIcon />
          <span className="truncate">{tool[0]}</span>
          <IconX size={12} />
        </Button>
      ) : (
        <span className="mr-auto truncate text-muted">Ask anything</span>
      )}
    </>
  );
}

function GoalActivity() {
  return (
    <Collapsible.Root className="shrink-0 text-xs leading-4 text-muted">
      <Collapsible.Trigger
        render={
          <Button
            variant="ghost"
            size="unstyled"
            className="group hover:bg-unset active:scale-initial w-fit justify-start gap-1 rounded-sm text-xs leading-4 font-normal hover:text-ink"
          />
        }
      >
        <IconThoughtBubble />
        <span className="shimmer shimmer-duration-1200 shimmer-spread-6">
          Thinking…
        </span>
        <IconChevronRightSm className="ml-auto transition-transform duration-150 ease-out group-focus-visible:transition-none group-data-panel-open:rotate-90 motion-reduce:transition-none" />
      </Collapsible.Trigger>
      <Collapsible.Panel className="flex flex-col gap-2 pt-2">
        {(
          [
            [IconBookReading, 'Read 4 files'],
            [IconPlug, 'Used a plugin'],
            [IconFileSkill, 'Read a skill'],
            [IconNotepad, 'Referenced memory'],
            [IconWrenchTilt, 'Used tool'],
          ] as const
        ).map(([Icon, label]) => (
          <p key={label} className="flex items-center gap-1">
            <Icon />
            {label}
          </p>
        ))}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

function GoalBar({ goal }: { goal: string }) {
  return (
    <div className="mb-1.5 flex h-9 shrink-0 items-center gap-2 rounded-xl border border-line bg-surface pr-1 pl-3 shadow-xs">
      <IconTargetBullseye />
      <span className="mr-auto truncate">
        <span className="sr-only @min-[16rem]/chat:not-sr-only">Pursuing </span>
        <s className="hidden text-muted @md/window:inline">goal</s> {goal}
      </span>
      <span className="flex items-center gap-1 text-muted">
        <IconAgent />2
      </span>
      <span className="hidden items-center gap-1 text-muted tabular-nums @md/window:flex">
        <IconTimer />
        1:47:02
      </span>
      <DemoToggle
        label="Pause goal"
        icon="pause"
        activeIcon="play"
        size="icon-sm"
        className="data-pressed:bg-transparent"
      />
    </div>
  );
}

function ChatSidebar({
  compact,
  index,
  onSelect,
}: {
  compact: boolean;
  index: number;
  onSelect: (index: number) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const sidebarToggle = useRef<HTMLButtonElement>(null);
  const open = compact ? drawer : !collapsed;
  const toggleLabel = open ? 'Close chat sidebar' : 'Open chat sidebar';

  function closeDrawer() {
    setDrawer(false);
    sidebarToggle.current?.focus({ preventScroll: true });
  }

  return (
    <>
      {compact && drawer && (
        <button
          type="button"
          tabIndex={-1}
          className="absolute inset-0 z-10 bg-black/15"
          aria-label="Dismiss chat history"
          onClick={closeDrawer}
        />
      )}
      <div className={cn('shrink-0', compact && 'w-10')}>
        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Escape bubbles from the drawer's controls to restore focus to the toggle. */}
        <aside
          aria-label="Chat history"
          onKeyDown={(event) => {
            if (compact && drawer && event.key === 'Escape') {
              event.preventDefault();
              closeDrawer();
            }
          }}
          onBlur={(event) => {
            if (
              compact &&
              event.relatedTarget &&
              !event.currentTarget.contains(event.relatedTarget)
            )
              setDrawer(false);
          }}
          className={cn(
            'flex h-full flex-col gap-1 border-r border-line bg-bg pb-1',
            open ? 'w-42 px-2 @3xl/window:w-48' : 'w-10',
            compact && drawer && 'absolute inset-y-0 left-0 z-20 shadow-lg',
          )}
        >
          <div
            className={cn(
              'flex h-10 shrink-0 items-center',
              open ? 'justify-between pl-2' : 'justify-center',
            )}
          >
            {open && <IconGas size={18} />}
            <Button
              ref={sidebarToggle}
              variant="ghost"
              size="icon-sm"
              title={toggleLabel}
              aria-label={toggleLabel}
              aria-expanded={open}
              onClick={() => {
                if (compact) setDrawer(!drawer);
                else setCollapsed(!collapsed);
              }}
            >
              {open ? <IconPanelLeftClosed /> : <IconPanelLeft />}
            </Button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {(
              [
                [IconChatRoundPlus, 'New chat'],
                [IconSearchSimple, 'Search chats'],
                [IconImages, 'Images'],
                [IconApps, 'Apps'],
                [IconCode, 'Codex'],
                [IconFolderPlus, 'Projects'],
              ] as const
            ).map(([Icon, label]) => (
              <span
                key={label}
                title={label}
                className={cn(
                  'flex h-7 items-center gap-2.5',
                  open ? 'px-2' : 'justify-center',
                )}
              >
                <Icon />
                <span className={open ? undefined : 'sr-only'}>{label}</span>
              </span>
            ))}
            {open && (
              <>
                <h3 className="mt-3 mb-1 px-2 text-[11px] font-medium text-muted">
                  Recents
                </h3>
                {chats.map(({ title }, i) => (
                  <Button
                    key={title}
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      onSelect(i);
                      if (compact) closeDrawer();
                    }}
                    aria-pressed={index === i}
                    className="w-full justify-start rounded-lg font-normal"
                  >
                    <span className="truncate">{title}</span>
                  </Button>
                ))}
              </>
            )}
          </div>
          <div
            className={cn(
              'flex items-center gap-2 border-t border-line px-1 py-1.5',
              !open && 'justify-center',
            )}
          >
            <span
              title="Max"
              className="grid size-6 place-items-center rounded-full bg-orange-200 font-medium text-orange-950"
            >
              M
            </span>
            {open && (
              <>
                Max <IconEllipsis className="ml-auto text-muted" />
              </>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

export function AgentsApp() {
  const { windowRef, compact } = useCompactWindow();
  const [index, setIndex] = useState(0);
  const [version, setVersion] = useState(0);
  const { prompt, answers, goal } = chats[index];
  const answer = answers[version];
  const message = (
    <p className="ml-auto w-fit max-w-[90%] rounded-2xl bg-inset px-3.5 py-2 leading-relaxed">
      {goal && <span className="text-focus">/goal </span>}
      {prompt}
    </p>
  );
  return (
    <Window title="MaxGPT">
      <div ref={windowRef} className="relative flex min-h-0 flex-1 text-xs">
        <ChatSidebar
          compact={compact}
          index={index}
          onSelect={(next) => {
            setIndex(next);
            setVersion(0);
          }}
        />
        <div className="@container/chat flex min-w-0 flex-1 flex-col">
          <div className="flex h-10 shrink-0 items-center gap-1 px-3">
            <strong className="text-sm font-medium">MaxGPT</strong>
            <IconChevronDownSm className="text-muted" />
            <span className="ml-auto flex items-center gap-1.5 font-medium">
              <IconShare />
              <span className="hidden @sm/window:inline">Share</span>
              <IconEllipsis className="ml-2" />
            </span>
          </div>
          <section
            key={index}
            aria-label="Conversation"
            className="mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col-reverse overflow-y-auto overscroll-contain px-4 py-2 @md/window:px-6"
          >
            {/* Anchor the transcript at the bottom as the activity expands. */}
            <div className="my-auto flex shrink-0 flex-col gap-2">
              {!goal && message}
              <div>
                <p aria-live="polite" className="text-[13px] leading-relaxed">
                  {answer}
                </p>
                <div
                  key={answer}
                  className="mt-1 -ml-2 flex items-center text-muted"
                  aria-label="Response actions"
                >
                  <CopyButton label="Copy response" getText={() => answer} />
                  <ToggleGroup aria-label="Rate response" className="gap-0">
                    <DemoToggle
                      value="up"
                      label="Good response"
                      icon="up"
                      activeIcon="upFill"
                      size="icon-sm"
                    />
                    <DemoToggle
                      value="down"
                      label="Bad response"
                      icon="down"
                      activeIcon="downFill"
                      size="icon-sm"
                    />
                  </ToggleGroup>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    title="Try again"
                    aria-label="Try again"
                    onClick={() => setVersion(1 - version)}
                  >
                    <IconArrowsRotate />
                  </Button>
                  <IconEllipsis className="ml-1.5" />
                </div>
              </div>
              {goal && (
                <>
                  {message}
                  <GoalActivity />
                </>
              )}
            </div>
          </section>
          <div className="mx-auto w-full max-w-lg shrink-0 px-3 pt-1 pb-3 @md/window:px-5">
            {goal && <GoalBar goal={goal} />}
            <div className="flex h-11 items-center gap-1.5 rounded-full border border-border bg-surface pr-1.5 pl-3 shadow-sm @min-[16rem]/chat:gap-3">
              <ComposerTools />
              <IconMicrophone />
              <span className="grid size-8 place-items-center rounded-full bg-ink text-surface">
                <IconWaveform />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}
