import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBellDotFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBellDotFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bell-dot-fill"><path fill="currentColor" d="M8.004 1a1 1 0 0 1 1 1v.1q.55.114 1.047.34a3 3 0 0 0 2.847 3.558Q12.999 6.482 13 7v1.842c0 .062.02.123.056.173l.439.601c.722.991.014 2.383-1.212 2.384h-2.046a2.25 2.25 0 0 1-4.47 0h-2.05c-1.228 0-1.936-1.393-1.213-2.384l.439-.602A.3.3 0 0 0 3 8.842V7c0-2.42 1.72-4.44 4.004-4.901V2a1 1 0 0 1 1-1M6.778 12a1.25 1.25 0 0 0 2.45 0z" /><rect width={4} height={4} x={11} y={1} fill="currentColor" rx={2} />{props.children}</SvgRoot>;
});
export default IconBellDotFill;
