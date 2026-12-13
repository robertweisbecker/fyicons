import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileAudio = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileAudio(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-audio"><path fill="currentColor" d="M7.126 7.733A.5.5 0 0 1 8 8.065v3.87a.5.5 0 0 1-.874.332L6 11h-.5a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5H6zM9 8a2 2 0 0 1 0 4v-.5a1.5 1.5 0 0 0 0-3zm0 1.125a.875.875 0 0 1 0 1.75v-.5a.375.375 0 0 0 0-.75z" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2z" />{props.children}</SvgRoot>;
});
export default IconFileAudio;
