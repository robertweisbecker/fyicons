import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArmchairSimple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArmchairSimple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="armchair-simple"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5V4A1.5 1.5 0 0 1 5 2.5h6A1.5 1.5 0 0 1 12.5 4v2.5m-7 3v-2a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1V11A1.5 1.5 0 0 0 4 12.5h8a1.5 1.5 0 0 0 1.5-1.5V7.5a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1v2zm-2 3v1m9-1v1" />{props.children}</SvgRoot>;
});
export default IconArmchairSimple;
