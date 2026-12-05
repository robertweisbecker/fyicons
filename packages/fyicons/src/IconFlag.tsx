import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlag = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlag(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flag"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 10.5s1.77-2.165 4.5-.25c3 1.904 4.5 1 4.5 1V4.5S11 5.154 8 3.25c-2.73-1.915-4.5.25-4.5.25m0 11v-13" />{props.children}</SvgRoot>;
});
export default IconFlag;
