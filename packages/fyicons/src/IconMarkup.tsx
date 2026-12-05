import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMarkup = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMarkup(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="markup"><path stroke="currentColor" strokeLinecap="round" d="M2.5 2.5h2m-2 12h2m0-9h1m6 0h1m-5.004 0h2m-4.998 6h1m6 0h1m-5 0h2m4.002-3h.999m-10.005 0H6.49m2.01 0h3" />{props.children}</SvgRoot>;
});
export default IconMarkup;
