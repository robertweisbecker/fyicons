import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFolderTreeFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFolderTreeFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="folder-tree-fill"><path fill="currentColor" d="M2.5 1a.5.5 0 0 1 .5.5V3a1 1 0 0 0 1 1h4V3a1 1 0 0 1 1-1h1.191l.141.01a1 1 0 0 1 .754.543L11.31 3H13a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V5H4c-.365 0-.706-.1-1-.27V10a1 1 0 0 0 1 1h4v-1a1 1 0 0 1 1-1h1.191l.141.01a1 1 0 0 1 .754.543l.224.447H13a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-1H4a2 2 0 0 1-2-2V1.5a.5.5 0 0 1 .5-.5" />{props.children}</SvgRoot>;
});
export default IconFolderTreeFill;
