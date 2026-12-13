import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconZoomReset = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconZoomReset(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="zoom-reset"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m10.249 10.249 3.25 3.25M7 11.5a4.5 4.5 0 0 1-3.897-6.75M7 2.5a4.5 4.5 0 0 1 3.182 7.682" /><path fill="currentColor" d="M8.799 11.316a.25.25 0 0 1 0 .368l-2.38 2.182A.25.25 0 0 1 6 13.682V9.318a.25.25 0 0 1 .419-.184zM4.201 2.684a.25.25 0 0 1 0-.368L6.581.134A.25.25 0 0 1 7 .318v4.364a.25.25 0 0 1-.419.184z" />{props.children}</SvgRoot>;
});
export default IconZoomReset;
