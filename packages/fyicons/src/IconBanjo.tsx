import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBanjo = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBanjo(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="banjo"><circle cx={5.5} cy={10.5} r={3} stroke="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.5 10.5 1 1M8.25 9l2.97-2.97c.34-.34.8-.53 1.28-.53l1-2-1-1-2 1c0 .478-.2.935-.55 1.26L7 7.5m-1.5 0v-1m3 4h1m-1.878 2.121.707.707M5.5 13.5v1M5 11l-2.329 2.328M2.5 10.5h-1m1.878-2.121-.707-.707" />{props.children}</SvgRoot>;
});
export default IconBanjo;
