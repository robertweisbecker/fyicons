import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCallBell = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCallBell(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="call-bell"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 2.5h-3m6 7h-9V9a4.5 4.5 0 0 1 9 0zM8 4.5v-2" /><path stroke="currentColor" strokeLinejoin="round" d="M13.5 13.5h-11v-1a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1z" />{props.children}</SvgRoot>;
});
export default IconCallBell;
