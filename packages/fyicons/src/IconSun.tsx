import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSun = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSun(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sun"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3 3l1.5 1.5m7 7L13 13M3 13l1.5-1.5m7-7L13 3" />{props.children}</SvgRoot>;
});
export default IconSun;
