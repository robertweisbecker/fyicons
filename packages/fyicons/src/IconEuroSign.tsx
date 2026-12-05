import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEuroSign = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEuroSign(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="euro-sign"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 6.5h8m-8 3h7" /><path stroke="currentColor" strokeLinecap="round" d="M11.689 12.462c-.738.656-1.696 1.018-2.73 1.038C6.371 13.55 4.5 10.66 4.5 8s1.87-5.514 4.46-5.5c1.023.005 1.838.27 2.54.849" />{props.children}</SvgRoot>;
});
export default IconEuroSign;
