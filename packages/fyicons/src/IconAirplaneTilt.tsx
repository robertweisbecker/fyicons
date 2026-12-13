import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAirplaneTilt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAirplaneTilt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="airplane-tilt"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.5 9.5 1.75-2-4.637-3.775a.25.25 0 0 1 .029-.408l.371-.224a2.5 2.5 0 0 1 2.079-.229L9 4.5s.598-.79 1.323-1.323c.85-.626 2.338-1.518 3.178-.677.84.84-.052 2.326-.678 3.177C12.289 6.402 11.5 7 11.5 7l1.648 4.947a2.5 2.5 0 0 1-.195 2.02l-.272.48a.25.25 0 0 1-.413.033l-3.77-4.73L6.5 11.5l.16 1.95a.5.5 0 0 1-.144.394l-.665.665a.256.256 0 0 1-.412-.076C5.157 13.817 4.529 12.525 4 12c-.523-.52-1.78-1.093-2.397-1.355a.256.256 0 0 1-.083-.416l.696-.695a.5.5 0 0 1 .383-.146z" />{props.children}</SvgRoot>;
});
export default IconAirplaneTilt;
