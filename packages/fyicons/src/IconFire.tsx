import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFire = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFire(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fire"><path stroke="currentColor" strokeLinejoin="round" d="m9.5 5.5 2-2 1.706 4.69a4.89 4.89 0 0 1-3.743 6.484c.186-.466.287-.967.287-1.483v-.18a4 4 0 0 0-.723-2.294L8 9.25l-1.027 1.467a4 4 0 0 0-.723 2.294v.18c0 .505.097.998.275 1.455a5.045 5.045 0 0 1-3.83-6.326L3.5 5.5l2 1a4.18 4.18 0 0 1 1.852-4.262L8.5 1.5z" />{props.children}</SvgRoot>;
});
export default IconFire;
