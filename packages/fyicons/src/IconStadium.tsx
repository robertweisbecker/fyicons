import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconStadium = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconStadium(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="stadium"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m13.5 9-1 4.5h-9L2.5 9m11 4.5h-11" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.5 9.5 1.724-.862a.5.5 0 0 0 .276-.447V5.5h-.646c-1.136 0-2.183.702-3.151 1.297C10.079 7.18 9.199 7.5 8 7.5c-1.2 0-2.079-.32-2.703-.703C4.33 6.202 3.282 5.5 2.146 5.5H1.5v2.691a.5.5 0 0 0 .276.447L3.5 9.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 6.75V4.5h-5v2.25m0 4.75v2m5-2v2m-3-.5v-2a.5.5 0 0 1 1 0v2m5-7.5v-2m0 0-1-1m-10 1 1-1m-1 3v-2" />{props.children}</SvgRoot>;
});
export default IconStadium;
