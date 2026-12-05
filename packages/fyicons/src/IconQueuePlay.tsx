import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconQueuePlay = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconQueuePlay(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="queue-play"><rect width={11} height={4} x={2.5} y={2.5} stroke="currentColor" rx={1} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 8v2.5a2 2 0 0 0 2 2h2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5v1a2 2 0 0 0 2 2h2" /><path fill="currentColor" d="M10 12.65v-3.3a.5.5 0 0 1 .743-.437l2.97 1.65a.5.5 0 0 1 0 .874l-2.97 1.65A.5.5 0 0 1 10 12.65" />{props.children}</SvgRoot>;
});
export default IconQueuePlay;
