import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDogFace = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDogFace(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="dog-face"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 14.49c-3.352 0-3.036-1.784-3.75-2.94-.87-1.407-.65-2.2-.75-3.31-.106-1.166-.433-1.137 0-1.75h-1a1 1 0 0 1-.8-1.6l1.8-2.4 2 1.01M8 14.491c3.352 0 3.036-1.535 3.75-2.94.75-1.476.65-2.2.75-3.31.106-1.167.433-1.138 0-1.75h.997a1 1 0 0 0 .8-1.6L12.5 2.5l-2 1" /><path fill="currentColor" d="M5.5 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m5 0a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M8 11.75C8 11 9.5 11 9.5 9.5c0-.621-.75-.75-1.5-.75s-1.5.129-1.5.75C6.5 11 8 11 8 11.75" /><path stroke="currentColor" strokeLinecap="round" d="M10.5 3.5a3.737 3.737 0 0 0-5 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.75} d="M8 9.5V11a1.5 1.5 0 0 1-1.5 1.5m1.5-3V11a1.5 1.5 0 0 0 1.5 1.5" />{props.children}</SvgRoot>;
});
export default IconDogFace;
