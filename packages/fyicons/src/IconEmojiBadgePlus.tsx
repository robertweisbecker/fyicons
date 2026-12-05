import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiBadgePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiBadgePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-badge-plus"><path fill="currentColor" d="M12.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7M8 1a7 7 0 0 1 6.96 7.733 4.5 4.5 0 0 0-.967-.478Q14 8.127 14 8a6 6 0 1 0-5.745 5.993c.12.344.282.668.478.968q-.36.038-.733.039A7 7 0 1 1 8 1m4.5 9a.5.5 0 0 0-.5.5v1.495h-1.5a.5.5 0 0 0 0 1H12V14.5a.5.5 0 0 0 1 0v-1.505h1.5a.5.5 0 0 0 0-1H13V10.5a.5.5 0 0 0-.5-.5m-7.384.477a.5.5 0 0 1 .697-.116c.56.4 1.345.639 2.185.639q.132-.001.262-.01-.172.483-.232 1.008l-.03.002c-1.016 0-2.012-.287-2.766-.825a.5.5 0 0 1-.116-.698m.759-4.727c.483 0 .875.504.875 1.125S6.358 8 5.875 8 5 7.496 5 6.875s.392-1.125.875-1.125m4.25 0c.483 0 .875.504.875 1.125S10.608 8 10.125 8s-.875-.504-.875-1.125.392-1.125.875-1.125" />{props.children}</SvgRoot>;
});
export default IconEmojiBadgePlus;
