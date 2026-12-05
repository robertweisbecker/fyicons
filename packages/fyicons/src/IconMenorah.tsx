import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMenorah = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMenorah(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="menorah"><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M1.5 7.5v1a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-1" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M3.5 7.5v1a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-1" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M5.5 7.5v1a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1" /><path stroke="currentColor" strokeLinecap="square" d="M8 6.5v5" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M10 13.5H6c0-1 .78-2 2-2s2 1 2 2Z" /><path fill="currentColor" d="M7 4c0-.747 1-2 1-2s1 1.253 1 2-.5 1-1 1-1-.253-1-1m8.25 1.5c0 .368-.336.75-.75.75s-.75-.382-.75-.75.75-1.25.75-1.25.75.882.75 1.25m-2 0c0 .368-.336.75-.75.75s-.75-.382-.75-.75.75-1.25.75-1.25.75.882.75 1.25m-2 0c0 .368-.336.75-.75.75s-.75-.382-.75-.75.75-1.25.75-1.25.75.882.75 1.25m-5 0c0 .368-.336.75-.75.75s-.75-.382-.75-.75.75-1.25.75-1.25.75.882.75 1.25m-2 0c0 .368-.336.75-.75.75s-.75-.382-.75-.75.75-1.25.75-1.25.75.882.75 1.25m-2 0c0 .368-.336.75-.75.75S.75 5.868.75 5.5s.75-1.25.75-1.25.75.882.75 1.25" />{props.children}</SvgRoot>;
});
export default IconMenorah;
