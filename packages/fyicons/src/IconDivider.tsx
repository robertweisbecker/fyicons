import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDivider = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDivider(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="divider"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 8h11m0-2.5V4A1.5 1.5 0 0 0 12 2.5H4A1.5 1.5 0 0 0 2.5 4v1.5m0 5V12A1.5 1.5 0 0 0 4 13.5h8a1.5 1.5 0 0 0 1.5-1.5v-1.5" />{props.children}</SvgRoot>;
});
export default IconDivider;
