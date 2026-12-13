'use client';

import {
  lazy,
  Suspense,
  useId,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { Player, Chat, ControlCenter } from '@/examples/Media';
import { Sidebar, Editor, Files, Table } from '@/examples/Workspace';
import { AssetMenu } from '@/examples/AssetMenu';
import { Feedback, Uploads, Notifications, Tasks } from '@/examples/Activity';
import { OrderTracking } from '@/examples/OrderTracking';
import { Weather } from '@/examples/Weather';
import { Keypad } from '@/examples/keycaps/Keypad';

const IconSpecs = lazy(() => import('@/examples/IconSpecs'));

type Example = {
  title: string;
  /** Full-bleed tiles place the heading themselves. */
  Content: ComponentType<{ heading?: ReactNode }>;
  dot: string;
  field?: string;
  span?: 'wide' | 'tall';
  /** `inset` frames the content; `start` aligns it to the top. */
  surface?: 'inset' | 'fullBleed' | 'start';
};

const examples: Example[] = [
  {
    title: 'Player',
    Content: Player,
    span: 'wide',
    field: 'bg-[#34294f] font-system text-white [--spec-veil:#34294f]',
    dot: 'bg-pink-300',
  },
  { title: 'Sidebar', Content: Sidebar, span: 'tall', dot: 'bg-sky-500' },
  {
    title: 'Context menu',
    Content: AssetMenu,
    span: 'tall',
    field: 'bg-[#f6cfac] text-[#412a22]',
    dot: 'bg-orange-600',
  },
  {
    title: 'Editor',
    Content: Editor,
    span: 'wide',
    field: 'bg-[#f3de9f] text-[#483818]',
    surface: 'inset',
    dot: 'bg-amber-600',
  },
  {
    title: 'Chat',
    Content: Chat,
    span: 'tall',
    field: 'bg-[#d8cdee] text-[#3d2b56]',
    surface: 'inset',
    dot: 'bg-violet-600',
  },
  {
    title: 'Files',
    Content: Files,
    span: 'tall',
    surface: 'start',
    dot: 'bg-amber-500',
  },
  {
    title: 'Control center',
    Content: ControlCenter,
    span: 'wide',
    field: 'bg-[#b8d9c4] text-[#163f2c]',
    surface: 'inset',
    dot: 'bg-emerald-700',
  },
  {
    title: 'Commands',
    Content: Keypad,
    span: 'wide',
    surface: 'fullBleed',
    dot: 'bg-[#f28b51]',
  },
  { title: 'Uploads', Content: Uploads, dot: 'bg-sky-500' },
  { title: 'Feedback', Content: Feedback, dot: 'bg-rose-600' },
  { title: 'Tasks', Content: Tasks, span: 'wide', dot: 'bg-violet-500' },
  {
    title: 'Notifications',
    Content: Notifications,
    span: 'wide',
    field: 'bg-[#bcdce5] text-[#244752]',
    surface: 'inset',
    dot: 'bg-cyan-700',
  },
  {
    title: 'Monthly bills',
    Content: Table,
    span: 'wide',
    dot: 'bg-green-500',
  },
  {
    title: 'Order tracking',
    Content: OrderTracking,
    field: 'bg-[#d6e7c3] text-[#2f4623]',
    dot: 'bg-lime-700',
    surface: 'inset',
  },
  {
    title: 'Weather',
    Content: Weather,
    surface: 'fullBleed',
    dot: 'bg-sky-500',
  },
];

function ExampleTile({
  title,
  Content,
  span,
  field,
  dot,
  surface,
  showSpecs,
  active,
  onInspect,
}: Example & {
  showSpecs: boolean;
  active: SVGSVGElement | null;
  onInspect: (icon: SVGSVGElement | null) => void;
}) {
  const content = useRef<HTMLDivElement>(null);
  const fullBleed = surface === 'fullBleed';
  const heading = (
    <h2 className="flex shrink-0 items-center gap-2 text-sm font-semibold">
      <span className={cn('size-2 rounded-xs', dot)} aria-hidden />
      {title}
    </h2>
  );
  return (
    <article
      aria-label={title}
      className={cn(
        'relative row-span-2 flex min-h-0 min-w-0 flex-col rounded-2xl shadow-xs ring-1 ring-ink/8',
        field ?? 'bg-surface text-ink',
        span === 'wide' && 'sm:col-span-2',
        span === 'tall' && 'row-span-3',
      )}
    >
      <div
        ref={content}
        inert={showSpecs}
        className={cn(
          'flex min-h-0 flex-1 flex-col',
          !fullBleed && 'gap-4 p-4 sm:p-5',
        )}
      >
        {!fullBleed && heading}
        <div
          data-example-viewport=""
          className={cn(
            fullBleed
              ? 'flex min-h-0 flex-1'
              : 'my-auto min-h-0 min-w-0 overflow-y-auto',
            surface === 'inset' &&
              'rounded-xl bg-surface p-3.5 text-ink shadow-sm sm:p-4',
            surface === 'start' && 'my-0',
          )}
        >
          <Content heading={fullBleed ? heading : undefined} />
        </div>
      </div>
      {showSpecs && (
        <Suspense fallback={null}>
          <IconSpecs content={content} active={active} onInspect={onInspect} />
        </Suspense>
      )}
    </article>
  );
}

export default function FyiconsBento() {
  const [showSpecs, setShowSpecs] = useState(false);
  const [active, setActive] = useState<SVGSVGElement | null>(null);
  const inspectId = useId();
  return (
    <section
      aria-label="Examples"
      className="mx-auto max-w-320 px-4 py-5 sm:px-6 sm:py-8 lg:px-8"
    >
      <header className="mb-3 flex justify-end">
        <label
          htmlFor={inspectId}
          className="inline-flex items-center gap-2 text-sm font-medium"
        >
          <Switch
            id={inspectId}
            checked={showSpecs}
            aria-label="Inspect"
            onCheckedChange={(checked) => {
              setActive(null);
              setShowSpecs(checked);
            }}
          />
          Inspect
        </label>
      </header>
      <div className="grid grid-flow-row-dense auto-rows-44 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {examples.map((example) => (
          <ExampleTile
            key={example.title}
            {...example}
            showSpecs={showSpecs}
            active={active}
            onInspect={setActive}
          />
        ))}
      </div>
    </section>
  );
}
