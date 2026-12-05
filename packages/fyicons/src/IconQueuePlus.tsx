import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconQueuePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconQueuePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="queue-plus"><rect width={11} height={4} x={2.5} y={2.5} stroke="currentColor" rx={1} /><path fill="currentColor" d="M11.5 9a.5.5 0 0 1 .5.5V11h1.5a.5.5 0 0 1 0 1H12v1.5a.5.5 0 0 1-1 0V12H9.5a.5.5 0 0 1 0-1H11V9.5a.5.5 0 0 1 .5-.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 8v2.5a2 2 0 0 0 2 2h2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5v1a2 2 0 0 0 2 2h2" />{props.children}</SvgRoot>;
});
export default IconQueuePlus;
