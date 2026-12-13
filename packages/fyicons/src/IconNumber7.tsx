import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber7 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber7(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-7"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 13.5c.75-6.75 5-11 5-11h-8" />{props.children}</SvgRoot>;
});
export default IconNumber7;
