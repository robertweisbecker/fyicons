import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileGif = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileGif(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-gif"><path fill="currentColor" d="M8.836 2a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V8h-1V6.164A.5.5 0 0 0 11.97 6H10.5A1.5 1.5 0 0 1 9 4.5V3.03A.5.5 0 0 0 8.836 3H5a1 1 0 0 0-1 1v4H3V4a2 2 0 0 1 2-2z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.313 10.042c-.378-.483-.778-.679-1.36-.666-1.003.02-1.753.948-1.7 2.099.05 1.097.87 1.88 1.7 1.9 1.27.028 1.797-1 1.797-1.8H5.438" /><path stroke="currentColor" strokeLinecap="round" d="M8.5 9.5v4" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13 9.5h-2.5v2m0 0v2m0-2h2" />{props.children}</SvgRoot>;
});
export default IconFileGif;
