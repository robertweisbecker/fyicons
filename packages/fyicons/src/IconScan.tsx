import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconScan = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconScan(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="scan"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 8h13m-12-2.5V4A1.5 1.5 0 0 1 4 2.5h1.5m5 0H12A1.5 1.5 0 0 1 13.5 4v1.5m0 5V12a1.5 1.5 0 0 1-1.5 1.5h-1.5m-5 0H4A1.5 1.5 0 0 1 2.5 12v-1.5" />{props.children}</SvgRoot>;
});
export default IconScan;
