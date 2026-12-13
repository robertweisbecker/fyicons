import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSheet = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSheet(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sheet"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 4.5h-9a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1H13a1.5 1.5 0 0 0 0-3h-1" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 11V4.5a2 2 0 0 0-2-2h-1v7h.5" />{props.children}</SvgRoot>;
});
export default IconSheet;
