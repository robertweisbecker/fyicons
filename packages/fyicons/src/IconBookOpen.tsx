import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookOpen = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookOpen(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-open"><path stroke="currentColor" strokeLinejoin="round" d="M8 5.5a3.283 3.283 0 0 1 3.271-3H13.5a1 1 0 0 1 1 1v7.9c0 .59-.508 1.056-1.098 1.052-.992-.007-2.44.077-3.402.548-.877.43-2 1.5-2 1.5S6.877 13.43 6 13c-.962-.471-2.41-.555-3.402-.548-.59.004-1.098-.462-1.098-1.052V3.5a1 1 0 0 1 1-1h2.229A3.284 3.284 0 0 1 8 5.5Zm0 9v-9" />{props.children}</SvgRoot>;
});
export default IconBookOpen;
