import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldKeyhole = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldKeyhole(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-keyhole"><path fill="currentColor" d="M7.325 1.243a2 2 0 0 1 1.351 0l4.331 1.554c.596.214.993.78.994 1.412v3.42a6.5 6.5 0 0 1-2.732 5.296l-2.688 1.913-.136.081a1 1 0 0 1-.889 0l-.136-.08-2.688-1.914A6.5 6.5 0 0 1 2 7.628V4.21a1.5 1.5 0 0 1 .994-1.412zm1.013.941a1 1 0 0 0-.675 0L3.332 3.74A.5.5 0 0 0 3 4.21v3.42c0 1.779.862 3.45 2.312 4.48L8 14.024l2.689-1.913a5.5 5.5 0 0 0 2.312-4.482V4.21a.5.5 0 0 0-.332-.47zM8 5.5a1.5 1.5 0 0 1 .648 2.851l.345 2.067a.5.5 0 0 1-.493.583h-1a.502.502 0 0 1-.494-.582L7.35 8.35A1.5 1.5 0 0 1 8 5.501" />{props.children}</SvgRoot>;
});
export default IconShieldKeyhole;
