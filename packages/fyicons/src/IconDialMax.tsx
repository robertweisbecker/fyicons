import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDialMax = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDialMax(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="dial-max"><circle cx={8} cy={8.25} r={3.5} stroke="currentColor" /><path stroke="currentColor" strokeLinecap="round" d="M10.475 10.725 8.531 8.78" /><path stroke="currentColor" strokeLinecap="round" strokeWidth={1.5} d="M8 2v.01m4.6 1.895-.008.007m1.913 4.593h-.01m-1.895 4.6-.008-.008m-9.192.008.007-.008M1.495 8.505h.01m1.895-4.6.007.007" />{props.children}</SvgRoot>;
});
export default IconDialMax;
