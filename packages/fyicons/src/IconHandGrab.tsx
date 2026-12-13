import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHandGrab = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHandGrab(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="hand-grab"><path fill="currentColor" d="M8.653 1.008a1.5 1.5 0 0 1 1.293 1.098A1.497 1.497 0 0 1 11.999 3.5v.587A1.5 1.5 0 0 1 14 5.5v1h.002v4a4.5 4.5 0 0 1-4.5 4.5H8.043a5.5 5.5 0 0 1-4.684-2.618l-.518-.841L1.36 9.687C.493 8.606 1.264 7 2.65 7c.327 0 .646.097.918.278l1.117.745a.3.3 0 0 0 .314-.3V3.5a1.5 1.5 0 0 1 2.052-1.394A1.5 1.5 0 0 1 8.5 1zM8.5 2a.5.5 0 0 0-.5.5v5a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.4-.49L6.5 3a.5.5 0 0 0-.5.5v4.224c0 .846-.797 1.467-1.618 1.262l-.007-.002-.037-.01a.5.5 0 0 1-.12-.06L3.014 8.11a.7.7 0 0 0-.267-.103L2.65 8a.654.654 0 0 0-.51 1.063l1.519 1.899.015.026.535.87A4.5 4.5 0 0 0 8.043 14h1.458l.18-.005a3.5 3.5 0 0 0 3.32-3.495v-3H13v-2a.5.5 0 0 0-.399-.49L12.5 5a.5.5 0 0 0-.5.5v2a.5.5 0 1 1-1 0v-4a.5.5 0 0 0-.4-.49L10.5 3a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-5a.5.5 0 0 0-.4-.49z" />{props.children}</SvgRoot>;
});
export default IconHandGrab;
