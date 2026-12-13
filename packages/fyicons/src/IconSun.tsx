import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSun = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSun(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sun"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M8 .5v2m0 11v2M.5 8h2m11 0h2m-13-5.5 1 1m9 9 1 1m-11 0 1-1m9-9 1-1" />{props.children}</SvgRoot>;
});
export default IconSun;
