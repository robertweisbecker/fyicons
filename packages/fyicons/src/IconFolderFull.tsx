import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFolderFull = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFolderFull(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="folder-full"><path fill="currentColor" d="M6.95 1.022a1.5 1.5 0 0 1 1.825.972L9.11 3h2.4c.668 0 1.233.437 1.428 1.04A2.5 2.5 0 0 1 15 6.5v5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2h.312c.144-.107.31-.191.493-.242zM2 11.5A1.5 1.5 0 0 0 3.5 13h9a1.5 1.5 0 0 0 1.5-1.5V8H2zm1.217-8.474A1.5 1.5 0 0 0 2 4.5V7h2.11l-.86-3.434a1.5 1.5 0 0 1-.034-.54m4-1.04-2.644.735a.5.5 0 0 0-.352.603L5.14 7 6 6.999v-2.5A1.5 1.5 0 0 1 7.5 3h.556l-.23-.69a.5.5 0 0 0-.608-.323M13.01 7H14v-.5a1.5 1.5 0 0 0-.991-1.41zM7.5 4a.5.5 0 0 0-.5.5V7h5.009V4.5a.5.5 0 0 0-.5-.5z" />{props.children}</SvgRoot>;
});
export default IconFolderFull;
