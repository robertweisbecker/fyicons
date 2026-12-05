import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNavigationArrowFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNavigationArrowFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="navigation-arrow-fill"><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m1.5 7.5 12-5-5 12-1-6z" />{props.children}</SvgRoot>;
});
export default IconNavigationArrowFill;
