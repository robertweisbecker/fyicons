import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconReceiptFront = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconReceiptFront(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="receipt-front"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m6.5 14.5 1.5-2 1.5 2 1.5-2 1.5 2V3A1.5 1.5 0 0 0 11 1.5H5A1.5 1.5 0 0 0 3.5 3v11.5l1.5-2zm-1-10h2m-2 3h2m2-3h1m-1 3h1" />{props.children}</SvgRoot>;
});
export default IconReceiptFront;
