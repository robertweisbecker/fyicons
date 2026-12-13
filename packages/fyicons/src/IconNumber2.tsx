import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber2 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber2(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-2"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5c.507-1.492 2.254-2.413 3.815-2.194 1.824.183 3.335 1.83 2.966 3.517C10.64 8.755 4.7 9.26 4.7 13.5h6.8" />{props.children}</SvgRoot>;
});
export default IconNumber2;
