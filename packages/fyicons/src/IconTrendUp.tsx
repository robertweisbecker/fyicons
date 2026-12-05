import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrendUp = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrendUp(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="trend-up"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 11.5 6 7l2.5 2.5 6-6" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 3.5h5v5" />{props.children}</SvgRoot>;
});
export default IconTrendUp;
