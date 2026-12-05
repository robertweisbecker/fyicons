import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserClank = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserClank(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-clank"><path fill="currentColor" d="M8 2a.5.5 0 0 1 .5.5v1.531a4 4 0 0 1 1.253 7.564c.778.577 1.288 1.508 1.286 2.492-.002.574-.5.913-.955.913H5.5a.5.5 0 0 1-.492-.41c-.213-1.166.33-2.323 1.236-2.996A3.999 3.999 0 0 1 7.5 4.03V2.5A.5.5 0 0 1 8 2m0 10c-1.073 0-1.989.954-2.034 2h4.069c-.045-1.054-.97-2-2.035-2m.5-6.5a.5.5 0 0 1-1 0v-.459a3 3 0 1 0 1 0z" /><rect width={2} height={2} x={7} y={1} fill="currentColor" rx={1} /><rect width={1} height={2} x={6} y={7} fill="currentColor" rx={0.5} /><rect width={1} height={2} x={9} y={7} fill="currentColor" rx={0.5} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 7.5h.5a.5.5 0 0 1 0 1h-.5m-7-1H4a.5.5 0 0 0 0 1h.5" />{props.children}</SvgRoot>;
});
export default IconUserClank;
