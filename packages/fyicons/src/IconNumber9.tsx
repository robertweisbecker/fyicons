import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber9 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber9(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-9"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 6c0 6.5-5 7.5-5 7.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 6.001c0 2.188-1.811 3.573-3.62 3.499C6.141 9.428 4.5 8.1 4.5 6s1.642-3.43 3.38-3.5C9.69 2.425 11.5 3.812 11.5 6" />{props.children}</SvgRoot>;
});
export default IconNumber9;
