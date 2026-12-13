import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFilePdf = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFilePdf(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-pdf"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 11.5c0-1.007-.643-1.993-1.754-1.993H6.5v3.986h1.246c.897 0 1.754-.986 1.754-1.993m4.5-2h-2.5v2.2m0 0v1.8m0-1.8h2m-11 .5V9.5h1.15a1.35 1.35 0 1 1 0 2.7zm0 0v1.3" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V8h-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v5H3V3a2 2 0 0 1 2-2z" />{props.children}</SvgRoot>;
});
export default IconFilePdf;
