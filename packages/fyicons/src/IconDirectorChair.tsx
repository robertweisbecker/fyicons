import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDirectorChair = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDirectorChair(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="director-chair"><path stroke="currentColor" strokeLinecap="round" d="M4.5 1.5v7m7-7v7m2 0h-11" /><path fill="currentColor" stroke="currentColor" strokeLinecap="round" d="M4.5 4.5h7v-2h-7z" /><path stroke="currentColor" strokeLinecap="round" d="m11.5 8.5-7 6m0-6 7 6" />{props.children}</SvgRoot>;
});
export default IconDirectorChair;
