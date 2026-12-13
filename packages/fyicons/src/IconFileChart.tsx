import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileChart = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileChart(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-chart"><path fill="currentColor" d="M6.25 9a.25.25 0 0 1 .25.25v2.5a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25v-2.5A.25.25 0 0 1 5.25 9zM8.5 7a.25.25 0 0 1 .25.25v4.5a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25v-4.5A.25.25 0 0 1 7.5 7zm2.25 3a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25v-1.5a.25.25 0 0 1 .25-.25z" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2z" />{props.children}</SvgRoot>;
});
export default IconFileChart;
