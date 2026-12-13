import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber6 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber6(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-6"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m.347 3.024a.5.5 0 0 1 .482.853l-.083.059-.009.004-.05.032a4 4 0 0 0-1.075 1.093q.247-.063.513-.065A2.125 2.125 0 1 1 6 9.125v-.006a4.7 4.7 0 0 1 1.117-3.063 5 5 0 0 1 1.024-.921l.101-.064.007-.004.003-.002h.002zM8.125 8a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25" />{props.children}</SvgRoot>;
});
export default IconCircleNumber6;
