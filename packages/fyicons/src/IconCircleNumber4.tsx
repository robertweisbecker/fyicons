import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber4 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber4(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-4"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m-.108 3.334c.426-.59 1.358-.288 1.358.44V9h.5a.5.5 0 0 1 0 1h-.5v.5a.5.5 0 0 1-1 0V10H5.99a.75.75 0 0 1-.61-1.19zM6.478 9H8.25V6.547z" />{props.children}</SvgRoot>;
});
export default IconCircleNumber4;
