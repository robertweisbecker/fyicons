import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLayers = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLayers(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="layers"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m11.496 8 2.659 1.33a.75.75 0 0 1 0 1.34L8.89 13.304a2 2 0 0 1-1.79 0L1.839 10.67a.75.75 0 0 1 0-1.342L4.496 8" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m1.842 6.67 5.264 2.633a2 2 0 0 0 1.788 0l5.264-2.632a.75.75 0 0 0 0-1.342L8.783 2.641a1.75 1.75 0 0 0-1.566 0L1.842 5.33a.75.75 0 0 0 0 1.342" />{props.children}</SvgRoot>;
});
export default IconLayers;
