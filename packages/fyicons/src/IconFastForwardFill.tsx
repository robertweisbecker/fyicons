import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFastForwardFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFastForwardFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fast-forward-fill"><path fill="currentColor" d="M7 3.872a.875.875 0 0 1 1.355-.731l6.282 4.126a.875.875 0 0 1 0 1.463l-6.282 4.126A.875.875 0 0 1 7 12.124V9.808L2.355 12.86A.875.875 0 0 1 1 12.129V3.873a.875.875 0 0 1 1.355-.731L7 6.194z" />{props.children}</SvgRoot>;
});
export default IconFastForwardFill;
