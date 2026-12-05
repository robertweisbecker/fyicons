import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookReading = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookReading(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-reading"><path stroke="currentColor" strokeLinejoin="round" d="M8 5.5a3 3 0 0 1 3-3h2.5a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2.671a3 3 0 0 0-2.809 1.947L8 14.5l-.17-.342A3 3 0 0 0 5.145 12.5H2.5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h2m3.5 12v-9m0 9s-.432-3.241-2.904-4.702c-.347-.205-.596-.56-.596-.965V2.5m3.5 3C8 2.755 6.744.847 4.998.543 4.726.495 4.5.723 4.5 1v1.5" />{props.children}</SvgRoot>;
});
export default IconBookReading;
