import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconProgressTaskDone = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconProgressTaskDone(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="progress-task-done"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m0 1a5 5 0 1 1 0 10A5 5 0 0 1 8 3m1.777 3.084a.5.5 0 0 0-.693.139L7.422 8.715 6.354 7.646a.5.5 0 0 0-.708.708l1.5 1.5a.502.502 0 0 0 .77-.077l2-3a.5.5 0 0 0-.139-.693" />{props.children}</SvgRoot>;
});
export default IconProgressTaskDone;
