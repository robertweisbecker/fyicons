import { useId, type ReactNode } from 'react';
import {
  IconRays,
  IconSun,
  IconSpinner,
  IconLoader,
  IconGitMerge,
  IconCircle,
  IconCheck,
  IconCircleFill,
  IconStarFill,
} from 'fyicons';
import {
  FyiProvider,
  IconBookmark,
  IconFolder,
  IconHome,
} from 'fyicons/client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DocsExample, DocsFrame } from '@/components/docs/DocsExample';

const colors = [
  { label: 'Inherited', value: undefined },
  { label: 'Blue', value: 'light-dark(#2563eb, #60a5fa)' },
  { label: 'Green', value: 'light-dark(#16a34a, #4ade80)' },
  { label: 'Violet', value: 'light-dark(#8b5cf6, #a78bfa)' },
];

export function CompositionExample() {
  return (
    <DocsExample aria-label="Check icon nested inside a circle icon">
      <IconCircle size={32} aria-label="Complete">
        <IconCheck x={4} y={4} size={8} />
      </IconCircle>
    </DocsExample>
  );
}

function StarCutoutIcon() {
  const maskId = useId();

  return (
    <svg
      width={48}
      height={48}
      viewBox="0 0 16 16"
      role="img"
      aria-label="Star cut out of a circle"
    >
      <defs>
        <mask id={maskId} style={{ maskType: 'luminance' }}>
          <rect width={16} height={16} fill="white" />
          <IconStarFill size={8} x={4} y={4} color="black" />
        </mask>
      </defs>
      <IconCircleFill size={16} mask={`url(#${maskId})`} />
    </svg>
  );
}

export function MaskCompositionExample() {
  return (
    <DocsExample aria-label="Star cutouts on two backgrounds" className="gap-4">
      <div className="flex size-20 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200">
        <StarCutoutIcon />
      </div>
      <div className="flex size-20 items-center justify-center rounded-lg bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200">
        <StarCutoutIcon />
      </div>
    </DocsExample>
  );
}

export function LightButtonExample() {
  return (
    <DocsExample aria-label="Customized React icon example">
      <Button variant="outline" size="icon" aria-label="Switch to light mode">
        <IconSun size={24} color="light-dark(#2563eb, #60a5fa)" />
      </Button>
    </DocsExample>
  );
}

export function ClassNameExample() {
  return (
    <DocsExample aria-label="Icon styled with a CSS class">
      <IconSun
        size={32}
        className="text-[light-dark(#3b82f6,#60a5fa)]"
        aria-label="Sun"
      />
    </DocsExample>
  );
}

export function DecorativeIconExample() {
  return (
    <DocsExample aria-label="Decorative icon with visible text">
      <span className="flex items-center gap-2">
        <IconSun /> Light mode
      </span>
    </DocsExample>
  );
}

export function StandaloneIconExample() {
  return (
    <DocsExample aria-label="Standalone status icon">
      <IconGitMerge size={32} aria-label="Status: Merged" />
    </DocsExample>
  );
}

export function IconButtonExample() {
  return (
    <DocsExample aria-label="Accessible icon button">
      <Button variant="outline" size="icon" aria-label="Switch to light mode">
        <IconSun />
      </Button>
    </DocsExample>
  );
}

export function ExternalLabelExample() {
  return (
    <DocsExample aria-label="Icon with an external label">
      <span className="flex items-center gap-2">
        <span id="light-mode-label-example">Light mode</span>
        <IconSun
          aria-labelledby="light-mode-label-example"
          role="img"
          aria-hidden={false}
        />
      </span>
    </DocsExample>
  );
}

export function ProviderExample() {
  return (
    <DocsFrame aria-label="Shared icon defaults example">
      <FyiProvider
        size={20}
        className="nav-icon"
        color="light-dark(#dc2626, #f87171)"
      >
        <div className="mx-auto flex w-fit flex-col gap-4">
          <div className="flex items-center gap-2">
            <IconHome /> Home
            <Badge size="sm">20px</Badge>
          </div>
          <div className="flex items-center gap-2">
            <IconFolder /> All files
            <Badge size="sm">20px</Badge>
          </div>
          <div className="flex items-center gap-2">
            <IconBookmark size={16} /> Saved files
            <Badge size="sm">16px</Badge>
          </div>
        </div>
      </FyiProvider>
    </DocsFrame>
  );
}

function LabeledGrid({
  label,
  items,
}: {
  label: string;
  items: { key: string; icon: ReactNode; caption: string }[];
}) {
  return (
    <DocsFrame aria-label={label}>
      <div className="mx-auto grid max-w-md grid-cols-4 gap-2">
        {items.map(({ key, icon, caption }) => (
          <div key={key} className="flex flex-col items-center gap-2">
            <div className="flex h-16 items-center justify-center">{icon}</div>
            <span className="text-xs text-muted tabular-nums">{caption}</span>
          </div>
        ))}
      </div>
    </DocsFrame>
  );
}

export function SizeExamples() {
  return (
    <LabeledGrid
      label="Icon sizes"
      items={[16, 24, 32, 48].map((size) => ({
        key: String(size),
        icon: <IconSun size={size} aria-label={`Sun at ${size} pixels`} />,
        caption: `${size}px`,
      }))}
    />
  );
}

export function InlineSizeExample() {
  return (
    <DocsFrame aria-label="Icons inline with text">
      <div className="mx-auto flex max-w-md flex-col gap-5">
        {['text-sm', 'text-xl', 'text-3xl'].map((textSize) => (
          <span key={textSize} className={textSize}>
            Good morning <IconSun size="1em" className="inline-block" />
          </span>
        ))}
      </div>
    </DocsFrame>
  );
}

export function ColorExamples() {
  return (
    <LabeledGrid
      label="Icon colors"
      items={colors.map(({ label, value }) => ({
        key: label,
        icon: <IconSun size={24} color={value} aria-label={`${label} color`} />,
        caption: label,
      }))}
    />
  );
}

const loaders = [
  {
    Icon: IconSpinner,
    name: 'IconSpinner',
    label: 'Spinner',
    className: 'animate-spin [animation-timing-function:steps(10)]',
  },
  {
    Icon: IconLoader,
    name: 'IconLoader',
    label: 'Loader',
    className: 'animate-spin',
  },
  {
    Icon: IconRays,
    name: 'IconRays',
    label: 'Rays',
    className: 'animate-spin',
  },
];

export function LoadingExamples() {
  return (
    <DocsFrame aria-label="Loading icon examples">
      <div className="mx-auto grid max-w-sm grid-cols-3 gap-6">
        {loaders.map(({ Icon, name, label, className }) => (
          <figure key={name} className="m-0 flex flex-col items-center gap-3">
            <div className="flex size-16 items-center justify-center">
              <Icon
                size={32}
                aria-label={`${label} loading indicator`}
                className={`${className} motion-reduce:animate-none`}
              />
            </div>
            <figcaption className="text-xs text-muted">{name}</figcaption>
          </figure>
        ))}
      </div>
    </DocsFrame>
  );
}
