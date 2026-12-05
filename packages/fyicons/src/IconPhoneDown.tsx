import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPhoneDown = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPhoneDown(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="phone-down"><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m14.632 6.614-.096-.098a3.37 3.37 0 0 0-2.41-1.013H3.874c-.907 0-1.776.365-2.41 1.013l-.096.098A3.04 3.04 0 0 0 .5 8.74v.939a.774.774 0 0 0 .883.765l1.968-.28A1.34 1.34 0 0 0 4.5 8.838c0-.74.6-1.34 1.339-1.34h4.322c.74 0 1.339.6 1.339 1.34 0 .666.49 1.23 1.15 1.325l1.967.281a.773.773 0 0 0 .883-.765v-.94a3.04 3.04 0 0 0-.868-2.126" />{props.children}</SvgRoot>;
});
export default IconPhoneDown;
