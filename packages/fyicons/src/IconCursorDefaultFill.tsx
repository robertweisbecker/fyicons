import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCursorDefaultFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCursorDefaultFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cursor-default-fill"><path fill="currentColor" stroke="currentColor" strokeLinejoin="round" d="M4.5 12.44v-11l8 7-3.75.75 2.227 3.651a.25.25 0 0 1-.089.347l-1.275.737a.25.25 0 0 1-.35-.107L7.5 10.19z" />{props.children}</SvgRoot>;
});
export default IconCursorDefaultFill;
