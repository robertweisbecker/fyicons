import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconVectorPath = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconVectorPath(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="vector-path"><circle cx={8} cy={3} r={1.5} stroke="currentColor" strokeLinejoin="round" /><circle cx={3} cy={8} r={1.5} stroke="currentColor" strokeLinejoin="round" /><circle cx={13} cy={8} r={1.5} stroke="currentColor" strokeLinejoin="round" /><circle cx={8} cy={13} r={1.5} stroke="currentColor" strokeLinejoin="round" /><path stroke="currentColor" strokeLinejoin="round" d="M3.17 6.706A5 5 0 0 1 6.706 3.17m2.588 0a5 5 0 0 1 3.536 3.536m0 2.588a5 5 0 0 1-3.536 3.536m-2.588 0A5 5 0 0 1 3.17 9.294" />{props.children}</SvgRoot>;
});
export default IconVectorPath;
