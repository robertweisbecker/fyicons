import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEraser = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEraser(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="eraser"><path stroke="currentColor" strokeLinejoin="round" d="m3.5 7.5-.851 1.561a1.75 1.75 0 0 0 .339 2.115l2.048 1.92a1.75 1.75 0 0 0 2.097.224L8.5 12.5l5.647-5.646a1.207 1.207 0 0 0 0-1.707l-3.293-3.293a1.207 1.207 0 0 0-1.707 0zM9.001 12l-5-5" />{props.children}</SvgRoot>;
});
export default IconEraser;
