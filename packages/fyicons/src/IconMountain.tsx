import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMountain = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMountain(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="mountain"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 12.5v-3L9.763 1.684a.5.5 0 0 0-.693-.165L7.5 2.5l-1 4-2-2-3 5" /><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.5 9.5 3 3.25 2-5.25 5 2v3h-2l-1 2-2-1-2 1-3-2-3 1v-4z" />{props.children}</SvgRoot>;
});
export default IconMountain;
