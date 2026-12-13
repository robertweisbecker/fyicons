import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarDate = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarDate(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-date"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 1.5v2m5-2v2m-6 10h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.5 10.5v-5L7 6.5" />{props.children}</SvgRoot>;
});
export default IconCalendarDate;
