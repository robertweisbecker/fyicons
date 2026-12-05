import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChevronsLeft = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChevronsLeft(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chevrons-left"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.5 3 8l4.5 4.5m5-9L8 8l4.5 4.5" />{props.children}</SvgRoot>;
});
export default IconChevronsLeft;
