import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrashFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrashFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="trash-fill"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 4.5h11" /><path stroke="currentColor" d="m10.499 4.5-.44-1.847A1.5 1.5 0 0 0 8.6 1.5H7.398a1.5 1.5 0 0 0-1.46 1.153L5.5 4.5" /><path fill="currentColor" d="M11.946 4a1 1 0 0 1 .995 1.1l-.763 7.648A2.5 2.5 0 0 1 9.689 15H6.31a2.5 2.5 0 0 1-2.487-2.251l-.765-7.65A1 1 0 0 1 4.052 4zM6.5 7a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 1 0v-3a.5.5 0 0 0-.5-.5m2.999 0a.5.5 0 0 0-.5.5l.001 3a.5.5 0 0 0 1 0l-.001-3a.5.5 0 0 0-.5-.5" />{props.children}</SvgRoot>;
});
export default IconTrashFill;
