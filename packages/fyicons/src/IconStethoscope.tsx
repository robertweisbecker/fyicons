import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconStethoscope = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconStethoscope(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="stethoscope"><path stroke="currentColor" strokeLinecap="round" d="M7.5 2.5H8a.5.5 0 0 1 .5.5v2.338a3 3 0 1 1-6 0V3a.5.5 0 0 1 .5-.5h.5" /><path stroke="currentColor" d="M5.5 8.5v3a2 2 0 1 0 4 0v-1.315a1.685 1.685 0 0 1 3.319-.409L13.5 12.5" /><circle cx={13.5} cy={12.5} r={1.5} fill="currentColor" />{props.children}</SvgRoot>;
});
export default IconStethoscope;
