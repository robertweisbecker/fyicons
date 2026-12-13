import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber3 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber3(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-3"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m.004 2.915c1.043 0 2.003.737 2.003 1.793 0 .528-.24.976-.61 1.292.37.316.61.765.61 1.293 0 1.056-.96 1.792-2.003 1.792-.706 0-1.376-.325-1.743-.865a.5.5 0 1 1 .826-.562c.158.232.499.427.917.427.633 0 1.002-.421 1.003-.792S8.637 8.5 8.004 8.5a.5.5 0 0 1-.1-.99l.1-.01.115-.005c.563-.047.887-.44.888-.787 0-.371-.37-.793-1.003-.793-.418 0-.76.196-.917.428a.5.5 0 0 1-.826-.563c.367-.54 1.038-.865 1.743-.865" />{props.children}</SvgRoot>;
});
export default IconCircleNumber3;
