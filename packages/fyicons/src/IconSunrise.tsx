import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSunrise = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSunrise(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sunrise"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m3.5 7.5 1 1" /><path fill="currentColor" d="M7.823 1.177 5.427 3.573A.25.25 0 0 0 5.604 4h4.792a.25.25 0 0 0 .177-.427L8.177 1.177a.25.25 0 0 0-.354 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m11.5 8.5 1-1M8 7.5v-5m-7.5 8 2 1m13-1-2 1m-10 2h9m-8-.5a3.5 3.5 0 1 1 7 0" />{props.children}</SvgRoot>;
});
export default IconSunrise;
