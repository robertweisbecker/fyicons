import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSunFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSunFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sun-fill"><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3 3l1.5 1.5m7 7L13 13M3 13l1.5-1.5m7-7L13 3" />{props.children}</SvgRoot>;
});
export default IconSunFill;
