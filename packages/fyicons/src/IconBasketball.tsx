import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBasketball = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBasketball(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="basketball"><circle cx={8} cy={8} r={6.5} stroke="currentColor" strokeLinejoin="round" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 8h-13M8 14.5v-13M3 12s2.5-1 2.5-4S3 4 3 4m10 8s-2.5-1-2.5-4S13 4 13 4" />{props.children}</SvgRoot>;
});
export default IconBasketball;
