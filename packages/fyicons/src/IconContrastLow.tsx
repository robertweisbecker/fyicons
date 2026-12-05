import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconContrastLow = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconContrastLow(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="contrast-low"><path fill="currentColor" d="M8.001 12.001a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1m-3.786-.922a.501.501 0 1 1 .708.71.501.501 0 0 1-.708-.71m6.864 0a.5.5 0 1 1 .707.708.5.5 0 0 1-.707-.708M8 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6m0 1a2.001 2.001 0 0 0-1.414 3.414A2 2 0 0 0 8 10zM3.501 7.501a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1m9 0a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1M4.216 4.215a.5.5 0 1 1 .707.708.5.5 0 0 1-.707-.708m6.863 0a.501.501 0 1 1 .708.71.501.501 0 0 1-.708-.71M8.001 3a.5.5 0 1 1-.002 1.002A.5.5 0 0 1 8.001 3" />{props.children}</SvgRoot>;
});
export default IconContrastLow;
