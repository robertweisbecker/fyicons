import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarSimpleDays = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarSimpleDays(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-simple-days"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 1.5v2m5-2v2m-6 10h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2" /><rect width={2} height={2} x={4} y={5} fill="currentColor" rx={1} /><rect width={2} height={2} x={4} y={8} fill="currentColor" rx={1} /><rect width={2} height={2} x={7} y={5} fill="currentColor" rx={1} /><rect width={2} height={2} x={7} y={8} fill="currentColor" rx={1} /><rect width={2} height={2} x={10} y={8} fill="currentColor" rx={1} /><rect width={2} height={2} x={10} y={5} fill="currentColor" rx={1} />{props.children}</SvgRoot>;
});
export default IconCalendarSimpleDays;
