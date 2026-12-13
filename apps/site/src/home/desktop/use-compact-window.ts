import { useLayoutEffect, useRef, useState } from 'react';

// Demo windows resize independently of the viewport. Ignore hidden tabs.
export function useCompactWindow() {
  const windowRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  useLayoutEffect(() => {
    const node = windowRef.current;
    if (!node) return undefined;
    const measure = () => {
      if (node.clientWidth) setCompact(node.clientWidth < 512);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { windowRef, compact };
}
