import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileBadgePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileBadgePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-badge-plus"><path fill="currentColor" d="M7.672 1a2.5 2.5 0 0 1 1.767.732l2.829 2.829A2.5 2.5 0 0 1 13 6.328v.929a4.5 4.5 0 0 0-1-.229V6.75a.75.75 0 0 0-.75-.75H8.5A1.5 1.5 0 0 1 7 4.5V2H5a1 1 0 0 0-1 1v9.5A1.5 1.5 0 0 0 5.5 14h2.259c.253.378.561.715.914 1H5.5A2.5 2.5 0 0 1 3 12.5V3a2 2 0 0 1 2-2zM11.5 8a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 1.125a.375.375 0 0 0-.375.375v1.62H9.5a.375.375 0 0 0 0 .75h1.625v1.63a.375.375 0 0 0 .75 0v-1.63H13.5a.375.375 0 0 0 0-.75h-1.625V9.5a.375.375 0 0 0-.375-.375M8 4.5a.5.5 0 0 0 .5.5h2.75l.045.002-2.563-2.563A1.5 1.5 0 0 0 8 2.037z" />{props.children}</SvgRoot>;
});
export default IconFileBadgePlus;
