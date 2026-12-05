import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlagPennantFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlagPennantFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flag-pennant-fill"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 14.5v-13" /><path fill="currentColor" d="m3.691 1.788 10.25 4.25 1.115.462-1.115.462-10.25 4.25-.691.286V1.5zM6.5 4.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5m0 1a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5" />{props.children}</SvgRoot>;
});
export default IconFlagPennantFill;
