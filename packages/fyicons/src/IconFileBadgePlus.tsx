import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileBadgePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileBadgePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-badge-plus"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06v2.093a4.5 4.5 0 0 0-1-.229V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2.759c.253.378.561.715.914 1H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM11.5 8a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 1.125a.375.375 0 0 0-.375.375v1.62H9.5a.375.375 0 0 0 0 .75h1.625v1.63a.375.375 0 0 0 .75 0v-1.63H13.5a.375.375 0 0 0 0-.75h-1.625V9.5a.375.375 0 0 0-.375-.375" />{props.children}</SvgRoot>;
});
export default IconFileBadgePlus;
