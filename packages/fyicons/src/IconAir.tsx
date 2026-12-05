import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAir = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAir(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="air"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.5 11.5H11a1.5 1.5 0 0 1 0 3h-.5m-2-9H5a1.5 1.5 0 1 1 0-3h.162" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 3.5H12a2.5 2.5 0 0 1 0 5H3.5a2 2 0 1 0 0 4h2" />{props.children}</SvgRoot>;
});
export default IconAir;
