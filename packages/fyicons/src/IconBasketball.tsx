import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBasketball = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBasketball(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="basketball"><circle cx={8} cy={8} r={6.5} stroke="currentColor" strokeLinejoin="round" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 1.5v13M14.5 8h-13M12 13s-1-2.5-4-2.5S4 13 4 13m8-9.5S11 6 8 6 4 3.5 4 3.5" />{props.children}</SvgRoot>;
});
export default IconBasketball;
