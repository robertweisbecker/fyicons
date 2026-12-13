import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookReading = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookReading(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-reading"><path stroke="currentColor" strokeLinejoin="round" d="M8 5.5a3 3 0 0 1 3-3h2.5a1 1 0 0 1 1 1v7.9c0 .59-.508 1.056-1.098 1.052-.992-.007-2.44.077-3.402.548-.877.43-2 1.5-2 1.5S6.877 13.43 6 13c-.962-.471-2.41-.555-3.402-.548-.59.004-1.098-.462-1.098-1.052V3.5a1 1 0 0 1 1-1h2m3.5 12v-9m0 9s-.432-3.241-2.904-4.702c-.347-.205-.596-.561-.596-.965V2.5m3.5 3C8 2.755 6.744.847 4.998.543 4.726.495 4.5.723 4.5 1v1.5" />{props.children}</SvgRoot>;
});
export default IconBookReading;
