import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDollarSign = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDollarSign(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="dollar-sign"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 15 7.499 1M11 4.451c-.494-1.494-1.967-2.16-3.33-2.201-1.764 0-3.253 1.17-3.176 2.958.125 1.427 1.555 2.112 2.79 2.482l.569.133C9.263 8.216 11 8.945 11 10.627c-.039 1.1-.622 2.008-1.63 2.49-1.044.498-2.445.513-3.499.03-.866-.43-1.499-1.168-1.621-2.136" />{props.children}</SvgRoot>;
});
export default IconDollarSign;
