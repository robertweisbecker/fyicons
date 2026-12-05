import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrendDown = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrendDown(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="trend-down"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 4.5 6 9l2.5-2.5 6 6" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.5h5v-5" />{props.children}</SvgRoot>;
});
export default IconTrendDown;
