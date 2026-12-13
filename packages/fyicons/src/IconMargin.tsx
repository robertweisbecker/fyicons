import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMargin = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMargin(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="margin"><rect width={5} height={5} x={5.5} y={5.5} stroke="currentColor" rx={1} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.33} d="M8 2zM5 2h.001M2 2zm0 12zm9-12zM5 14h.001M8 14zm3 0zm3-12zm0 12zm0-3zM2 11zm12-3zM2 8zm12-3zM2 5z" />{props.children}</SvgRoot>;
});
export default IconMargin;
