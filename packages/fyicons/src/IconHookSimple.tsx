import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHookSimple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHookSimple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="hook-simple"><circle cx={4.5} cy={3.5} r={2} stroke="currentColor" strokeLinecap="round" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 5.5v5a4 4 0 0 0 8 0v-1" /><path stroke="currentColor" strokeLinecap="round" d="M9.5 7.5c1.5-.25 3-2.75 3-2.75V9.5" />{props.children}</SvgRoot>;
});
export default IconHookSimple;
