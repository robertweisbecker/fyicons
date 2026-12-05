import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHotel = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHotel(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="hotel"><path fill="currentColor" d="M5.118 2h2.764a.5.5 0 0 1 .224.053L10 3H3l1.894-.947A.5.5 0 0 1 5.118 2" /><path stroke="currentColor" strokeLinecap="round" d="M2.5 13.5h12m-5-10v4h3a1 1 0 0 1 1 1v5h-6v-1a1 1 0 1 0-2 0v1h-2v-10m7 0h-8" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 12.5v1m-6-8v1m0 2v1m4-3v7m-2-8v1m0 2v1m4 0v1" />{props.children}</SvgRoot>;
});
export default IconHotel;
