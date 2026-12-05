import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWifiSlash = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWifiSlash(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="wifi-slash"><path fill="currentColor" d="M8 11c.434 0 .842.112 1.197.308.254.14.265.48.06.686l-.902.902a.5.5 0 0 1-.707 0l-.905-.904c-.205-.205-.194-.546.06-.686A2.5 2.5 0 0 1 8 11m0-4a5.98 5.98 0 0 1 4.02 1.547.47.47 0 0 1 .003.68c-.2.2-.524.192-.736.007A4.98 4.98 0 0 0 8 8a4.98 4.98 0 0 0-3.287 1.232.54.54 0 0 1-.736-.006.47.47 0 0 1 .004-.68A5.98 5.98 0 0 1 8 7m0-4a9.96 9.96 0 0 1 6.844 2.713.48.48 0 0 1 .002.692.52.52 0 0 1-.723.003A8.96 8.96 0 0 0 8 4a8.97 8.97 0 0 0-6.123 2.406.52.52 0 0 1-.723-.003.48.48 0 0 1 .003-.692A9.96 9.96 0 0 1 8 3" /><path stroke="currentColor" strokeLinecap="round" d="m13.5 13.5-12-12" />{props.children}</SvgRoot>;
});
export default IconWifiSlash;
