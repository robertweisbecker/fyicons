import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFeather = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFeather(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="feather"><path stroke="currentColor" strokeLinejoin="round" d="m4 12 3.181-.29a7 7 0 0 0 4.05-1.768l1.78-1.601A4.5 4.5 0 0 0 14.5 4.996V1.5h-3.496a4.5 4.5 0 0 0-3.345 1.49L6.057 4.77A7 7 0 0 0 4.29 8.818z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m11.5 4.5-10 10" />{props.children}</SvgRoot>;
});
export default IconFeather;
