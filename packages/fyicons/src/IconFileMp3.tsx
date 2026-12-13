import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileMp3 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileMp3(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-mp3"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 13.5v-4l2 2.36 2-2.36v4m2-1.3V9.5h1.4a1.35 1.35 0 1 1 0 2.7zm0 0v1.3m4.5-.351c.216.311.633.521 1.095.521.69 0 1.238-.467 1.238-1.043s-.547-1.042-1.238-1.042c.69 0 1.238-.467 1.238-1.043S13.786 9.5 13.095 9.5c-.463 0-.879.21-1.095.521" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V8h-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v5H3V3a2 2 0 0 1 2-2z" />{props.children}</SvgRoot>;
});
export default IconFileMp3;
