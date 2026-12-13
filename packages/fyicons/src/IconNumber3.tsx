import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber3 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber3(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-3"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.084 11.826a3.57 3.57 0 0 0 2.988 1.646c1.841 0 3.345-.983 3.345-2.792 0-1.59-.917-2.793-3.845-2.793C10.75 7.887 11.5 6.101 11.5 5c0-1.86-1.772-2.698-3.178-2.698-1.15 0-2.198.562-2.738 1.396" />{props.children}</SvgRoot>;
});
export default IconNumber3;
