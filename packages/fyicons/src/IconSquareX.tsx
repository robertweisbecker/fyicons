import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquareX = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquareX(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-x"><rect width={11} height={11} x={2.5} y={2.5} stroke="currentColor" rx={2} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m6 6 4 4m0-4-4 4" />{props.children}</SvgRoot>;
});
export default IconSquareX;
