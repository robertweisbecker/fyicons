import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarSimpleDays = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarSimpleDays(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-simple-days"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 1.5v2m5-2v2m-6 10h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2" /><rect width={1.5} height={1.5} x={4.25} y={5.25} fill="currentColor" rx={0.75} /><rect width={1.5} height={1.5} x={4.25} y={8.25} fill="currentColor" rx={0.75} /><rect width={1.5} height={1.5} x={7.25} y={5.25} fill="currentColor" rx={0.75} /><rect width={1.5} height={1.5} x={7.25} y={8.25} fill="currentColor" rx={0.75} /><rect width={1.5} height={1.5} x={10.25} y={8.25} fill="currentColor" rx={0.75} /><rect width={1.5} height={1.5} x={10.25} y={5.25} fill="currentColor" rx={0.75} />{props.children}</SvgRoot>;
});
export default IconCalendarSimpleDays;
