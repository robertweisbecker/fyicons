'use client';

import { Fragment, useState } from 'react';
import { Separator } from '@base-ui/react/separator';
import {
  IconSwitchOn,
  IconSwitchOff,
  IconPanelLeftClosed,
  IconPanelLeft,
  IconVolumeHighFill,
  IconAudioDescriptionFill,
  IconAudioDescription,
  IconFullscreenExit,
  IconFullscreen,
  IconHeart,
  IconHeartFill,
  IconStar,
  IconStarFill,
  IconPlayFill,
  IconPauseFill,
  IconVolumeX,
  IconClosedCaptions,
  IconClosedCaptionsFill,
  IconPictureInPictureEnter,
  IconPictureInPictureExit,
} from 'fyicons';

import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { Slider, SliderControl } from '@/components/ui/slider';
import { DocsFrame } from '@/components/docs/DocsExample';
import { levelSteps } from '@/lib/icon-progress';

export function ToggleStateExample() {
  const [liked, setLiked] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [switched, setSwitched] = useState(false);
  const [open, setOpen] = useState(false);
  const Heart = liked ? IconHeartFill : IconHeart;
  const Star = favorite ? IconStarFill : IconStar;
  const Sidebar = open ? IconPanelLeft : IconPanelLeftClosed;

  return (
    <DocsFrame
      aria-label="Like and favorite examples"
      className="flex flex-wrap justify-center gap-3"
    >
      <Toggle
        variant="outline"
        pressed={liked}
        onPressedChange={setLiked}
        className="touch-manipulation"
      >
        <Heart
          data-icon="inline-start"
          className="in-data-pressed:text-[light-dark(#ef4444,#f87171)]"
        />
        Like
      </Toggle>
      <Toggle
        variant="outline"
        pressed={favorite}
        onPressedChange={setFavorite}
        className="touch-manipulation"
      >
        <Star
          data-icon="inline-start"
          className="in-data-pressed:text-[light-dark(#f59e0b,#fbbf24)]"
        />
        Favorite
      </Toggle>

      <Toggle
        variant="outline"
        pressed={switched}
        onPressedChange={setSwitched}
        className="inline-flex justify-between"
      >
        Enable
        {switched ? (
          <IconSwitchOn
            className="text-[light-dark(#16a34a,#4ade80)]"
            size={16}
          />
        ) : (
          <IconSwitchOff size={16} />
        )}
      </Toggle>
      <Toggle
        variant="outline"
        pressed={open}
        onPressedChange={setOpen}
        className="touch-manipulation"
      >
        <Sidebar />
        Sidebar
      </Toggle>
    </DocsFrame>
  );
}

const mediaToggles = [
  {
    key: 'captions',
    label: 'Closed captions',
    off: IconClosedCaptions,
    on: IconClosedCaptionsFill,
  },
  {
    key: 'audioDescriptions',
    label: 'Audio descriptions',
    off: IconAudioDescription,
    on: IconAudioDescriptionFill,
  },
  {
    key: 'pictureInPicture',
    label: 'Picture in picture',
    off: IconPictureInPictureEnter,
    on: IconPictureInPictureExit,
  },
  {
    key: 'fullscreen',
    label: 'Fullscreen',
    off: IconFullscreen,
    on: IconFullscreenExit,
  },
] as const;

type MediaToggle = (typeof mediaToggles)[number]['key'];

export function MediaStateExample() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(true);
  const [pressed, setPressed] = useState<Record<MediaToggle, boolean>>({
    captions: false,
    audioDescriptions: false,
    pictureInPicture: false,
    fullscreen: false,
  });
  const Playback = playing ? IconPauseFill : IconPlayFill;
  const Volume = volume ? IconVolumeHighFill : IconVolumeX;

  return (
    <DocsFrame aria-label="Video control bar example" className="p-2 sm:p-4">
      <div className="mx-auto flex w-fit items-center gap-1 rounded-lg bg-dialog p-1 shadow-sm ring ring-line">
        <Button
          variant="ghost"
          size="icon"
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={() => setPlaying((current) => !current)}
          className="touch-manipulation"
        >
          <Playback />
        </Button>
        <Toggle
          size="icon"
          pressed={volume}
          variant="text"
          onPressedChange={setVolume}
          aria-label="Toggle volume"
          className="touch-manipulation"
        >
          <Volume />
        </Toggle>
        <span className="px-1 text-xs whitespace-nowrap tabular-nums">
          0:42<span> / 3:18</span>
        </span>
        {mediaToggles.map(({ key, label, off: Off, on: On }) => (
          <Toggle
            key={key}
            size="icon"
            pressed={pressed[key]}
            onPressedChange={(next) =>
              setPressed((current) => ({ ...current, [key]: next }))
            }
            aria-label={label}
            className="touch-manipulation"
          >
            {pressed[key] ? <On /> : <Off />}
          </Toggle>
        ))}
      </div>
    </DocsFrame>
  );
}

export function LevelStateExample() {
  const [level, setLevel] = useState(50);
  const currentStep =
    levelSteps.find(({ value }) => value === level) ?? levelSteps[0];
  const previews = Object.entries(currentStep.icons).map(([name, Icon]) => {
    const description = name
      .replace(/^Icon/, '')
      .replace(/([a-z])([A-Z0-9])/g, '$1 $2');
    return { name, Icon, description };
  });

  return (
    <DocsFrame
      aria-label="Meters and progress example"
      className="overflow-hidden p-0 sm:p-0"
    >
      <div className="p-5 sm:p-8">
        <div className="mx-auto grid max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-x-3 gap-y-6">
          {previews.map(({ name, Icon, description }) => (
            <figure
              key={name}
              className="m-0 flex min-w-0 flex-col items-center gap-3"
            >
              <Icon size={32} aria-label={description} />
              <figcaption className="min-h-8 max-w-full text-center text-xs wrap-anywhere text-muted">
                {name.split(/(?=[A-Z])/).map((word, index) => (
                  <Fragment key={index}>
                    {index > 0 && <wbr />}
                    {word}
                  </Fragment>
                ))}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Separator className="h-px w-full bg-line" />
      <div className="bg-inset p-5 sm:px-8 sm:py-6">
        <Slider.Root
          className="mx-auto w-full max-w-sm"
          value={level}
          onValueChange={setLevel}
          min={0}
          max={100}
          step={25}
          largeStep={50}
          thumbAlignment="edge"
        >
          <div className="mb-2 flex items-center justify-between gap-4 text-xs">
            <Slider.Label>Level</Slider.Label>
            <Slider.Value className="text-muted tabular-nums">
              {([value]) => `${value}%`}
            </Slider.Value>
          </div>
          <SliderControl
            getAriaValueText={(formatted) =>
              `${formatted} percent; ${previews.map(({ description }) => description).join('; ')}`
            }
          />
        </Slider.Root>
      </div>
    </DocsFrame>
  );
}
