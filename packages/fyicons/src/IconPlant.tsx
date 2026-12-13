import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPlant = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPlant(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="plant"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m10.5 12.5.793-.793a.707.707 0 0 0-.5-1.207H5.207a.707.707 0 0 0-.5 1.207l.793.793v1a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1z" /><path fill="currentColor" d="M10.854 4.854a.5.5 0 0 0-.708-.708l.354.354zM8.396 5.896l-.353.354.707.707.354-.353-.354-.354zm.354.354.354.354 1.75-1.75L10.5 4.5l-.354-.354-1.75 1.75z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.5 10.5v-3m5-6H11a2.5 2.5 0 0 0 0 5A2.5 2.5 0 0 0 13.5 4zm-10 4v1a2 2 0 0 0 2 2h3v-1a2 2 0 0 0-2-2zm7 7h-2" />{props.children}</SvgRoot>;
});
export default IconPlant;
