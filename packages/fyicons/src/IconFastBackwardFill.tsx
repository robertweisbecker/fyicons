import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFastBackwardFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFastBackwardFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fast-backward-fill"><path fill="currentColor" d="M9 3.872a.875.875 0 0 0-1.355-.732L1.363 7.266a.875.875 0 0 0 0 1.463l6.282 4.126A.875.875 0 0 0 9 12.123V9.808l4.645 3.053A.875.875 0 0 0 15 12.128V3.873a.875.875 0 0 0-1.355-.73L9 6.192z" />{props.children}</SvgRoot>;
});
export default IconFastBackwardFill;
