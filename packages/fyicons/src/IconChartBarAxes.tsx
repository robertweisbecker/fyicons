import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChartBarAxes = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChartBarAxes(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chart-bar-axes"><path fill="currentColor" d="M11 7.4c0-.14 0-.21.027-.264a.25.25 0 0 1 .11-.109C11.19 7 11.26 7 11.4 7h1.2c.14 0 .21 0 .264.027a.25.25 0 0 1 .109.11C13 7.19 13 7.26 13 7.4v4.2c0 .14 0 .21-.027.264a.25.25 0 0 1-.11.109C12.81 12 12.74 12 12.6 12h-1.2c-.14 0-.21 0-.264-.027a.25.25 0 0 1-.109-.11C11 11.81 11 11.74 11 11.6zm-3-3c0-.14 0-.21.027-.264a.25.25 0 0 1 .11-.109C8.19 4 8.26 4 8.4 4h1.2c.14 0 .21 0 .264.027a.25.25 0 0 1 .109.11C10 4.19 10 4.26 10 4.4v7.2c0 .14 0 .21-.027.264a.25.25 0 0 1-.11.109C9.81 12 9.74 12 9.6 12H8.4c-.14 0-.21 0-.264-.027a.25.25 0 0 1-.109-.11C8 11.81 8 11.74 8 11.6zm-3 6c0-.14 0-.21.027-.264a.25.25 0 0 1 .11-.109C5.19 10 5.26 10 5.4 10h1.2c.14 0 .21 0 .264.027a.25.25 0 0 1 .109.11C7 10.19 7 10.26 7 10.4v1.2c0 .14 0 .21-.027.264a.25.25 0 0 1-.11.109C6.81 12 6.74 12 6.6 12H5.4c-.14 0-.21 0-.264-.027a.25.25 0 0 1-.109-.11C5 11.81 5 11.74 5 11.6z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 13.5h-11v-11" />{props.children}</SvgRoot>;
});
export default IconChartBarAxes;
