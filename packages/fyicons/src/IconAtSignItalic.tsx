import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAtSignItalic = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAtSignItalic(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="at-sign-italic"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 13.5c-1.743 1.119-4.39 1.313-6.567-.43a6.5 6.5 0 0 1-1.8-7.864c1.256-2.64 4.294-4.53 7.74-3.56 3.46.975 4.245 3.733 4.377 4.978.305 2.88-1.67 4.885-3.387 3.786-1.21-.958-.863-2.95-.363-4.862m-.501 2.557C9.818 9.88 8.351 11 7.052 10.733c-1.37-.281-2.128-1.978-1.514-3.625.49-1.313 1.681-2.137 2.868-1.803 1.12.315 1.726 1.5 1.593 2.8" />{props.children}</SvgRoot>;
});
export default IconAtSignItalic;
