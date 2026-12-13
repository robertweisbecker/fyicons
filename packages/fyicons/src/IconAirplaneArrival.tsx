import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAirplaneArrival = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAirplaneArrival(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="airplane-arrival"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 13.5h-2m6 0h-2m6 0h-2M4.393 4.614 3.77 3.75a.5.5 0 0 0-.423-.207l-.604.02a.2.2 0 0 0-.18.137 2.35 2.35 0 0 0 1.284 2.853l3.816 1.699-2.155 2.678a.25.25 0 0 0 .145.402l.719.145a2.5 2.5 0 0 0 2.08-.515l1.592-1.304a1.09 1.09 0 0 1 .908-.224l.406.083c.731.15 1.493.001 2.115-.41.056-.038.09-.1.09-.168v-.144a2.345 2.345 0 0 0-1.897-2.307l-1.221-.238z" /><path fill="currentColor" d="M6.85 3h-.48a.25.25 0 0 0-.233.343L7 5.5l4 1-2.252-2.627A2.5 2.5 0 0 0 6.85 3" />{props.children}</SvgRoot>;
});
export default IconAirplaneArrival;
