import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFireFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFireFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fire-fill"><path fill="currentColor" stroke="currentColor" strokeLinejoin="round" d="m9.75 6.5 1.75-3 1.706 4.69a4.89 4.89 0 0 1-3.398 6.412 3.69 3.69 0 0 0-.1-4.434L8 8l-1.708 2.168a3.69 3.69 0 0 0-.135 4.387A5.044 5.044 0 0 1 2.694 8.32L3.5 5.5l2 1.5v-.878a5 5 0 0 1 2.48-4.32L8.5 1.5z" />{props.children}</SvgRoot>;
});
export default IconFireFill;
