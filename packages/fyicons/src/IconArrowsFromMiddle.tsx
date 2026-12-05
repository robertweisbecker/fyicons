import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArrowsFromMiddle = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArrowsFromMiddle(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="arrows-from-middle"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.5 9.5v5M11 12l-2.5 2.5L6 12m2.5-6.5v-5M11 3 8.5.5 6 3" /><path stroke="currentColor" strokeLinecap="round" d="M3.5 7.5h10" />{props.children}</SvgRoot>;
});
export default IconArrowsFromMiddle;
