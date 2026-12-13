import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChartScatter = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChartScatter(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chart-scatter"><path fill="currentColor" d="M12 3.5a.5.5 0 0 1 1 0 .5.5 0 0 1-1 0M8 7a1 1 0 0 1 2 0 1 1 0 0 1-2 0m2 3.5a.5.5 0 0 1 1 0 .5.5 0 0 1-1 0M12 8a1 1 0 1 1 2 0 1 1 0 1 1-2 0M4.75 5.5a.75.75 0 0 1 1.5 0 .75.75 0 0 1-1.5 0m4-2a.75.75 0 0 1 1.5 0 .75.75 0 0 1-1.5 0M5 9a1 1 0 0 1 2 0 1 1 0 0 1-2 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 13.5h-11v-11" />{props.children}</SvgRoot>;
});
export default IconChartScatter;
