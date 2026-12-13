import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFolderUser = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFolderUser(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="folder-user"><path fill="currentColor" d="M5.672 2a2.5 2.5 0 0 1 1.767.732L8.707 4H12.5A2.5 2.5 0 0 1 15 6.5v5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zM3.5 3A1.5 1.5 0 0 0 2 4.5v7A1.5 1.5 0 0 0 3.5 13h1.674a2.998 2.998 0 0 1 5.652 0H12.5a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 12.5 5h-4a.5.5 0 0 1-.354-.146L6.732 3.439A1.5 1.5 0 0 0 5.672 3zM8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4" />{props.children}</SvgRoot>;
});
export default IconFolderUser;
