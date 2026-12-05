import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSunset = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSunset(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sunset"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 13.5h9m-8-.5a3.5 3.5 0 1 1 7 0m1-4.5 1-1m-11 0 1 1m10 3h1m-13 0h1" /><path fill="currentColor" d="M7.823 7.823 5.427 5.427A.25.25 0 0 1 5.604 5h4.792a.25.25 0 0 1 .177.427L8.177 7.823a.25.25 0 0 1-.354 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 6.5v-5" />{props.children}</SvgRoot>;
});
export default IconSunset;
