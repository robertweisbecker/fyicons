import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCloudSimple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCloudSimple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cloud-simple"><path fill="currentColor" d="M8 3a4 4 0 0 1 4 4v1h.5a2.5 2.5 0 0 1 0 5H4a3 3 0 0 1 0-6 4 4 0 0 1 4-4m0 1a3 3 0 0 0-3 3v.5a.5.5 0 0 1-.5.5H4a2 2 0 0 0 0 4h8.5a1.5 1.5 0 0 0 0-3h-1a.5.5 0 0 1-.5-.5V7a3 3 0 0 0-3-3" />{props.children}</SvgRoot>;
});
export default IconCloudSimple;
