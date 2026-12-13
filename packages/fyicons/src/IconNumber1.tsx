import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber1 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber1(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-1"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 13.5v-11c-1.105 1.223-1.762 1.664-3 2" />{props.children}</SvgRoot>;
});
export default IconNumber1;
