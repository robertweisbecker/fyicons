import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber1 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber1(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-1"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m.223 3.084A.5.5 0 0 1 9 5.5v5a.5.5 0 0 1-1 0V6.434l-.723.482a.5.5 0 1 1-.554-.832z" />{props.children}</SvgRoot>;
});
export default IconCircleNumber1;
