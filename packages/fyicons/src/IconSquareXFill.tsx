import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquareXFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquareXFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-x-fill"><path fill="currentColor" d="M11.5 2A2.5 2.5 0 0 1 14 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2zm-1.146 3.646a.5.5 0 0 0-.708 0L8 7.293 6.354 5.646a.5.5 0 1 0-.708.708L7.293 8 5.646 9.646a.5.5 0 1 0 .708.707L8 8.708l1.646 1.646a.5.5 0 1 0 .707-.707L8.708 8l1.646-1.646a.5.5 0 0 0 0-.708" />{props.children}</SvgRoot>;
});
export default IconSquareXFill;
