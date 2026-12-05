import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquarePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquarePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-plus"><rect width={11} height={11} x={2.5} y={2.5} stroke="currentColor" rx={2} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 5.5v5M10.5 8h-5" />{props.children}</SvgRoot>;
});
export default IconSquarePlus;
