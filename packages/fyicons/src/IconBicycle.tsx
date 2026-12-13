import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBicycle = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBicycle(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bicycle"><circle cx={13} cy={10} r={2.5} stroke="currentColor" /><circle cx={3} cy={10} r={2.5} stroke="currentColor" /><path stroke="currentColor" strokeLinecap="round" d="M6.5 5.5h-2m8-2h-2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11 6.5c-1.5.5-2.5 2-2.5 4-2.541.142-6-1-6-1" /><path stroke="currentColor" strokeLinecap="round" d="m5.5 5.5 3 5m4-1-2-6" />{props.children}</SvgRoot>;
});
export default IconBicycle;
