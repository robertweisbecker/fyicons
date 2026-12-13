import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShapesOverlap = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShapesOverlap(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shapes-overlap"><rect width={7} height={7} x={6.5} y={6.5} stroke="currentColor" rx={1} /><path stroke="currentColor" d="M6.5 10.5a4 4 0 1 1 4-4" />{props.children}</SvgRoot>;
});
export default IconShapesOverlap;
