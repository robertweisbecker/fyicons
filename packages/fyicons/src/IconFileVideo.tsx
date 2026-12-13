import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileVideo = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileVideo(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-video"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2z" /><path fill="currentColor" d="M8.25 8a.75.75 0 0 1 .75.75v.85l1.594-1.275A.25.25 0 0 1 11 8.52v2.96a.25.25 0 0 1-.406.195L9 10.4v.851a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1-.75-.75v-2.5A.75.75 0 0 1 5.75 8z" />{props.children}</SvgRoot>;
});
export default IconFileVideo;
