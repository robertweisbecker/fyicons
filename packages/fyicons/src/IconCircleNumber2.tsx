import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber2 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber2(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-2"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m.17 3.004.002-.001h.002l.017.002c1.027.112 1.93.931 1.803 2.052-.063.557-.367.957-.714 1.256-.33.287-.751.522-1.092.727-.532.32-.91.592-1.084.959h2.393a.5.5 0 0 1 0 1l-3 .001a.5.5 0 0 1-.5-.5c0-1.276.968-1.89 1.676-2.316.387-.233.705-.413.953-.627.232-.201.348-.39.374-.614.05-.436-.3-.882-.928-.945l-.02-.003a1 1 0 0 0-1.081.666.5.5 0 0 1-.948-.322 1.995 1.995 0 0 1 2.148-1.335" />{props.children}</SvgRoot>;
});
export default IconCircleNumber2;
