import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLayersThree = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLayersThree(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="layers-three"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.496 6.5 1.658.83a.75.75 0 0 1 0 1.34L8.89 11.304a2 2 0 0 1-1.789 0L1.837 8.67a.75.75 0 0 1 0-1.342L3.496 6.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.496 9.5 1.658.83a.75.75 0 0 1 0 1.34L8.89 14.304a2 2 0 0 1-1.789 0L1.837 11.67a.75.75 0 0 1 0-1.342L3.496 9.5M1.841 5.67l5.264 2.633a2 2 0 0 0 1.789 0l5.264-2.632a.75.75 0 0 0 0-1.342L8.782 1.641a1.75 1.75 0 0 0-1.565 0L1.84 4.33a.75.75 0 0 0 0 1.342" />{props.children}</SvgRoot>;
});
export default IconLayersThree;
