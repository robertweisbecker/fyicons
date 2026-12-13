import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber7 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber7(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-7"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m1.5 2.999a.502.502 0 0 1 .464.686l-2 5a.5.5 0 0 1-.928-.37l1.726-4.316H6.5a.5.5 0 0 1 0-1z" />{props.children}</SvgRoot>;
});
export default IconCircleNumber7;
