import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHanger = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHanger(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="hanger"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8.5 7.5-6.362 3.636a1.266 1.266 0 0 0 .628 2.364h10.431a1.303 1.303 0 0 0 .723-2.387zm-3-3a2 2 0 1 1 4 0v1.382c0 .685-.387 1.312-1 1.618" />{props.children}</SvgRoot>;
});
export default IconHanger;
