import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFolderZip = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFolderZip(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="folder-zip"><path fill="currentColor" d="M5.672 2a2.5 2.5 0 0 1 1.767.732L8.707 4H12.5A2.5 2.5 0 0 1 15 6.5v5a2.5 2.5 0 0 1-2.5 2.5H9.913a1.5 1.5 0 0 1-2.826 0H3.5A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zM8.75 6h.5a.75.75 0 0 1 .75.75V7H8.75v1h.5a.75.75 0 0 1 .75.75V9H8.75v1h.5a.75.75 0 0 1 .75.75V11H9a1 1 0 0 1 1 1v1h2.5a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 12.5 5H8.75zM3.5 3A1.5 1.5 0 0 0 2 4.5v7A1.5 1.5 0 0 0 3.5 13H7v-1a1 1 0 0 1 1-1h.25v-1H7v-.25A.75.75 0 0 1 7.75 9h.5V8H7v-.25A.75.75 0 0 1 7.75 7h.5V6H7v-.25A.75.75 0 0 1 7.75 5h.75a.5.5 0 0 1-.354-.146L6.732 3.439A1.5 1.5 0 0 0 5.672 3zm4.497 9.999h1v-1h-1z" />{props.children}</SvgRoot>;
});
export default IconFolderZip;
