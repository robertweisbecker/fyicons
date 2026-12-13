import { useState } from 'react';
import { Popover } from '@base-ui/react/popover';
import {
  IconArrowsRepost,
  IconBell,
  IconBellSlash,
  IconBird,
  IconBookmark,
  IconBookmarkFill,
  IconCalendarSimpleDays,
  IconChartHistogram,
  IconCheck,
  IconChatRound,
  IconEllipsis,
  IconEmojiMelt,
  IconEnvelope,
  IconHeartAlt,
  IconHeartAltFill,
  IconHomeBirdhouse,
  IconImages,
  IconMapMarkerRound,
  IconPinFill,
  IconPosts,
  IconQuill,
  IconSearch,
  IconShare,
  IconSparkles,
  IconUser,
  IconVerifiedFill,
} from 'fyicons';
import { createIconLookup } from '@/components/icon-lookup';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { createDemoControls } from '@/home/DemoControls';
import { Window } from '@/home/desktop/Window';

const { DemoToggle } = createDemoControls(
  createIconLookup({
    bell: IconBell,
    off: IconBellSlash,
    bookmark: IconBookmark,
    saved: IconBookmarkFill,
  }),
);

const profileTabs = [
  ['Posts', IconPosts],
  ['Replies', IconChatRound],
  ['Highlights', IconSparkles],
  ['Media', IconImages],
] as const;

function PostDetails({ replies = false }: { replies?: boolean }) {
  const label = replies ? 'Reply' : 'Post views';
  return (
    <Popover.Root>
      <Popover.Trigger
        render={<Button size="sm" variant="ghost" />}
        aria-label={label}
        aria-description={replies ? '202 replies' : '242K views'}
        className="rounded-full px-1.5 font-normal hover:text-sky-500 data-popup-open:text-sky-500"
      >
        {replies ? <IconChatRound /> : <IconChartHistogram />}
        <span className="hidden @sm/window:inline">
          {replies ? '202' : '242K'}
        </span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side="top"
          sideOffset={8}
          collisionPadding={12}
          className="z-50"
        >
          <Popover.Popup className="max-w-(--available-width) rounded-xl bg-dialog p-3 text-xs text-ink shadow-lg ring-1 ring-line">
            <Popover.Title className="font-medium">
              {replies ? 'Replying to @dril' : '242K views'}
            </Popover.Title>
            {replies && (
              <textarea
                aria-label="Reply draft"
                placeholder="Post your reply"
                rows={2}
                className="mt-2 block w-52 max-w-full resize-none rounded-lg bg-inset p-2"
              />
            )}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function PinnedPost() {
  return (
    <article className="border-b border-line px-3 pt-2 pb-1 @md/window:px-4">
      <p className="mb-1 ml-10 flex items-center gap-1.5 text-[11px] font-medium text-muted">
        <IconPinFill size={12} />
        Pinned
      </p>
      <div className="flex gap-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-200 text-sky-950">
          <IconEmojiMelt size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-xs text-muted">
            <strong className="text-ink">wint</strong>
            <IconVerifiedFill className="text-sky-500" />
            @dril · Nov 10, 2011 <IconEllipsis className="ml-auto" />
          </p>
          <p className="mt-1 text-[13px] leading-[1.4]">
            “i'm not owned! im not owned!!”, i continue to insist as i slowly
            shrink and transform into a corn cob
          </p>
          <div className="mt-1 -ml-1.5 flex items-center justify-between text-xs text-muted">
            <PostDetails replies />
            <Toggle
              size="sm"
              aria-label="Repost"
              aria-description="32K reposts"
              className="rounded-full px-1.5 hover:text-emerald-600 data-pressed:bg-transparent data-pressed:text-emerald-600 dark:data-pressed:text-emerald-400"
            >
              <IconArrowsRepost />
              <span className="hidden @sm/window:inline">32K</span>
            </Toggle>
            <Toggle
              size="sm"
              aria-label="Like post"
              aria-description="57K likes"
              defaultPressed
              className="rounded-full px-1.5 hover:text-rose-500 data-pressed:bg-transparent data-pressed:text-rose-500"
            >
              <IconHeartAlt className="group-data-pressed/toggle:hidden" />
              <IconHeartAltFill className="hidden group-data-pressed/toggle:block" />
              57K
            </Toggle>
            <PostDetails />
            <span className="flex items-center gap-1.5">
              <DemoToggle
                label="Bookmark post"
                icon="bookmark"
                activeIcon="saved"
                size="icon-sm"
                className="rounded-full data-pressed:bg-transparent data-pressed:text-sky-500"
              />
              <IconShare />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function SocialApp() {
  const [following, setFollowing] = useState(true);
  const [view, setView] = useState(['Posts']);
  return (
    <Window
      title={
        <>
          <IconBird />
          Bird App
        </>
      }
    >
      <div className="[container-type:size] mx-auto flex min-h-0 w-full max-w-3xl flex-1">
        <aside
          aria-label="Bird navigation"
          className="hidden w-15 shrink-0 flex-col items-center gap-4 overflow-y-auto overscroll-contain py-3 @md/window:flex"
        >
          <IconBird className="text-sky-500" size={20} />
          <IconHomeBirdhouse />
          <IconSearch />
          <IconBell />
          <IconEnvelope />
          <IconBookmark />
          <IconUser />
          <IconEllipsis />
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-surface">
            <IconQuill />
          </span>
        </aside>
        <section
          aria-label="Profile"
          className="min-w-0 flex-1 overflow-y-auto overscroll-contain border-line @md/window:border-l @3xl/window:border-r"
        >
          <div className="h-[clamp(2.75rem,calc(36cqh-3.75rem),7.5rem)] bg-linear-to-tr from-sky-200 via-sky-100 to-blue-200 dark:from-sky-950 dark:via-sky-900 dark:to-blue-900" />
          <div className="px-3 @md/window:px-4">
            <div className="flex h-10 items-center gap-2">
              <span className="-mt-8 mr-auto grid size-15 place-items-center rounded-full bg-sky-200 text-sky-950 ring-3 ring-surface">
                <IconEmojiMelt size={32} />
              </span>
              <span className="hidden size-7 place-items-center rounded-full border border-border @sm/window:grid">
                <IconEllipsis />
              </span>
              <span className="hidden size-7 place-items-center rounded-full border border-border @sm/window:grid">
                <IconEnvelope />
              </span>
              <DemoToggle
                icon="bell"
                activeIcon="off"
                label="Mute notifications"
                size="icon-sm"
                className="rounded-full border border-border"
              />
              <Button
                size="sm"
                variant={following ? 'outline' : 'default'}
                aria-pressed={following}
                className="rounded-full px-3"
                onClick={() => setFollowing(!following)}
              >
                {following && <IconCheck />}
                {following ? 'Following' : 'Follow'}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <div className="mr-auto @lg/window:w-full">
                <strong className="flex items-center gap-1 text-base text-ink">
                  wint <IconVerifiedFill className="text-sky-500" />
                </strong>
                @dril
              </div>
              <span className="hidden items-center gap-1 @lg/window:flex">
                <IconMapMarkerRound />
                LA
              </span>
              <span className="hidden items-center gap-1 @xl/window:flex">
                <IconCalendarSimpleDays />
                Joined September 2008
              </span>
              <span>
                <b className="text-ink">408</b> Following
              </span>
              <span>
                <b className="text-ink">1.6M</b> Followers
              </span>
            </div>
          </div>
          <ToggleGroup
            aria-label="Profile view"
            value={view}
            onValueChange={(v) => {
              if (v.length) setView(v);
            }}
            className="mt-1 gap-0 border-b border-line"
          >
            {profileTabs.map(([label, Icon]) => (
              <Toggle
                key={label}
                variant="unstyled"
                size="unstyled"
                value={label}
                className="group h-11 min-w-0 flex-1 text-xs text-muted hover:bg-hover data-pressed:font-semibold data-pressed:text-ink @sm/window:h-9"
              >
                <span className="relative flex h-full flex-col items-center justify-center gap-0.5 group-data-pressed:after:absolute group-data-pressed:after:inset-x-0 group-data-pressed:after:bottom-0 group-data-pressed:after:h-[3px] group-data-pressed:after:rounded-full group-data-pressed:after:bg-sky-500 @sm/window:flex-row @sm/window:gap-1.5">
                  <Icon />
                  {label}
                </span>
              </Toggle>
            ))}
          </ToggleGroup>
          <div hidden={view[0] !== 'Posts' && view[0] !== 'Highlights'}>
            <PinnedPost />
          </div>
          {(view[0] === 'Replies' || view[0] === 'Media') && (
            <p className="flex items-center justify-center gap-2 py-9 text-xs text-muted">
              {view[0] === 'Media' ? <IconImages /> : <IconChatRound />}No{' '}
              {view[0].toLowerCase()} to show
            </p>
          )}
        </section>
      </div>
    </Window>
  );
}
