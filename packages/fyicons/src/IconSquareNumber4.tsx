import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquareNumber4 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquareNumber4(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-number-4"><path fill="currentColor" d="M11.5 2A2.5 2.5 0 0 1 14 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2zm-7 1A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3zm3.392 2.334c.426-.59 1.358-.288 1.358.44V9h.5a.5.5 0 0 1 0 1h-.5v.5a.5.5 0 0 1-1 0V10H5.99a.75.75 0 0 1-.61-1.19zM6.478 9H8.25V6.547z" />{props.children}</SvgRoot>;
});
export default IconSquareNumber4;
