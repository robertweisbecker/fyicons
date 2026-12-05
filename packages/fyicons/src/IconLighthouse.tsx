import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLighthouse = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLighthouse(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="lighthouse"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 14.5H8l2.75-2h2.75" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.5 14.5 2-8h3l1.5 5.714" /><path stroke="currentColor" strokeLinecap="round" d="M9.5 5v1.5h-3V5" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M5.75 10.5h4.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m3.5 3.5-1-1m1 5-1 1m10-5 1-1m-1 5 1 1" /><path stroke="currentColor" strokeLinecap="round" d="M12.5 5.5h1m-11 0h1" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 4.5h-5m4 0V4a1.5 1.5 0 1 0-3 0v.5" />{props.children}</SvgRoot>;
});
export default IconLighthouse;
