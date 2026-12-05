import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldCheck = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldCheck(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-check"><path fill="currentColor" d="M7.324 1.243a2 2 0 0 1 1.352 0l4.33 1.555A1.5 1.5 0 0 1 14 4.21v3.419a6.5 6.5 0 0 1-2.731 5.297L8.58 14.839l-.136.08a.99.99 0 0 1-.888 0l-.136-.08-2.689-1.914A6.5 6.5 0 0 1 2 7.63V4.21a1.5 1.5 0 0 1 .993-1.411zm1.014.941a1 1 0 0 0-.676 0L3.331 3.74A.5.5 0 0 0 3 4.21v3.42c0 1.78.862 3.45 2.312 4.481L8 14.023l2.688-1.913A5.5 5.5 0 0 0 13 7.63V4.21a.5.5 0 0 0-.331-.47zm1.733 3.059a.5.5 0 0 1 .858.514l-3 5a.5.5 0 0 1-.783.096l-2-2a.5.5 0 0 1 .708-.707L7.4 9.693z" />{props.children}</SvgRoot>;
});
export default IconShieldCheck;
