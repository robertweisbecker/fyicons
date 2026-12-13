import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSearch = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSearch(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="search"><path fill="currentColor" d="M10.044 10.042a1 1 0 0 1 1.414 0l2.251 2.25a1 1 0 0 1-1.414 1.415l-2.251-2.251a1 1 0 0 1 0-1.415" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M11.5 6.5a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z" />{props.children}</SvgRoot>;
});
export default IconSearch;
