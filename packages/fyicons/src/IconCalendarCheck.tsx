import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarCheck = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarCheck(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-check"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 1.5v2m5-2v2m-6 10h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2" /><path fill="currentColor" d="M9.564 6.255a.5.5 0 1 1 .871.49l-2.25 4a.5.5 0 0 1-.811.084l-1.75-2a.5.5 0 1 1 .752-.658L7.66 9.639z" />{props.children}</SvgRoot>;
});
export default IconCalendarCheck;
