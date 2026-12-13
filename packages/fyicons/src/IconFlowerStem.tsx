import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlowerStem = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlowerStem(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flower-stem"><path stroke="currentColor" d="M1.5 8.5h1a3 3 0 0 1 3 3v1h-1a3 3 0 0 1-3-3z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 14.5v-2.757a3 3 0 0 1 .879-2.122L8 8m3.5-2a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" /><path stroke="currentColor" d="m11.5 4.5.21-.628a1.802 1.802 0 1 0-3.42 0l.21.628-.628-.21a1.802 1.802 0 1 0 0 3.42L8.5 7.5l-.21.628a1.802 1.802 0 1 0 3.42 0L11.5 7.5l.628.21a1.802 1.802 0 1 0 0-3.42z" />{props.children}</SvgRoot>;
});
export default IconFlowerStem;
