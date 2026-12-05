import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAsterisk = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAsterisk(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="asterisk"><path fill="currentColor" d="M8 1.001a.71.71 0 0 1 .71.749l-.297 5.534 4.646-3.023a.71.71 0 1 1 .71 1.23L8.826 8l4.943 2.51a.712.712 0 1 1-.71 1.231L8.413 8.716l.297 5.535a.711.711 0 1 1-1.42 0l.296-5.535L2.94 11.74a.71.71 0 1 1-.71-1.23L7.173 8 2.23 5.49a.71.71 0 1 1 .71-1.23l4.645 3.024L7.29 1.75A.71.71 0 0 1 8 1.001" />{props.children}</SvgRoot>;
});
export default IconAsterisk;
