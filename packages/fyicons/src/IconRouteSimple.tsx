import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconRouteSimple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconRouteSimple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="route-simple"><rect width={4} height={4} x={2.501} y={1.5} stroke="currentColor" rx={2} /><rect width={4} height={4} x={9.5} y={10.5} stroke="currentColor" rx={2} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 5.5c0 .888.588 1.668 1.442 1.912l4.116 1.176A1.99 1.99 0 0 1 11.5 10.5" />{props.children}</SvgRoot>;
});
export default IconRouteSimple;
