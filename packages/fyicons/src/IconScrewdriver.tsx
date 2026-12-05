import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconScrewdriver = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconScrewdriver(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="screwdriver"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.426 14.5h.09c.311 0 .61-.117.838-.329l2.218-2.06A2.9 2.9 0 0 0 8.5 9.984c0-.267.217-.484.484-.484h.56c.814 0 1.222-.984.646-1.56L8.06 5.81c-.576-.576-1.56-.168-1.56.646v.56a.484.484 0 0 1-.484.484c-.807 0-1.578.336-2.128.928l-2.06 2.218a1.23 1.23 0 0 0-.328.837v.091A2.926 2.926 0 0 0 4.426 14.5" /><path fill="currentColor" d="M8.896 6.396a.5.5 0 1 0 .708.708L9.25 6.75zm3.708-2.292.353-.354-.707-.707-.354.353.354.354zM9.25 6.75l.354.354 3-3-.354-.354-.354-.354-3 3z" /><path fill="currentColor" d="M15 1.5V3l-2 1h-1V3l1-2h1.5zm-1.5.5-.5.5.5.5.5-.5V2z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m6.5 9.5-2 2" />{props.children}</SvgRoot>;
});
export default IconScrewdriver;
