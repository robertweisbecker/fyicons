import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPadding = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPadding(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="padding"><rect width={11} height={11} x={2.5} y={2.5} stroke="currentColor" rx={1.5} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 11zm0-6zm3 6zm0-3zm0-3zm-6 6h.001M5 8h.001M5 5h.001" />{props.children}</SvgRoot>;
});
export default IconPadding;
