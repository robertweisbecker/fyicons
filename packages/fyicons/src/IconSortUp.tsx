import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSortUp = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSortUp(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sort-up"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 9.5v-7m1 10h-10m6-3h-6m3-3h-3m11.999-1-3-3-2.999 3" />{props.children}</SvgRoot>;
});
export default IconSortUp;
