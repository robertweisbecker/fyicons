import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArrowsToOrigin = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArrowsToOrigin(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="arrows-to-origin"><path fill="currentColor" d="m3.5 6.5 2 1.5-2 1.5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 8h2m0 0h2m0 0-2 1.5v-3z" /><path fill="currentColor" d="m10.5 8 2-1.5v3z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 8h-2m0 0h-2m0 0 2 1.5v-3z" /><path fill="currentColor" d="m6.5 12.5 1.5-2 1.5 2z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 14.5v-2m0 0v-2m0 0-1.5 2h3z" /><path fill="currentColor" d="m6.5 3.5 1.5 2 1.5-2z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 1.5v2m0 0v2m0 0-1.5-2h3z" /><rect width={2} height={2} x={7} y={7} fill="currentColor" rx={1} /><rect width={2} height={2} x={7} y={7} fill="currentColor" rx={1} />{props.children}</SvgRoot>;
});
export default IconArrowsToOrigin;
