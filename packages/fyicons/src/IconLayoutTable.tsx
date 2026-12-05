import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLayoutTable = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLayoutTable(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="layout-table"><rect width={11} height={11} x={2.5} y={2.5} stroke="currentColor" rx={1.5} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 9.5h11m-8-7v11m-3-8h11" />{props.children}</SvgRoot>;
});
export default IconLayoutTable;
