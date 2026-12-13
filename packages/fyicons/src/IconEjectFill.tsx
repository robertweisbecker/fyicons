import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEjectFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEjectFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="eject-fill"><path fill="currentColor" d="M13.5 11a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5zM7.34 2.33a1 1 0 0 1 1.321 0l6.095 5.357c.52.456.197 1.313-.495 1.313H1.74c-.692 0-1.015-.857-.496-1.313z" />{props.children}</SvgRoot>;
});
export default IconEjectFill;
