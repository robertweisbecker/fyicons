import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSledgehammer = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSledgehammer(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sledgehammer"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m9 8-4.603 5.003a1.625 1.625 0 1 1-2.194-2.383L7.5 6.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m5.427 2.573-.75.75a.25.25 0 0 0 0 .354l6.646 6.646a.25.25 0 0 0 .354 0l2.646-2.646a.25.25 0 0 0 0-.354l-4.75-4.75a.25.25 0 0 0-.177-.073H5.604a.25.25 0 0 0-.177.073" />{props.children}</SvgRoot>;
});
export default IconSledgehammer;
