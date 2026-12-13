import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalendarBadgeX = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalendarBadgeX(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calendar-badge-x"><path fill="currentColor" d="M12.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m1.367 1.644a.5.5 0 0 0-.346.143l-.136.137-.197.195c-.251.252-.459.55-.686.826-.194-.245-.372-.507-.59-.726l-.297-.295-.136-.137a.49.49 0 0 0-.835.346c0 .13.05.254.142.346l.433.432c.219.22.48.397.725.591-.269.219-.557.419-.801.663l-.22.22-.136.136a.49.49 0 0 0 .691.693l.357-.357c.246-.245.446-.537.667-.808.256.305.489.634.77.915l.25.25a.49.49 0 0 0 .834-.347.5.5 0 0 0-.143-.346l-.137-.136-.112-.114c-.281-.28-.612-.513-.917-.77.278-.23.58-.436.834-.69l.333-.332a.49.49 0 0 0-.347-.835" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 9.5v-5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h5" /><path stroke="currentColor" d="M13.5 6.5h-11" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 9.5v-5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h5m-4-12v2m5-2v2" />{props.children}</SvgRoot>;
});
export default IconCalendarBadgeX;
