import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconInfinity = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconInfinity(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="infinity"><path stroke="currentColor" strokeLinecap="round" d="M3.5 11.5a3 3 0 0 1 0-6m9 0a3 3 0 0 1 0 6" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 11.5c2.813 0 4.5-3 4.5-3s1.688-3 4.5-3" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 5.5c2.813 0 4.5 3 4.5 3s1.688 3 4.5 3" />{props.children}</SvgRoot>;
});
export default IconInfinity;
