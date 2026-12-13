import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAir = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAir(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="air"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 1.5c0 .837-.576 1.563-1.391 1.754L4.928 4.7A1.85 1.85 0 0 0 3.5 6.5m9-1c0 .837-.576 1.563-1.391 1.754L4.928 8.7A1.85 1.85 0 0 0 3.5 10.5m9-1c0 .837-.576 1.563-1.391 1.754L4.928 12.7A1.85 1.85 0 0 0 3.5 14.5" />{props.children}</SvgRoot>;
});
export default IconAir;
