import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSeek10 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSeek10(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="seek-10"><path fill="currentColor" d="M8.001 1.001a7 7 0 0 1 4.693 1.806l.744-.743a.33.33 0 0 1 .564.233V4.67a.33.33 0 0 1-.33.33h-2.373a.33.33 0 0 1-.234-.563l.92-.92A5.997 5.997 0 0 0 2 8a6 6 0 0 0 1.758 4.242.501.501 0 0 1-.708.708A7.002 7.002 0 0 1 8 1.001m4 5.947c1.376 0 2.375 1.289 2.375 3.063s-1 3.063-2.375 3.063-2.375-1.289-2.375-3.063.999-3.062 2.375-3.063m-4.027.137a.5.5 0 0 1 .777.416v5a.5.5 0 1 1-1 0V8.435l-.723.482a.5.5 0 1 1-.554-.832zM12 8.048c-.525 0-1.275.52-1.275 1.963s.75 1.963 1.275 1.963 1.275-.52 1.275-1.963-.75-1.963-1.275-1.963" />{props.children}</SvgRoot>;
});
export default IconSeek10;
