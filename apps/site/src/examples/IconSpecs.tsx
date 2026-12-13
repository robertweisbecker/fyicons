import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { Button } from '@/components/ui/button';
import { getIconComponentName } from '@/lib/icon-names';

const colors = ['#7543b7', '#096986', '#a03963', '#80531b', '#08705b'];

type MeasuredIcon = {
  node: SVGSVGElement;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

function measureIcons(content: HTMLElement, layer: HTMLElement) {
  const icons: MeasuredIcon[] = [];
  const exampleViewport = content.querySelector('[data-example-viewport]');
  if (!exampleViewport) return icons;
  const bounds = layer.getBoundingClientRect();
  const viewportBounds = exampleViewport.getBoundingClientRect();
  for (const svg of content.querySelectorAll<SVGSVGElement>('svg.fy-icon')) {
    const rect = svg.getBoundingClientRect();
    if (
      !rect.width ||
      !rect.height ||
      rect.top < viewportBounds.top ||
      rect.bottom > viewportBounds.bottom ||
      ('checkVisibility' in svg &&
        !svg.checkVisibility({
          opacityProperty: true,
          visibilityProperty: true,
        }))
    )
      continue;
    const viewport = svg.closest('[data-slot="scroll-area-viewport"]');
    if (viewport) {
      const clip = viewport.getBoundingClientRect();
      if (rect.left < clip.left || rect.right > clip.right) continue;
    }
    const nameClass = [...svg.classList].find(
      (c) => c.startsWith('fy-') && c !== 'fy-icon',
    );
    if (!nameClass) continue;
    icons.push({
      node: svg,
      name: getIconComponentName(nameClass.slice(3)),
      x: rect.left - bounds.left,
      y: rect.top - bounds.top,
      w: rect.width,
      h: rect.height,
    });
  }
  return icons;
}

export default function IconSpecs({
  content,
}: {
  content: RefObject<HTMLElement | null>;
}) {
  const [active, setActive] = useState<SVGSVGElement | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const mask = useId();
  const [icons, setIcons] = useState<MeasuredIcon[]>([]);
  useLayoutEffect(() => {
    const subject = content.current;
    const overlay = layer.current;
    if (!subject || !overlay) return undefined;
    let frame = 0;
    const assignedIds = new Map<SVGSVGElement, string>();
    const measure = () => {
      frame = 0;
      const measured = measureIcons(subject, overlay);
      for (const { node } of measured) {
        if (!node.id) {
          const id = mask + '-glyph-' + assignedIds.size;
          node.id = id;
          assignedIds.set(node, id);
        }
      }
      setIcons(measured);
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(subject);
    resize.observe(overlay);
    const changes = new MutationObserver(schedule);
    changes.observe(subject, {
      childList: true,
      characterData: true,
      attributes: true,
      subtree: true,
    });
    subject.addEventListener('scroll', schedule, true);
    measure();
    return () => {
      resize.disconnect();
      changes.disconnect();
      cancelAnimationFrame(frame);
      for (const [node, id] of assignedIds)
        if (node.id === id) node.removeAttribute('id');
      subject.removeEventListener('scroll', schedule, true);
    };
  }, [content, mask]);
  const selected = icons.find((icon) => icon.node === active);
  return (
    <div
      ref={layer}
      className="absolute inset-0 z-10 overflow-hidden rounded-[inherit]"
      data-spec-overlay=""
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setActive(null);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setActive(null);
      }}
    >
      <svg
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <mask
            id={mask}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <rect width="100%" height="100%" fill="white" />
            <g style={{ filter: 'brightness(0)' }}>
              {icons.map(({ node, x, y, w, h }, i) => (
                <use
                  key={i}
                  href={'#' + node.id}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                />
              ))}
            </g>
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="var(--spec-veil, var(--canvas))"
          opacity=".63"
          mask={`url(#${mask})`}
        />
      </svg>
      {icons.map(({ node, name, x, y, w, h }, i) => (
        <Button
          variant="unstyled"
          size="unstyled"
          key={i}
          type="button"
          aria-label={name}
          aria-pressed={node === active}
          data-below={y < 80 || undefined}
          onPointerEnter={(e) => {
            if (e.pointerType !== 'touch') setActive(node);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'touch') setActive(null);
          }}
          onFocus={() => setActive(node)}
          onBlur={() => setActive(null)}
          onClick={() => setActive(node)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setActive(null);
          }}
          className="absolute cursor-crosshair rounded-[2px] border border-dashed outline-offset-2 focus-visible:outline-2"
          style={{
            left: x - 1,
            top: y - 1,
            width: w + 2,
            height: h + 2,
            color: colors[i % colors.length],
          }}
        />
      ))}
      {selected && (
        <code
          aria-hidden="true"
          className="pointer-events-none absolute flex h-[22px] items-center rounded px-1.5 font-mono text-[11px] whitespace-nowrap text-white shadow-sm"
          style={{
            backgroundColor: colors[icons.indexOf(selected) % colors.length],
          }}
        >
          {selected.name}
        </code>
      )}
    </div>
  );
}
