import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSunFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSunFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sun-fill"><g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path fill="currentColor" d="M8 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7" /><path d="M8 .5v2m0 11v2M.5 8h2m11 0h2m-13-5.5 1 1m9 9 1 1m-11 0 1-1m9-9 1-1" /></g>{props.children}</SvgRoot>;
});
export default IconSunFill;
