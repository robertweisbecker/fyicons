import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserClank = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserClank(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-clank"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m-2.5 3h4.584c.241 0 .454-.173.455-.414C10.542 12.736 9.385 11.5 8 11.5c-1.525 0-2.775 1.5-2.5 3" /><rect width={2} height={2} x={7} y={1} fill="currentColor" rx={1} /><rect width={1} height={2} x={6} y={7} fill="currentColor" rx={0.5} /><rect width={1} height={2} x={9} y={7} fill="currentColor" rx={0.5} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 7.5h.5a.5.5 0 0 1 0 1h-.5m-7-1H4a.5.5 0 0 0 0 1h.5M8 2v3.5" />{props.children}</SvgRoot>;
});
export default IconUserClank;
