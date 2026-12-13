import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChartArea = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChartArea(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chart-area"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 13.5h-11v-11" /><path fill="currentColor" d="M4 12h9v-1c-1.085 0-1.598-1.792-2.231-2.689-.153-.217-.416-.311-.681-.311-.601 0-1.065.632-1.604.898A1.1 1.1 0 0 1 8 9C7 9 7 5.5 5.75 5.5S4 7 4 7z" />{props.children}</SvgRoot>;
});
export default IconChartArea;
