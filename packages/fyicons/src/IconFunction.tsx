import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFunction = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFunction(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="function"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 7.5h-3" /><path stroke="currentColor" d="M5 13.5h6a2.5 2.5 0 0 0 2.5-2.5V5A2.5 2.5 0 0 0 11 2.5H5A2.5 2.5 0 0 0 2.5 5v6A2.5 2.5 0 0 0 5 13.5Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m11.5 5.5-.097-.194a1.457 1.457 0 0 0-2.705.251l-1.432 5.012a1.284 1.284 0 0 1-2.142.555L5 11" />{props.children}</SvgRoot>;
});
export default IconFunction;
