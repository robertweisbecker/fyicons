import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber9Fill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber9Fill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-9-fill"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 4a2 2 0 1 0 .436 3.952 3.5 3.5 0 0 1-1.152 1.098l-.009.005a.5.5 0 0 0 .354.93l.095-.037h.002l.003-.003.007-.004.025-.012.079-.045c.065-.039.156-.095.262-.17.211-.15.492-.379.772-.694C9.438 9.387 10 8.398 10 7.002A2 2 0 0 0 8 5m0 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />{props.children}</SvgRoot>;
});
export default IconCircleNumber9Fill;
