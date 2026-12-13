import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileMov = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileMov(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-mov"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 13.5v-4l2 2.95 2-2.95v4M7 11.496c0-.96.493-2.063 1.75-2.063s1.75 1.103 1.75 2.063-.493 2.062-1.75 2.062S7 12.455 7 11.496M11.5 9.5l1.5 4 1.5-4" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V8h-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v5H3V3a2 2 0 0 1 2-2z" />{props.children}</SvgRoot>;
});
export default IconFileMov;
