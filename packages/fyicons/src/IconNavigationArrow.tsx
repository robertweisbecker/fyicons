import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNavigationArrow = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNavigationArrow(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="navigation-arrow"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m13.5 2.5-12 5 6 1 1 6z" />{props.children}</SvgRoot>;
});
export default IconNavigationArrow;
