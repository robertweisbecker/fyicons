import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileEdit = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileEdit(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-edit"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V7l-1 1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2v1H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm4.487 11.03-2.19 2.19c-.499.5-1.176.78-1.883.78H9v-.25c0-.707.28-1.384.78-1.884l2.19-2.19zm0-2.707a.957.957 0 0 1 1.354 1.354l-.647.646-1.353-1.353z" />{props.children}</SvgRoot>;
});
export default IconFileEdit;
