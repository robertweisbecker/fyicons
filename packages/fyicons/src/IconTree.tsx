import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTree = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTree(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="tree"><path stroke="currentColor" strokeLinejoin="round" d="M6.5 12.5V14a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1.5m2.001-6.999c-.005.006-.376.477-1.11.89L12.5 8.5c-.007.012-.404.702-1.417 1.269L12.5 11.5s-1.286 1-4.5 1c-3.176 0-4.469-.976-4.499-.999l1.415-1.73C3.911 9.208 3.514 8.524 3.501 8.5l2.11-2.11c-.726-.408-1.096-.872-1.11-.89l3.5-4z" />{props.children}</SvgRoot>;
});
export default IconTree;
