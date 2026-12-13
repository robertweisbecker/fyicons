import { useDemoActivity } from '@/components/DeferredContent';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { createIconLookup } from '@/components/icon-lookup';
import { IconButton } from '@/components/IconButton';
import { TooltipGroup } from '@/components/ui/tooltip';
import { prefersReducedMotion } from '@/lib/use-media-query';
import { cn } from '@/lib/utils';
import { iconGroups } from '@/home/icon-groups';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  agent: fy.IconAgent,
  'agent-clank': fy.IconAgentClank,
  'agent-simple': fy.IconAgentSimple,
  'agent-sub': fy.IconAgentSub,
  'airplane-tilt': fy.IconAirplaneTilt,
  ampersand: fy.IconAmpersand,
  appearance: fy.IconAppearance,
  'apps-connected': fy.IconAppsConnected,
  archway: fy.IconArchway,
  'arrow-down': fy.IconArrowDown,
  'arrow-down-arrow-up': fy.IconArrowDownArrowUp,
  'arrow-left': fy.IconArrowLeft,
  'arrow-right': fy.IconArrowRight,
  'arrow-up': fy.IconArrowUp,
  'arrow-up-right': fy.IconArrowUpRight,
  'arrow-x': fy.IconArrowX,
  'arrow-y': fy.IconArrowY,
  'arrows-collapse': fy.IconArrowsCollapse,
  'arrows-expand': fy.IconArrowsExpand,
  'arrows-repost': fy.IconArrowsRepost,
  'arrows-rotate-lg': fy.IconArrowsRotateLg,
  'arrows-swap': fy.IconArrowsSwap,
  asterisk: fy.IconAsterisk,
  'asterisk-simple': fy.IconAsteriskSimple,
  'at-sign': fy.IconAtSign,
  'audio-description': fy.IconAudioDescription,
  'audio-description-fill': fy.IconAudioDescriptionFill,
  backpack: fy.IconBackpack,
  bag: fy.IconBag,
  ban: fy.IconBan,
  basket: fy.IconBasket,
  battery: fy.IconBattery,
  'battery-charging': fy.IconBatteryCharging,
  'battery-empty': fy.IconBatteryEmpty,
  'battery-low': fy.IconBatteryLow,
  'battery-medium': fy.IconBatteryMedium,
  bluetooth: fy.IconBluetooth,
  'box-taped': fy.IconBoxTaped,
  braces: fy.IconBraces,
  brackets: fy.IconBrackets,
  brain: fy.IconBrain,
  briefcase: fy.IconBriefcase,
  'broadcast-live': fy.IconBroadcastLive,
  browser: fy.IconBrowser,
  'browser-landscape-simple': fy.IconBrowserLandscapeSimple,
  'browser-pointer': fy.IconBrowserPointer,
  'browser-square': fy.IconBrowserSquare,
  'browser-solid': fy.IconBrowserSolid,
  brush: fy.IconBrush,
  bucket: fy.IconBucket,
  bug: fy.IconBug,
  'bug-ant': fy.IconBugAnt,
  'bug-beetle': fy.IconBugBeetle,
  bullhorn: fy.IconBullhorn,
  calculator: fy.IconCalculator,
  car: fy.IconCar,
  'caret-down': fy.IconCaretDown,
  'caret-left': fy.IconCaretLeft,
  'caret-right': fy.IconCaretRight,
  'caret-up': fy.IconCaretUp,
  cash: fy.IconCash,
  chat: fy.IconChat,
  'chat-closed-captions': fy.IconChatClosedCaptions,
  'chat-code': fy.IconChatCode,
  'chat-round': fy.IconChatRound,
  'chat-round-code': fy.IconChatRoundCode,
  'chat-round-sparkles': fy.IconChatRoundSparkles,
  'chat-sparkles': fy.IconChatSparkles,
  'chat-subtitles': fy.IconChatSubtitles,
  'chevron-down': fy.IconChevronDown,
  'chevron-left': fy.IconChevronLeft,
  'chevron-right': fy.IconChevronRight,
  'chevron-up': fy.IconChevronUp,
  'chevrons-down-up': fy.IconChevronsDownUp,
  'chevrons-expand': fy.IconChevronsExpand,
  'chevrons-up-down': fy.IconChevronsUpDown,
  'circle-access': fy.IconCircleAccess,
  'circle-access-fill': fy.IconCircleAccessFill,
  'circle-dashed': fy.IconCircleDashed,
  'circle-halftone': fy.IconCircleHalftone,
  'closed-captions': fy.IconClosedCaptions,
  'closed-captions-fill': fy.IconClosedCaptionsFill,
  code: fy.IconCode,
  'code-block': fy.IconCodeBlock,
  'code-rectangle': fy.IconCodeRectangle,
  'code-simple': fy.IconCodeSimple,
  'code-square': fy.IconCodeSquare,
  coin: fy.IconCoin,
  coins: fy.IconCoins,
  computer: fy.IconComputer,
  'contrast-high': fy.IconContrastHigh,
  'contrast-low': fy.IconContrastLow,
  'cowboy-hat': fy.IconCowboyHat,
  'credit-card': fy.IconCreditCard,
  crown: fy.IconCrown,
  'crystal-ball': fy.IconCrystalBall,
  cursor: fy.IconCursor,
  'cursor-text': fy.IconCursorText,
  desktop: fy.IconDesktop,
  'desktop-simple': fy.IconDesktopSimple,
  drawing: fy.IconDrawing,
  earth: fy.IconEarth,
  eject: fy.IconEject,
  'emoji-angry': fy.IconEmojiAngry,
  'emoji-diagonal': fy.IconEmojiDiagonal,
  'emoji-frown': fy.IconEmojiFrown,
  'emoji-grin': fy.IconEmojiGrin,
  'emoji-happy': fy.IconEmojiHappy,
  'emoji-melt': fy.IconEmojiMelt,
  'emoji-neutral': fy.IconEmojiNeutral,
  'emoji-scared': fy.IconEmojiScared,
  'emoji-smile': fy.IconEmojiSmile,
  eraser: fy.IconEraser,
  eye: fy.IconEye,
  eyedropper: fy.IconEyedropper,
  'file-skill': fy.IconFileSkill,
  flashlight: fy.IconFlashlight,
  'folder-git': fy.IconFolderGit,
  fork: fy.IconFork,
  'fork-horizontal': fy.IconForkHorizontal,
  'gauge-high': fy.IconGaugeHigh,
  'gauge-low': fy.IconGaugeLow,
  'gauge-max': fy.IconGaugeMax,
  'gauge-min': fy.IconGaugeMin,
  gauge: fy.IconGauge,
  ghost: fy.IconGhost,
  'git-branch': fy.IconGitBranch,
  'git-branch-simple': fy.IconGitBranchSimple,
  'git-commit': fy.IconGitCommit,
  'git-compare': fy.IconGitCompare,
  'git-compare-simple': fy.IconGitCompareSimple,
  'git-fork': fy.IconGitFork,
  'git-merge': fy.IconGitMerge,
  'git-merge-simple': fy.IconGitMergeSimple,
  'git-pull-request': fy.IconGitPullRequest,
  'git-pull-request-closed': fy.IconGitPullRequestClosed,
  'git-pull-request-draft': fy.IconGitPullRequestDraft,
  'git-pull-request-simple': fy.IconGitPullRequestSimple,
  'git-worktree': fy.IconGitWorktree,
  'git-worktree-alt': fy.IconGitWorktreeAlt,
  'globe-complex': fy.IconGlobeComplex,
  'globe-simple': fy.IconGlobeSimple,
  'globe-stand': fy.IconGlobeStand,
  hammer: fy.IconHammer,
  hand: fy.IconHand,
  'hand-grab': fy.IconHandGrab,
  'hand-grabbing': fy.IconHandGrabbing,
  'hand-pointer': fy.IconHandPointer,
  hat: fy.IconHat,
  'hat-side': fy.IconHatSide,
  heart: fy.IconHeart,
  highlighter: fy.IconHighlighter,
  'alt-text': fy.IconAltText,
  institution: fy.IconInstitution,
  'kbd-caps-lock': fy.IconKbdCapsLock,
  'kbd-command': fy.IconKbdCommand,
  'kbd-ctrl': fy.IconKbdCtrl,
  'kbd-del': fy.IconKbdDel,
  'kbd-opt': fy.IconKbdOpt,
  'kbd-return': fy.IconKbdReturn,
  'kbd-shift': fy.IconKbdShift,
  language: fy.IconLanguage,
  laptop: fy.IconLaptop,
  'laptop-simple': fy.IconLaptopSimple,
  'lightbulb-simple': fy.IconLightbulbSimple,
  link: fy.IconLink,
  loader: fy.IconLoader,
  'markdown-fill': fy.IconMarkdownFill,
  memory: fy.IconMemory,
  menu: fy.IconMenu,
  'menu-alt-simple': fy.IconMenuAltSimple,
  meter: fy.IconMeter,
  'meter-high': fy.IconMeterHigh,
  'meter-low': fy.IconMeterLow,
  microchip: fy.IconMicrochip,
  mobile: fy.IconMobile,
  buildings: fy.IconBuildings,
  'paint-brush': fy.IconPaintBrush,
  'paperclip-tilt': fy.IconPaperclipTilt,
  'paperclip-wide-tilt': fy.IconPaperclipWideTilt,
  parentheses: fy.IconParentheses,
  pen: fy.IconPen,
  'pen-tool': fy.IconPenTool,
  'pen-tool-alt': fy.IconPenToolAlt,
  pencil: fy.IconPencil,
  phone: fy.IconPhone,
  pin: fy.IconPin,
  plug: fy.IconPlug,
  plugs: fy.IconPlugs,
  pointer: fy.IconPointer,
  'pointer-sm': fy.IconPointerSm,
  'pointer-swarm': fy.IconPointerSwarm,
  pointers: fy.IconPointers,
  'number-sign': fy.IconNumberSign,
  power: fy.IconPower,
  'progress-task-25': fy.IconProgressTask25,
  'progress-task-50': fy.IconProgressTask50,
  'progress-task-75': fy.IconProgressTask75,
  'progress-task-done': fy.IconProgressTaskDone,
  'progress-task-todo': fy.IconProgressTaskTodo,
  route: fy.IconRoute,
  ruler: fy.IconRuler,
  scroll: fy.IconScroll,
  send: fy.IconSend,
  'send-alt': fy.IconSendAlt,
  'send-tilt': fy.IconSendTilt,
  shop: fy.IconShop,
  'shopping-cart': fy.IconShoppingCart,
  'signal-four': fy.IconSignalFour,
  'signal-four-0': fy.IconSignalFour0,
  'signal-four-1': fy.IconSignalFour1,
  'signal-four-2': fy.IconSignalFour2,
  'signal-four-3': fy.IconSignalFour3,
  skull: fy.IconSkull,
  sparkle: fy.IconSparkle,
  sparkles: fy.IconSparkles,
  spinner: fy.IconSpinner,
  star: fy.IconStar,
  subtitles: fy.IconSubtitles,
  'subtitles-fill': fy.IconSubtitlesFill,
  suitcase: fy.IconSuitcase,
  'target-bullseye': fy.IconTargetBullseye,
  television: fy.IconTelevision,
  'television-antenna': fy.IconTelevisionAntenna,
  terminal: fy.IconTerminal,
  'terminal-bash': fy.IconTerminalBash,
  'terminal-rectangle': fy.IconTerminalRectangle,
  'thought-bubble': fy.IconThoughtBubble,
  'thumbs-down': fy.IconThumbsDown,
  'thumbs-up': fy.IconThumbsUp,
  thumbs: fy.IconThumbs,
  ticket: fy.IconTicket,
  'top-hat': fy.IconTopHat,
  translate: fy.IconTranslate,
  'treasure-chest': fy.IconTreasureChest,
  'triangle-right': fy.IconTriangleRight,
  truck: fy.IconTruck,
  variable: fy.IconVariable,
  'vector-path': fy.IconVectorPath,
  'view-pointer': fy.IconViewPointer,
  voltage: fy.IconVoltage,
  wand: fy.IconWand,
  'wand-star': fy.IconWandStar,
  waveform: fy.IconWaveform,
  wifi: fy.IconWifi,
  workflow: fy.IconWorkflow,
  'workflow-decision': fy.IconWorkflowDecision,
  'workflow-multi': fy.IconWorkflowMulti,
  'wrench-side': fy.IconWrenchSide,
  'wrench-tilt': fy.IconWrenchTilt,
  'zoom-in': fy.IconZoomIn,
  'zoom-out': fy.IconZoomOut,
});

type Direction = 'previous' | 'next' | 'first' | 'last';

const keyDirections: Partial<Record<string, Direction>> = {
  ArrowLeft: 'previous',
  ArrowRight: 'next',
  Home: 'first',
  End: 'last',
};

const stepButtons = [
  { direction: 'previous', icon: 'chevron-left', label: 'Previous icon group' },
  { direction: 'next', icon: 'chevron-right', label: 'Next icon group' },
] as const;

export function IconGroupCarousel() {
  const active = useDemoActivity();
  const track = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!active || !element) return undefined;
    const update = () =>
      setEdges({
        start: element.scrollLeft <= 2,
        end:
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', update);
    };
  }, [active]);

  function scrollToGroup(
    direction: Direction,
    behavior: ScrollBehavior = 'instant',
  ) {
    const element = track.current;
    if (!element || !content.current) return;
    const cards = [...content.current.children].filter(
      (card) => card instanceof HTMLElement,
    );
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const current = Math.round(element.scrollLeft / step);
    const index = {
      first: 0,
      last: cards.length - 1,
      previous: current - 1,
      next: current + 1,
    }[direction];
    element.scrollTo({
      left: Math.max(0, Math.min(cards.length - 1, index)) * step,
      behavior: prefersReducedMotion() ? 'instant' : behavior,
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const direction = keyDirections[event.key];
    if (direction) {
      event.preventDefault();
      scrollToGroup(direction);
    }
  }

  return (
    <>
      {/* The full-width page container excludes the browser scrollbar. Keep the
          first and last cards aligned with the landing page's content gutter. */}
      <ScrollArea.Root className="mx-[calc(50%-50cqw)] w-[100cqw] [--carousel-gutter:calc(var(--spacing)*4)] [--carousel-inset:max(var(--carousel-gutter),calc((100cqw-var(--container-7xl))/2+var(--carousel-gutter)))] sm:[--carousel-gutter:calc(var(--spacing)*6)]">
        <ScrollArea.Viewport
          ref={track}
          className="relative snap-x snap-mandatory scroll-px-(--carousel-inset)"
          role="region"
          aria-roledescription="carousel"
          aria-label="Icon groups"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <ScrollArea.Content
            ref={content}
            className="relative flex gap-4 px-(--carousel-inset) pb-6 sm:gap-6"
          >
            {iconGroups.map((group, index) => (
              <figure
                key={group.id}
                className="m-0 flex w-72 max-w-[calc(100cqw-2rem)] shrink-0 snap-start flex-col gap-4 sm:w-80"
                data-figma-id={group.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${group.name}, ${index + 1} of ${iconGroups.length}`}
              >
                <div
                  className={cn(
                    'flex aspect-4/5 w-full flex-col items-center justify-center rounded-3xl',
                    group.colorClassName,
                  )}
                >
                  {group.rows.map((row, rowIndex) => (
                    <div
                      key={rowIndex}
                      className="flex max-w-full justify-center"
                    >
                      {row.map((name, iconIndex) => (
                        <span
                          key={`${name}-${iconIndex}`}
                          className="grid size-11 min-w-8 shrink place-items-center sm:size-12"
                        >
                          <Icon name={name} size={24} title={name} />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <figcaption
                  className={`px-3 text-lg font-medium text-muted ${group.id === '857:27892' ? 'leading-[1.25]' : 'leading-snug'}`}
                >
                  <span className="font-semibold text-ink">{group.name}</span>{' '}
                  {group.caption}
                </figcaption>
              </figure>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar
          orientation="horizontal"
          keepMounted
          className="mx-(--carousel-inset) max-md:opacity-100"
        />
      </ScrollArea.Root>
      <div className="mt-4 flex justify-end gap-2">
        <TooltipGroup>
          {stepButtons.map(({ direction, icon, label }) => (
            <IconButton
              key={direction}
              icon={icon}
              label={label}
              variant="neutral"
              className="size-9 rounded-full pointer-coarse:size-11"
              disabled={direction === 'previous' ? edges.start : edges.end}
              onClick={(event) =>
                scrollToGroup(direction, event.detail ? 'smooth' : 'instant')
              }
            />
          ))}
        </TooltipGroup>
      </div>
    </>
  );
}
