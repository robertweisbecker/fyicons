import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHeartHandshake = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHeartHandshake(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="heart-handshake"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.002 4.328c1.15-1.508 2.11-2.151 3.895-1.9 1.643.252 3.111 2.047 2.434 4.413-.215.753-.935 1.714-1.816 2.674M8.002 4.328c-1.151-1.508-2.38-2.114-3.899-1.9C2.46 2.68.992 4.475 1.67 6.841c.594 2.074 4.867 5.52 6.036 6.432.193.15.427.227.671.227H8.5a1 1 0 0 0 1-1h.25a.75.75 0 0 0 .75-.75v-.25a1 1 0 0 0 1-1h.261a.75.75 0 0 0 .75-.738l.004-.247M8.002 4.328 6.204 6.826A1.057 1.057 0 0 0 7.81 8.19L9.5 6.5l3.015 3.015" />{props.children}</SvgRoot>;
});
export default IconHeartHandshake;
