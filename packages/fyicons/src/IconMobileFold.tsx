import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMobileFold = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMobileFold(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="mobile-fold"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 13.5V4.074a.75.75 0 0 1 .82-.747l5.82.546a1.5 1.5 0 0 1 1.36 1.493v7.631a1.5 1.5 0 0 1-1.732 1.482z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 3.75v-.761a1.5 1.5 0 0 0-1.912-1.443L4.225 2.793a1 1 0 0 0-.725.961v.496" /><ellipse cx={9.375} cy={6.5} fill="currentColor" rx={0.625} ry={0.75} />{props.children}</SvgRoot>;
});
export default IconMobileFold;
