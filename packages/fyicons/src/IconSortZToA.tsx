import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSortZToA = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSortZToA(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sort-z-to-a"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 9.25h3l-3 4h3M2.25 6.5l1.44-3.91a.33.33 0 0 1 .62 0L5.75 6.5m-.5-1h-2.5" /><path stroke="currentColor" strokeLinecap="round" d="M11.499 2.5v10" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m14.499 5.5-3-3-2.999 3" />{props.children}</SvgRoot>;
});
export default IconSortZToA;
