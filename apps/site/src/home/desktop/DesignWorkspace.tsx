import {
  type ComponentProps,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  IconChevronDownSm,
  IconComponent,
  IconDiamond,
  IconFrame,
  IconListCollapse,
  IconListExpand,
  IconPenTool,
  IconPlay,
  IconPlus,
  IconSearchSimple,
  IconShare,
  IconSidebarLeft,
  IconSidebarRight,
  IconTextTitle,
  IconVectorCurve,
} from 'fyicons';
import { Button } from '@/components/ui/button';
import { DesignRail } from '@/home/desktop/DesignRail';
import { DesignInspector } from '@/home/desktop/DesignInspector';
import { cn } from '@/lib/utils';

function Layers() {
  const [button, setButton] = useState(true);
  const [primary, setPrimary] = useState(true);
  const expanded = button && primary;
  const action = expanded ? 'Collapse all layers' : 'Expand all layers';

  return (
    <div className="p-2">
      <div className="mb-1 flex h-7 items-center justify-between pl-1">
        <h3 className="font-medium">Layers</h3>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={action}
          title={action}
          className="text-muted"
          onClick={() => {
            setButton(!expanded);
            setPrimary(!expanded);
          }}
        >
          {expanded ? <IconListCollapse /> : <IconListExpand />}
        </Button>
      </div>
      <Button
        size="sm"
        variant="unstyled"
        aria-expanded={button}
        onClick={() => setButton(!button)}
        className="w-full justify-start bg-sky-500/15 px-1 text-violet-700 dark:text-violet-300"
      >
        <IconChevronDownSm className={button ? '' : '-rotate-90'} />
        <IconComponent />
        Button
      </Button>
      <div hidden={!button} className="ml-4">
        <Button
          size="sm"
          variant="ghost"
          aria-expanded={primary}
          onClick={() => setPrimary(!primary)}
          className="w-full justify-start px-1 font-normal"
        >
          <IconChevronDownSm className={primary ? '' : '-rotate-90'} />
          <IconDiamond className="text-violet-500" />
          Primary
        </Button>
        <div hidden={!primary}>
          <div className="flex h-7 items-center gap-2 pl-9">
            <IconVectorCurve className="text-muted" />
            Plus
          </div>
          <div className="flex h-7 items-center gap-2 pl-9">
            <IconTextTitle className="text-muted" />
            Create
          </div>
        </div>
      </div>
    </div>
  );
}

type Panel = 'layers' | 'inspector';

export function DesignWorkspace({
  children,
  ...inspector
}: ComponentProps<typeof DesignInspector> & { children: ReactNode }) {
  const editor = useRef<HTMLDivElement>(null);
  const sidebarToggle = useRef<HTMLButtonElement>(null);
  const inspectorToggle = useRef<HTMLButtonElement>(null);
  const [compact, setCompact] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const floating = compact || collapsed;
  const filesOpen = !floating || panel === 'layers';
  const toggleLabel = filesOpen ? 'Hide sidebar' : 'Show sidebar';

  // The demo can resize independently of the page. Keep the desktop preference
  // when crossing into and out of the compact layout.
  useLayoutEffect(() => {
    const element = editor.current;
    if (!element) return undefined;
    let previous = false;
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (!width) return;
      const next = width < 688;
      if (next !== previous) {
        previous = next;
        setCompact(next);
        setPanel(null);
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggleFiles() {
    if (compact) setPanel(filesOpen ? null : 'layers');
    else {
      setCollapsed(!collapsed);
      setPanel(null);
    }
  }

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Escape bubbles from controls in either floating panel to return focus to its toggle.
    <div
      ref={editor}
      role="group"
      aria-label="Design workspace"
      className="@container/editor relative isolate flex min-h-0 flex-1"
      onKeyDown={(event) => {
        if (event.defaultPrevented || event.key !== 'Escape' || !panel) return;
        event.preventDefault();
        setPanel(null);
        (panel === 'layers' ? sidebarToggle : inspectorToggle).current?.focus({
          preventScroll: true,
        });
      }}
    >
      {!floating && <DesignRail />}
      <aside
        aria-label="File and layers"
        className={cn(
          'z-10 shrink-0 overflow-y-auto overscroll-contain bg-surface text-xs',
          floating
            ? 'absolute top-3 left-3 max-h-[calc(100%-1.5rem)] rounded-xl shadow-md ring-1 ring-line'
            : 'border-r border-line',
          filesOpen && 'w-40',
        )}
      >
        <div
          className={cn(
            'sticky top-0 z-1 flex items-center gap-2 bg-surface',
            filesOpen
              ? 'border-b border-line py-2 pr-2 pl-3'
              : 'h-9 pr-1.5 pl-2.5',
          )}
        >
          {!filesOpen && <IconPenTool />}
          <div className="mr-auto">
            <strong className="flex items-center gap-1 font-semibold">
              UI Kit <IconChevronDownSm />
            </strong>
            {filesOpen && <p className="mt-1 text-muted">Drafts</p>}
          </div>
          <Button
            ref={sidebarToggle}
            variant="ghost"
            size="icon-xs"
            aria-label={toggleLabel}
            aria-expanded={filesOpen}
            title={toggleLabel}
            onClick={toggleFiles}
          >
            <IconSidebarLeft />
          </Button>
        </div>
        <div hidden={!filesOpen}>
          <div className="border-b border-line p-2">
            <h3 className="flex h-7 items-center gap-2 px-1 font-medium">
              Pages <IconSearchSimple className="ml-auto text-muted" />
              <IconPlus className="text-muted" />
            </h3>
            <div className="mt-1 flex h-7 items-center gap-2 rounded-md bg-inset px-2">
              <IconFrame />
              Components
            </div>
          </div>
          <Layers />
        </div>
      </aside>
      {floating && (
        <div className="absolute top-3 right-3 z-10 flex h-9 items-center gap-2 rounded-xl bg-surface px-1.5 shadow-md ring-1 ring-line">
          <span className="ml-1 hidden size-5 place-items-center rounded-full bg-violet-500 text-[10px] font-medium text-white @sm/editor:grid">
            R
          </span>
          <IconPlay
            aria-hidden
            className="ml-1 hidden @min-[20rem]/editor:block"
          />
          <span
            aria-hidden
            className="flex h-6 items-center gap-1 rounded-md bg-control-accent px-1.5 text-xs font-medium text-white"
          >
            <IconShare />
            <span className="hidden @sm/editor:inline">Share</span>
          </span>
          <Button
            ref={inspectorToggle}
            size="icon-xs"
            variant="ghost"
            aria-label="Design inspector"
            title="Design inspector"
            aria-expanded={panel === 'inspector'}
            className="aria-expanded:bg-inset"
            onClick={() => setPanel(panel === 'inspector' ? null : 'inspector')}
          >
            <IconSidebarRight />
          </Button>
        </div>
      )}
      <div
        onPointerDownCapture={() => setPanel(null)}
        className={cn(
          '@container/design-canvas relative isolate flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden bg-inset px-2 @2xl/window:px-4',
          floating ? 'pt-12 pb-22' : 'pt-2 pb-28 @2xl/window:pt-4',
        )}
        role="region"
        aria-label="Design canvas"
      >
        {children}
      </div>
      <DesignInspector
        {...inspector}
        className={cn(
          floating &&
            'absolute top-14 right-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-xl border-0 shadow-md ring-1 ring-line',
          floating && panel !== 'inspector' && 'hidden',
        )}
      />
    </div>
  );
}
