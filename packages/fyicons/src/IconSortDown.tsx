import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSortDown = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSortDown(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sort-down"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 9.5h-3m6-3h-6m11-3h-11m12.001 7-3 3-3-3" /><path stroke="currentColor" strokeLinecap="round" d="M11.499 6.5v6" />{props.children}</SvgRoot>;
});
export default IconSortDown;
