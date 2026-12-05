import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconRepeatOne = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconRepeatOne(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="repeat-one"><path fill="currentColor" d="M12.5 7a.5.5 0 0 1 .5.5v3a2.5 2.5 0 0 1-2.5 2.5H5v.932a.5.5 0 0 1-.82.385l-1.719-1.433a.5.5 0 0 1 0-.768l1.72-1.433a.5.5 0 0 1 .82.384V12h5.498a1.5 1.5 0 0 0 1.5-1.5v-3a.5.5 0 0 1 .5-.5M8.147 5.647A.501.501 0 0 1 9 6v3h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H8V6.924c-.16.05-.33.076-.5.076a.5.5 0 0 1 0-1 .7.7 0 0 0 .5-.207zM11 2.067a.5.5 0 0 1 .82-.384l1.719 1.432a.5.5 0 0 1 0 .768l-1.72 1.433a.5.5 0 0 1-.82-.384V4H5.5A1.5 1.5 0 0 0 4 5.5v3a.5.5 0 0 1-1 0v-3A2.5 2.5 0 0 1 5.5 3H11z" />{props.children}</SvgRoot>;
});
export default IconRepeatOne;
