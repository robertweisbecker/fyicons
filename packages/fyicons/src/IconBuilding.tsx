import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBuilding = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBuilding(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="building"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 14.5h-1m0 0V3.25a1.75 1.75 0 0 0-1.75-1.75h-5.5A1.75 1.75 0 0 0 3.5 3.25V14.5m9 0h-9m0 0h-1" /><rect width={1} height={2} x={6} y={4} fill="currentColor" rx={0.25} /><rect width={1} height={2} x={6} y={7} fill="currentColor" rx={0.25} /><rect width={1} height={2} x={9} y={4} fill="currentColor" rx={0.25} /><rect width={1} height={2} x={9} y={7} fill="currentColor" rx={0.25} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.5 14v-2a1.5 1.5 0 0 1 3 0v2" />{props.children}</SvgRoot>;
});
export default IconBuilding;
