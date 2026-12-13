import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalculator = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalculator(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calculator"><path fill="currentColor" d="M11 1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zm.5 9.875a.625.625 0 1 1 0 1.25.625.625 0 0 1 0-1.25m2 0a.625.625 0 1 1 0 1.25.625.625 0 0 1 0-1.25m3-1.875a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5zm-5-.125a.625.625 0 1 1 0 1.25.625.625 0 0 1 0-1.25m2 0a.625.625 0 1 1 0 1.25.625.625 0 0 1 0-1.25m-2-2a.625.625 0 1 1 0 1.25.625.625 0 0 1 0-1.25m2 0a.625.625 0 1 1 0 1.25.625.625 0 0 1 0-1.25m3 .125a.5.5 0 0 1 0 1h-1a.5.5 0 0 1 0-1zm0-5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5z" />{props.children}</SvgRoot>;
});
export default IconCalculator;
