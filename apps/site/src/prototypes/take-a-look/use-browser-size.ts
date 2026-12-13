import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

type Size = { width: number; height: number };
type Axis = keyof Size;
type Edge = 'left' | 'right' | 'bottom' | 'top' | 'corner';

const minimum = { width: 284, height: 372 };

function fit(size: Size, available: Size) {
  return {
    width: Math.min(
      available.width,
      Math.max(minimum.width, Math.round(size.width)),
    ),
    height: Math.min(
      available.height,
      Math.max(minimum.height, Math.round(size.height)),
    ),
  };
}

export function useBrowserSize() {
  const bounds = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState<Size>({ width: 0, height: 0 });
  const [custom, setCustom] = useState<Size>();
  const [maximized, setMaximized] = useState(false);
  const drag = useRef<{ id: number; x: number; y: number; start: Size } | null>(
    null,
  );

  useLayoutEffect(() => {
    const area = bounds.current;
    if (!area) return;
    const measure = () =>
      setAvailable({ width: area.clientWidth, height: area.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  const initial = {
    width: available.width < 540 ? available.width : available.width * 0.9,
    height: available.height - (available.height > 500 ? 64 : 40),
  };
  const size = maximized ? available : fit(custom ?? initial, available);

  function resize(next: Size) {
    setMaximized(false);
    setCustom(fit(next, available));
  }

  function pointer(edge: Edge) {
    return {
      onPointerDown(event: PointerEvent<HTMLElement>) {
        if (event.button !== 0 || !event.isPrimary || drag.current) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          start: size,
        };
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        const session = drag.current;
        if (session?.id !== event.pointerId) return;
        // The frame stays centered. The opposite edge mirrors the dragged edge.
        const dx = 2 * (event.clientX - session.x);
        const dy = 2 * (event.clientY - session.y);
        const next = { ...session.start };
        if (edge === 'left') next.width -= dx;
        if (edge === 'right' || edge === 'corner') next.width += dx;
        if (edge === 'top') next.height -= dy;
        if (edge === 'bottom' || edge === 'corner') next.height += dy;
        resize(next);
      },
      onLostPointerCapture(event: PointerEvent<HTMLElement>) {
        if (drag.current?.id === event.pointerId) drag.current = null;
      },
    };
  }

  function separator(axis: Axis) {
    const horizontal = axis === 'width';
    const min = Math.min(minimum[axis], available[axis]);
    return {
      role: 'separator',
      tabIndex: 0,
      'aria-label': `Resize browser ${axis}`,
      'aria-orientation': horizontal
        ? ('vertical' as const)
        : ('horizontal' as const),
      'aria-valuemin': min,
      'aria-valuemax': available[axis],
      'aria-valuenow': size[axis],
      'aria-valuetext': `${size[axis]} pixels`,
      onKeyDown(event: KeyboardEvent<HTMLElement>) {
        const step = event.shiftKey ? 48 : 8;
        const key = event.key;
        let value = size[axis];
        if (key === 'Home') value = min;
        else if (key === 'End') value = available[axis];
        else if (key === (horizontal ? 'ArrowLeft' : 'ArrowUp')) value -= step;
        else if (key === (horizontal ? 'ArrowRight' : 'ArrowDown'))
          value += step;
        else return;
        event.preventDefault();
        resize({ ...size, [axis]: value });
      },
    };
  }

  return {
    bounds,
    size,
    pointer,
    separator,
    maximized,
    toggleMaximized: () => setMaximized((value) => !value),
  };
}
