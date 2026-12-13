import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileZip = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileZip(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-zip"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164a.5.5 0 0 0-.146-.353L9.189 2.146A.5.5 0 0 0 8.836 2zm2.75 6h.5a.75.75 0 0 1 .75.75V9H7.75v1h.5a.75.75 0 0 1 .75.75V11H7.75v1h.5a.75.75 0 0 1 .75.75V13H7.25v-1H6v-.25a.75.75 0 0 1 .75-.75h.5v-1H6v-.25A.75.75 0 0 1 6.75 9h.5V8H6v-.25A.75.75 0 0 1 6.75 7h1zM8 3a1 1 0 0 1 1 1v1.493a1.5 1.5 0 1 1-3 0V4a1 1 0 0 1 1-1zM6.997 4.997h1V4h-1z" />{props.children}</SvgRoot>;
});
export default IconFileZip;
