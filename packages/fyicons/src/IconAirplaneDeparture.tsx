import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAirplaneDeparture = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAirplaneDeparture(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="airplane-departure"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.735 8.452 7.5 6.5l-3.81-.847a.25.25 0 0 1-.058-.468l1.279-.637a2.5 2.5 0 0 1 1.253-.26L10 4.5l.96-.574a2.16 2.16 0 0 1 2.252.022.72.72 0 0 1 .138 1.109l-1.951 2.028a4 4 0 0 1-.899.7l-4.059 2.32a3 3 0 0 1-1.487.395H4.5l-.25-.5-1.68-.84a.25.25 0 0 1-.058-.406l.456-.428a.5.5 0 0 1 .435-.126zM4.5 13.5h-2m6 0h-2m6 0h-2" /><path fill="currentColor" d="m11.5 7.5-.709 1.772c-.188.469-.54.852-.993 1.078a.206.206 0 0 1-.298-.184V8.5z" /><path fill="currentColor" d="m10.791 9.272.464.185zM11.5 7.5l.464.186.489-1.221-1.176.588zm-2 1-.224-.448A.5.5 0 0 0 9 8.5zm0 1.666h.5zm.298.184-.223-.447zm.993-1.078.464.185.71-1.771L11.5 7.5l-.464-.186-.71 1.772zM9.5 8.5H9v1.666h1V8.5zm2-1-.223-.447-2 1L9.5 8.5l.223.447 2-1zm-1.702 2.85.224.447c.561-.28 1-.757 1.233-1.34l-.464-.185-.464-.186c-.142.355-.41.646-.752.817zm0 0-.223-.447a.294.294 0 0 1 .425.263H9c0 .525.552.866 1.022.631z" />{props.children}</SvgRoot>;
});
export default IconAirplaneDeparture;
