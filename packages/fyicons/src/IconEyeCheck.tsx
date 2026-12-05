import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEyeCheck = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEyeCheck(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="eye-check"><path fill="currentColor" d="M8 3c2.044 0 3.668 1.006 4.81 2.063a11.4 11.4 0 0 1 2.06 2.574c.13.225.13.5 0 .726a11.4 11.4 0 0 1-2.06 2.575C11.669 11.993 10.045 13 8 13s-3.668-1.007-4.81-2.062a11.4 11.4 0 0 1-2.06-2.575.73.73 0 0 1 0-.726 11.4 11.4 0 0 1 2.06-2.574C4.331 4.005 5.955 3 8 3m2.025 3.083a.5.5 0 0 0-.692.142L7.515 8.97 6.348 7.84a.5.5 0 0 0-.696.719l1.6 1.55a.5.5 0 0 0 .765-.085l2.15-3.25a.5.5 0 0 0-.142-.692" />{props.children}</SvgRoot>;
});
export default IconEyeCheck;
