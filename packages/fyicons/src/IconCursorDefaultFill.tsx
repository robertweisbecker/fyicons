import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCursorDefaultFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCursorDefaultFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cursor-default-fill"><path fill="currentColor" stroke="currentColor" strokeLinejoin="round" d="M4.5 12.44v-11l8 7-3.5.5 2.002 3.909a.25.25 0 0 1-.098.33l-1.297.75a.25.25 0 0 1-.347-.102L7.25 9.94z" />{props.children}</SvgRoot>;
});
export default IconCursorDefaultFill;
