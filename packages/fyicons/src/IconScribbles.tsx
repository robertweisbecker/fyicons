import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconScribbles = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconScribbles(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="scribbles"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 8.5c.5-2.25-.692-3-2.75-3-1-1.5 2.292-2.2 1.75-3.5-.6-1.442-4 .5-4 .5m2 5.965s-5.862.486-6 2.896c-.119 2.076 2.876 3.69 5 2.896 2.626-.981.228-4.763-4-6.757m-2.939 1C0 5.75 2.5 3.5 5.5 3.5" />{props.children}</SvgRoot>;
});
export default IconScribbles;
