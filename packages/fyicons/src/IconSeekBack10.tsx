import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSeekBack10 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSeekBack10(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="seek-back-10"><path fill="currentColor" d="M8.002 1a7.001 7.001 0 0 1 4.95 11.95.501.501 0 0 1-.708-.707A6 6 0 0 0 4.02 3.516l.918.92A.33.33 0 0 1 4.705 5H2.331a.33.33 0 0 1-.33-.33V2.295a.33.33 0 0 1 .563-.233l.745.743A7 7 0 0 1 8.002 1M8 6.948c1.376 0 2.375 1.288 2.375 3.062s-1 3.063-2.375 3.063-2.375-1.289-2.375-3.063 1-3.062 2.375-3.062m-4.027.136a.5.5 0 0 1 .777.416v5a.5.5 0 0 1-1 0V8.435l-.723.482a.5.5 0 1 1-.554-.832zM8 8.047c-.525 0-1.275.52-1.275 1.963s.75 1.963 1.275 1.963 1.275-.52 1.275-1.963S8.525 8.047 8 8.047" />{props.children}</SvgRoot>;
});
export default IconSeekBack10;
