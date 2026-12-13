import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrashFull = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrashFull(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="trash-full"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 4.5h11m-9.946.55.766 7.65a2 2 0 0 0 1.99 1.8h3.38a2 2 0 0 0 1.99-1.801l.764-7.65a.5.5 0 0 0-.497-.549H4.052a.5.5 0 0 0-.498.55" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 4.5V2.873a1.302 1.302 0 0 0-2.375-.737L7.5 4.5m-4 0 2.149-2.149a1.67 1.67 0 0 1 1.928-.313l.623.312a.543.543 0 0 1 .209.787L7.5 4.5zm3 3v3m2.999-3 .001 3" />{props.children}</SvgRoot>;
});
export default IconTrashFull;
