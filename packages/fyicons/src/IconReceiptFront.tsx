import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconReceiptFront = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconReceiptFront(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="receipt-front"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m6.5 14.5-1.345-.896a.25.25 0 0 0-.298.016l-.947.788a.25.25 0 0 1-.41-.192V3A1.5 1.5 0 0 1 5 1.5h6A1.5 1.5 0 0 1 12.5 3v11.216a.25.25 0 0 1-.41.192L11 13.5l-1.5 1-1.361-.908a.25.25 0 0 0-.278 0zm-1-10h2m-2 3h2m2-3h1m-1 3h1" />{props.children}</SvgRoot>;
});
export default IconReceiptFront;
