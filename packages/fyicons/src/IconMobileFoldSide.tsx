import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMobileFoldSide = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMobileFoldSide(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="mobile-fold-side"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 2.5v11H11a1.5 1.5 0 0 0 1.5-1.5V4A1.5 1.5 0 0 0 11 2.5z" /><rect width={1.5} height={1.5} x={9.25} y={4.25} fill="currentColor" rx={0.75} />{props.children}</SvgRoot>;
});
export default IconMobileFoldSide;
