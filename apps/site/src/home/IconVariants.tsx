import { createIconLookup } from '@/components/icon-lookup';
import { IconExampleCard } from '@/home/IconExampleCard';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  'app-dot': fy.IconAppDot,
  appearance: fy.IconAppearance,
  bolt: fy.IconBolt,
  'bolt-fill': fy.IconBoltFill,
  bookmark: fy.IconBookmark,
  'bookmark-fill': fy.IconBookmarkFill,
  'border-width': fy.IconBorderWidth,
  'browser-solid': fy.IconBrowserSolid,
  calculator: fy.IconCalculator,
  'calendar-solid': fy.IconCalendarSolid,
  'chart-donut': fy.IconChartDonut,
  'chart-donut-fill': fy.IconChartDonutFill,
  'circle-check': fy.IconCircleCheck,
  'circle-check-fill': fy.IconCircleCheckFill,
  'circle-halftone': fy.IconCircleHalftone,
  'circle-pause': fy.IconCirclePause,
  'circle-play': fy.IconCirclePlay,
  'circle-stop': fy.IconCircleStop,
  clock: fy.IconClock,
  'clock-fill': fy.IconClockFill,
  'clock-solid': fy.IconClockSolid,
  compass: fy.IconCompass,
  'cookie-bite': fy.IconCookieBite,
  'cookie-bite-fill': fy.IconCookieBiteFill,
  'credit-card': fy.IconCreditCard,
  crown: fy.IconCrown,
  'crown-fill': fy.IconCrownFill,
  cursor: fy.IconCursor,
  'cursor-fill': fy.IconCursorFill,
  diamond: fy.IconDiamond,
  'diamond-fill': fy.IconDiamondFill,
  die: fy.IconDie,
  'die-fill': fy.IconDieFill,
  'edit-solid': fy.IconEditSolid,
  error: fy.IconError,
  'error-fill': fy.IconErrorFill,
  eye: fy.IconEye,
  'eye-fill': fy.IconEyeFill,
  eyedropper: fy.IconEyedropper,
  'file-badge-plus': fy.IconFileBadgePlus,
  'fire-alt': fy.IconFireAlt,
  folder: fy.IconFolder,
  'folder-badge-check': fy.IconFolderBadgeCheck,
  'folder-fill': fy.IconFolderFill,
  gradient: fy.IconGradient,
  'grid-masonry': fy.IconGridMasonry,
  'grid-masonry-fill': fy.IconGridMasonryFill,
  heart: fy.IconHeart,
  'heart-fill': fy.IconHeartFill,
  home: fy.IconHome,
  'home-fill': fy.IconHomeFill,
  hourglass: fy.IconHourglass,
  'image-solid': fy.IconImageSolid,
  inbox: fy.IconInbox,
  'inbox-fill': fy.IconInboxFill,
  'life-ring': fy.IconLifeRing,
  lock: fy.IconLock,
  'lock-fill': fy.IconLockFill,
  microchip: fy.IconMicrochip,
  microphone: fy.IconMicrophone,
  'microphone-fill': fy.IconMicrophoneFill,
  moon: fy.IconMoon,
  'moon-fill': fy.IconMoonFill,
  pause: fy.IconPause,
  'pause-fill': fy.IconPauseFill,
  'picture-frame': fy.IconPictureFrame,
  play: fy.IconPlay,
  'play-fill': fy.IconPlayFill,
  'progress-task-done': fy.IconProgressTaskDone,
  settings: fy.IconSettings,
  'settings-fill': fy.IconSettingsFill,
  shadow: fy.IconShadow,
  'shadow-inner': fy.IconShadowInner,
  'shield-user-solid': fy.IconShieldUserSolid,
  sparkle: fy.IconSparkle,
  'sparkle-fill': fy.IconSparkleFill,
  star: fy.IconStar,
  'star-fill': fy.IconStarFill,
  stop: fy.IconStop,
  'stop-fill': fy.IconStopFill,
  sun: fy.IconSun,
  'sun-fill': fy.IconSunFill,
  timer: fy.IconTimer,
  'timer-fill': fy.IconTimerFill,
  user: fy.IconUser,
  'user-fill': fy.IconUserFill,
  'video-camera': fy.IconVideoCamera,
  'video-camera-fill': fy.IconVideoCameraFill,
  wand: fy.IconWand,
  watch: fy.IconWatch,
});

// Matching outline and filled artwork, shown in the same order in both grids.
const variantIcons = [
  'error',
  'bolt',
  'bookmark',
  'grid-masonry',
  'video-camera',
  'chart-donut',
  'timer',
  'cookie-bite',
  'crown',
  'cursor',
  'eye',
  'folder',
  'heart',
  'home',
  'inbox',
  'lock',
  'microphone',
  'moon',
  'settings',
  'sparkle',
  'star',
  'sun',
  'user',
  'diamond',
  'play',
  'pause',
  'stop',
  'circle-check',
  'clock',
  'die',
] as const;

const mixedIcons = [
  'appearance',
  'circle-halftone',
  'gradient',
  'shadow',
  'shadow-inner',
  'app-dot',
  'edit-solid',
  'file-badge-plus',
  'folder-badge-check',
  'image-solid',
  'picture-frame',
  'compass',
  'credit-card',
  'browser-solid',
  'calendar-solid',
  // 'cog-wheel',
  'life-ring',
  'calculator',
  'eyedropper',
  'fire-alt',
  'watch',
  'wand',
  // 'alarm-clock',
  'border-width',
  // 'box-taped',
  // 'cash',
  'microchip',
  'shield-user-solid',
  'hourglass',
  'circle-play',
  'circle-pause',
  'circle-stop',
  'clock-solid',
  'progress-task-done',
] as const;

const variants = {
  Outline: variantIcons,
  Filled: variantIcons.map((name) => `${name}-fill` as const),
  Mixed: mixedIcons,
};

export function VariantIconGrid({
  variant,
}: {
  variant: keyof typeof variants;
}) {
  return (
    <ul
      aria-label={`${variant} icons`}
      // oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics from lists styled with list-style: none.
      role="list"
      className="grid aspect-square min-h-26 w-full flex-1 auto-rows-fr grid-cols-5 place-items-center rounded-xl bg-surface p-1 sm:rounded-2xl sm:p-3"
    >
      {variants[variant].map((name) => (
        <li key={name} className="flex min-w-0 items-center justify-center">
          <Icon
            name={name}
            className="size-4 sm:size-6"
            aria-label={name.replaceAll('-', ' ')}
          />
        </li>
      ))}
    </ul>
  );
}

export function IconVariants() {
  return (['Outline', 'Filled', 'Mixed'] as const).map((label) => (
    <IconExampleCard key={label} label={label} className="sm:col-span-2">
      <VariantIconGrid variant={label} />
    </IconExampleCard>
  ));
}
