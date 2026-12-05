import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCoin = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCoin(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="coin"><path stroke="currentColor" d="M8 3.5c3.314 0 6 1.343 6 3v3c0 1.657 -2.686 3 -6 3s-6 -1.343 -6 -3v-3C2 4.843 4.686 3.5 8 3.5z" /><ellipse cx={8} cy={6.5} stroke="currentColor" rx={6} ry={3} /><path stroke="currentColor" strokeLinecap="round" d="m10 6-4 .5" />{props.children}</SvgRoot>;
});
export default IconCoin;
