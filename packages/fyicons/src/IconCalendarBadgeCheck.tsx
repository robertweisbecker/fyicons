import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarBadgeCheck = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarBadgeCheck(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-badge-check"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 1.5v2m5-2v2m3 6v-5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h5" /><path stroke="currentColor" d="M13.5 6.5h-11" /><path fill="currentColor" d="M12.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m1.77 1.626a.44.44 0 0 0-.602.158l-1.533 2.63-1.078-1.022a.44.44 0 0 0-.606.638l1.482 1.406a.442.442 0 0 0 .682-.098l1.813-3.11a.44.44 0 0 0-.159-.602" />{props.children}</SvgRoot>;
});
export default IconCalendarBadgeCheck;
