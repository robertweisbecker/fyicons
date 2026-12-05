import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCast = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCast(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cast"><path stroke="currentColor" d="M8 12.5h5.5a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1V6M1 9.5A3.5 3.5 0 0 1 4.5 13" /><path fill="currentColor" d="M1 11a2 2 0 0 1 2 2H2a1 1 0 0 1-1-1z" /><path stroke="currentColor" d="M1 7.5A5.5 5.5 0 0 1 6.5 13" />{props.children}</SvgRoot>;
});
export default IconCast;
