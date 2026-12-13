import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileMp4 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileMp4(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-mp4"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 13.5v-4l2 2.36 2-2.36v4m2-1.3V9.5h1.4a1.35 1.35 0 1 1 0 2.7zm0 0v1.3m6.938-3-.001 2m0 0H11.5L14 9m.437 3.5v1m0-1h.813" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V8h-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v5H3V3a2 2 0 0 1 2-2z" />{props.children}</SvgRoot>;
});
export default IconFileMp4;
