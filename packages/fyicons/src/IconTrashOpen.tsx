import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrashOpen = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrashOpen(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="trash-open"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m3.5 2.5 10 2" /><path stroke="currentColor" d="m10.725 3.968-.16-1.054a1.5 1.5 0 0 0-1.197-1.247l-1.43-.278a1.5 1.5 0 0 0-1.578.707l-.543.918" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 7v3.5M6.25 8.75 8 7l1.75 1.75" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.5 4.5-.1 1-.72 7.199A2 2 0 0 1 9.69 14.5H6.31a2 2 0 0 1-1.99-1.801L3.6 5.5" />{props.children}</SvgRoot>;
});
export default IconTrashOpen;
