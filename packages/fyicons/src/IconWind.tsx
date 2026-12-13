import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWind = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWind(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="wind"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 11.5H8a1.5 1.5 0 0 1 0 3h-.5m-6-6H12a2.5 2.5 0 0 0 0-5h-.5m-9 2h4a2 2 0 0 0 2-2v-.154c0-1.02-.827-1.846-1.846-1.846" />{props.children}</SvgRoot>;
});
export default IconWind;
