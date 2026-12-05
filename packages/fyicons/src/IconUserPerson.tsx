import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserPerson = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserPerson(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-person"><path fill="currentColor" d="M7.999 9c1.892 0 3.57 1.113 4.617 2.83.906 1.484-.416 3.068-2.133 3.165l-.167.005H5.682c-1.74 0-3.145-1.538-2.381-3.027l.08-.144C4.43 10.113 6.108 9 8 9m0 1c-1.473 0-2.858.866-3.764 2.35-.227.372-.179.715.062 1.025.268.345.78.625 1.385.625h4.634c.605 0 1.117-.28 1.385-.625.241-.31.29-.653.062-1.025C10.857 10.866 9.472 10 7.999 10M8 1c1.5 0 3 1.067 3 3s-1 4-3 4-3-2.067-3-4 1.5-3 3-3m0 1c-1.045 0-2 .712-2 2 0 .813.214 1.612.585 2.175C6.938 6.71 7.401 7 8 7s1.062-.29 1.415-.825C9.786 5.612 10 4.813 10 4c0-1.288-.955-2-2-2" />{props.children}</SvgRoot>;
});
export default IconUserPerson;
