import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarBadgeClock = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarBadgeClock(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-badge-clock"><path fill="currentColor" d="M12.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 1.5a.5.5 0 0 0-.5.5v1.293l-.854.854a.5.5 0 1 0 .707.707l1-1A.5.5 0 0 0 13 12.5V11a.5.5 0 0 0-.5-.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 9.5v-5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h5" /><path stroke="currentColor" d="M13.5 6.5h-11" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 1.5v2m5-2v2" />{props.children}</SvgRoot>;
});
export default IconCalendarBadgeClock;
