import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCloudPlug = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCloudPlug(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cloud-plug"><path fill="currentColor" d="M9.5 6a.5.5 0 0 1 .5.5V9h.5a.5.5 0 0 1 .5.5v1A2.5 2.5 0 0 1 8.5 13v2h-1v-2A2.5 2.5 0 0 1 5 10.5v-1a.5.5 0 0 1 .5-.5H6V6.5a.5.5 0 0 1 1 0V9h2V6.5a.5.5 0 0 1 .5-.5m-3-4c.952 0 1.817.38 2.447.997a.12.12 0 0 0 .099.033Q9.269 3 9.5 3A3.5 3.5 0 0 1 13 6.5q-.002.334-.065.65a3 3 0 0 1-.78 5.846L12 13v-1a2 2 0 0 0 .255-3.983.502.502 0 0 1-.407-.667c.097-.269.152-.555.152-.85a2.5 2.5 0 0 0-2.821-2.48 1.12 1.12 0 0 1-.931-.308 2.5 2.5 0 0 0-4.07 2.71.5.5 0 0 1-.334.667A2.499 2.499 0 0 0 4 11.946v1.017a3.497 3.497 0 0 1-.907-6.665A3.5 3.5 0 0 1 6.5 1.999" />{props.children}</SvgRoot>;
});
export default IconCloudPlug;
