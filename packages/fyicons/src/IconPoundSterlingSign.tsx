import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPoundSterlingSign = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPoundSterlingSign(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pound-sterling-sign"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 8.5h5m2.5 3a2.283 2.283 0 0 1-2.266 2H4.5c1.25-.5 1-3.75 1-6.25V6C5.524 4.278 6.7 2.5 9 2.5c.991 0 2.108.643 2.605 1.5" />{props.children}</SvgRoot>;
});
export default IconPoundSterlingSign;
