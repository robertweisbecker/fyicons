import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconZoomReset = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconZoomReset(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="zoom-reset"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m10.249 10.249 3.25 3.25M7 11.5a4.5 4.5 0 0 1-3.897-6.75M7 2.5a4.5 4.5 0 0 1 3.182 7.682" /><path fill="currentColor" d="M5.004 2.697a.25.25 0 0 1 0-.394l1.593-1.24A.25.25 0 0 1 7 1.262V3.74a.25.25 0 0 1-.403.197zm2.992 8.606a.25.25 0 0 1 0 .394l-1.593 1.24A.25.25 0 0 1 6 12.738V10.26a.25.25 0 0 1 .403-.197z" />{props.children}</SvgRoot>;
});
export default IconZoomReset;
