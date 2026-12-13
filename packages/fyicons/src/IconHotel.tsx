import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHotel = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHotel(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="hotel"><path fill="currentColor" d="M5.118 2h2.764a.5.5 0 0 1 .224.053L10 3H3l1.894-.947A.5.5 0 0 1 5.118 2" /><path stroke="currentColor" strokeLinecap="round" d="M2.5 13.5h12m-5-10v3h3a1 1 0 0 1 1 1v6h-10v-10m7 0h-8" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 5.5v1m0 2v1m2-4v1m0 2v1m-1 2v2m5-2v2m0-5v1m-2-3v7" />{props.children}</SvgRoot>;
});
export default IconHotel;
