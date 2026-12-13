import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSmoke = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSmoke(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="smoke"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 6.5h-2V4a2.5 2.5 0 0 1 4.999-.006l.001.506" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 11a1.77 1.77 0 0 1 1.48-1.747l2.71-.451a2.166 2.166 0 0 0-.355-4.302H8.5" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M6.5 6.5H4.625a2.125 2.125 0 0 0-.264 4.233l4.743.592a1.593 1.593 0 0 1-.197 3.175H8.5" />{props.children}</SvgRoot>;
});
export default IconSmoke;
