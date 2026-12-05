import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWarningFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWarningFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="warning-fill"><path fill="currentColor" d="M6.292 1.834c.78-1.276 2.635-1.276 3.415 0l5.575 9.123C16.096 12.29 15.136 14 13.575 14H2.425C.862 14-.098 12.29.716 10.957zM8 10a1 1 0 1 0 0 2.001 1 1 0 0 0 0-2m0-6a.8.8 0 0 0-.556.22.68.68 0 0 0-.194.53l.012.188.225 3.375.013.187a.5.5 0 0 0 .162.331.5.5 0 0 0 .338.137c.124 0 .244-.05.337-.137a.5.5 0 0 0 .163-.33l.012-.188.225-3.375.013-.188a.68.68 0 0 0-.195-.53A.8.8 0 0 0 8 4" />{props.children}</SvgRoot>;
});
export default IconWarningFill;
