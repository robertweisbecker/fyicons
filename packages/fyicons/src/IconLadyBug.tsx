import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLadyBug = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLadyBug(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="lady-bug"><path fill="currentColor" d="M10 3v1H6V3a2 2 0 1 1 4 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 8.5h1m11 0h1m-12-5L4 5m7.5 7.5 1 1m-9 0 1-1M12 5l1.5-1.5" /><path stroke="currentColor" d="M4.11 12.89a5.5 5.5 0 1 1 7.78 0L8 9z" /><path fill="currentColor" d="M11.182 12.682a4.5 4.5 0 0 1-6.364 0L8 9.5z" /><circle cx={11.5} cy={7.5} r={1.5} fill="currentColor" /><circle cx={8} cy={6} r={1} fill="currentColor" /><circle cx={4.5} cy={7.5} r={1.5} fill="currentColor" />{props.children}</SvgRoot>;
});
export default IconLadyBug;
