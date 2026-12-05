import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconErasing = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconErasing(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="erasing"><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="m7.75 13.25 6.543-6.543a1 1 0 0 0 0-1.414l-3.586-3.586a1 1 0 0 0-1.414 0L4 7 2.804 9.093a2 2 0 0 0 .405 2.485l1.874 1.672" /><path stroke="currentColor" strokeLinejoin="round" d="M9 12 4 7" /><path fill="currentColor" d="M1.501 13a.5.5 0 0 0 0 1zm1 1h.5v-1h-.5zm-1-.5v.5h1v-1h-1z" /><path stroke="currentColor" strokeLinecap="square" d="M4.501 13.5h4m1.999 0h1" /><path fill="currentColor" d="M13.5 13H13v1h.5zm1 1a.5.5 0 0 0 0-1zm-1-.5v.5h1v-1h-1z" />{props.children}</SvgRoot>;
});
export default IconErasing;
