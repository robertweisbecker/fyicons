import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDividerV = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDividerV(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="divider-v"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 2.5v11m2.5 0H12a1.5 1.5 0 0 0 1.5-1.5V4A1.5 1.5 0 0 0 12 2.5h-1.5m-5 0H4A1.5 1.5 0 0 0 2.5 4v8A1.5 1.5 0 0 0 4 13.5h1.5" />{props.children}</SvgRoot>;
});
export default IconDividerV;
