import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCloudMoon = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCloudMoon(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cloud-moon"><path fill="currentColor" d="M11.414 2.02a3 3 0 0 0-.403 1.497 3 3 0 0 0 3.891 2.865 3.5 3.5 0 0 1-5.395 2.004 3 3 0 0 0-1.47-2.449 3.5 3.5 0 0 1 3.378-3.917" /><path stroke="currentColor" strokeLinejoin="round" d="M6.5 5.5a3 3 0 0 1 3 3h.5a2.5 2.5 0 0 1 0 5H4a2.5 2.5 0 0 1-.5-4.95V8.5a3 3 0 0 1 3-3Z" />{props.children}</SvgRoot>;
});
export default IconCloudMoon;
