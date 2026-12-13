import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFastForward = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFastForward(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fast-forward"><path fill="currentColor" d="M1 3.871a.966.966 0 0 1 1.502-.803L7 6.066V3.872a.967.967 0 0 1 1.38-.874l.123.07 6.188 4.129a.966.966 0 0 1 0 1.607l-6.188 4.129A.967.967 0 0 1 7 12.128V9.934l-4.498 2.999A.966.966 0 0 1 1 12.129zm1 8.195 5-3.334V7.268L2 3.934zm6-.001L14.094 8 8 3.935z" />{props.children}</SvgRoot>;
});
export default IconFastForward;
