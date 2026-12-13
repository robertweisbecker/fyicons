import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFolderBadgePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFolderBadgePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="folder-badge-plus"><path fill="currentColor" d="M5.672 2a2.5 2.5 0 0 1 1.767.732L8.707 4H12.5A2.5 2.5 0 0 1 15 6.5v2.552A3.5 3.5 0 0 1 10.052 14H3.5A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zM12.5 9a.5.5 0 0 0-.5.5v1.495h-1.5a.5.5 0 0 0 0 1H12V13.5a.5.5 0 0 0 1 0v-1.505h1.5a.5.5 0 0 0 0-1H13V9.5a.5.5 0 0 0-.5-.5m-9-6A1.5 1.5 0 0 0 2 4.5v7A1.5 1.5 0 0 0 3.5 13h5.837a3.5 3.5 0 0 1 4.674-4.658L14 8.336V6.5A1.5 1.5 0 0 0 12.5 5h-4a.5.5 0 0 1-.354-.146L6.732 3.439A1.5 1.5 0 0 0 5.672 3z" />{props.children}</SvgRoot>;
});
export default IconFolderBadgePlus;
