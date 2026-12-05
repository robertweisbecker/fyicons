import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArrowsFromCenter = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArrowsFromCenter(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="arrows-from-center"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.5 8.5h-5M4 11 1.5 8.5 4 6m6.5 2.5h5M13 11l2.5-2.5L13 6" /><path stroke="currentColor" strokeLinecap="round" d="M8.5 2.5v11" />{props.children}</SvgRoot>;
});
export default IconArrowsFromCenter;
