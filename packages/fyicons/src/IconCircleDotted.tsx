import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleDotted = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleDotted(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-dotted"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 1.5h.01m2.478.493.009.004M12.598 3.4l.007.007m1.403 2.101.004.01m.493 2.477v.01m-.493 2.478-.004.01m-1.403 2.1-.008.007m-2.1 1.403-.01.004M8.01 14.5H8m-2.478-.493-.01-.004m-2.1-1.403-.007-.008m-1.404-2.1-.003-.01m-.493-2.477v-.01m.493-2.478L2 5.507m1.405-2.1.007-.007m2.101-1.403.009-.004" />{props.children}</SvgRoot>;
});
export default IconCircleDotted;
