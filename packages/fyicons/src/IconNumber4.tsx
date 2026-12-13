import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber4 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber4(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-4"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.5 10.41-7.75.085a.25.25 0 0 1-.203-.399l5.502-7.482a.25.25 0 0 1 .451.148V13.5" />{props.children}</SvgRoot>;
});
export default IconNumber4;
