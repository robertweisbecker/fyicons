import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileSvg = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileSvg(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-svg"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V8h-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v5H3V3a2 2 0 0 1 2-2z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.02 9.942c-.9-.757-2.374-.575-2.41.47-.022.655.703.949 1.328 1.005.465.042 1.312.302 1.312.971 0 .658-.687 1.112-1.375 1.112-.924 0-1.375-.634-1.375-.634m4-3.366 1.263 3.789a.25.25 0 0 0 .474 0L9.5 9.5m4.313.667c-.378-.483-.778-.679-1.36-.666-1.004.02-1.753.948-1.7 2.099.05 1.097.87 1.88 1.7 1.9 1.27.028 1.797-1 1.797-1.8h-1.312" />{props.children}</SvgRoot>;
});
export default IconFileSvg;
