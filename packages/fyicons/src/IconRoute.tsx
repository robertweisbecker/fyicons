import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconRoute = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconRoute(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="route"><rect width={4} height={4} x={2.501} y={1.5} stroke="currentColor" rx={2} /><rect width={4} height={4} x={9.5} y={10.5} stroke="currentColor" rx={2} /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M6.5 3.5h3.75a2.25 2.25 0 0 1 0 4.5h-4.5a2.25 2.25 0 0 0 0 4.5H9.5" />{props.children}</SvgRoot>;
});
export default IconRoute;
