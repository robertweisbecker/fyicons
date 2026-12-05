import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEyedropper = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEyedropper(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="eyedropper"><path fill="currentColor" d="M9.015 3.075a2.82 2.82 0 0 1 4.339-.428l.113.12a2.82 2.82 0 0 1-.408 4.122l-.135.096-1.942 1.292.37.37.083.091a1.207 1.207 0 0 1-1.698 1.699l-.091-.083-.681-.681-4.944 4.048a1.238 1.238 0 0 1-1.742-1.741l4.046-4.947-.68-.68a1.207 1.207 0 0 1 1.709-1.706l.367.367zm-5.961 9.539a.237.237 0 0 0 .183.386.24.24 0 0 0 .15-.053l4.868-3.984-1.22-1.22z" />{props.children}</SvgRoot>;
});
export default IconEyedropper;
