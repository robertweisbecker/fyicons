import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber6 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber6(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-6"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 10c0-4.75 5-7.5 5-7.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.999a3.5 3.5 0 1 1 7 .002 3.5 3.5 0 0 1-7-.002" />{props.children}</SvgRoot>;
});
export default IconNumber6;
