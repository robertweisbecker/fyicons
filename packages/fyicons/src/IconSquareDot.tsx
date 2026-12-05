import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquareDot = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquareDot(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-dot"><rect width={11} height={11} x={2.5} y={2.5} stroke="currentColor" rx={2} /><circle cx={8} cy={8} r={2} fill="currentColor" />{props.children}</SvgRoot>;
});
export default IconSquareDot;
