import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSwipeX = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSwipeX(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="swipe-x"><path stroke="currentColor" strokeLinecap="round" d="M7.5 8.5v-3a1 1 0 0 0-2 0v5m4-2v-3a1 1 0 0 0-2 0v1" /><path stroke="currentColor" strokeLinecap="round" d="m5.5 10.5-1.212-.909a1.136 1.136 0 0 0-1.485 1.712l2.025 2.025A4 4 0 0 0 7.657 14.5H8.5a3 3 0 0 0 3-3v-.764a2 2 0 0 0-1.106-1.789L9.5 8.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.5 3.5 2 2-2 2m1-2h-4m-8 0h4m-2-2-2 2 2 2" />{props.children}</SvgRoot>;
});
export default IconSwipeX;
