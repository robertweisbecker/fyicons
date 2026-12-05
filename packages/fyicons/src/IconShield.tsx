import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShield = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShield(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield"><path fill="currentColor" d="M7.325 1.242a2 2 0 0 1 1.351 0l4.331 1.555c.596.214.993.78.994 1.412v3.419a6.5 6.5 0 0 1-2.732 5.297l-2.688 1.913-.136.08c-.28.14-.61.14-.889 0l-.136-.08-2.688-1.913A6.5 6.5 0 0 1 2 7.628V4.209a1.5 1.5 0 0 1 .994-1.412zm1.013.942a1 1 0 0 0-.675 0L3.332 3.738A.5.5 0 0 0 3 4.21v3.419a5.5 5.5 0 0 0 2.312 4.481L8 14.023l2.689-1.914a5.5 5.5 0 0 0 2.312-4.481V4.209a.5.5 0 0 0-.332-.47z" />{props.children}</SvgRoot>;
});
export default IconShield;
