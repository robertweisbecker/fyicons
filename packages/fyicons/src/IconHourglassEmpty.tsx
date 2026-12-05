import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHourglassEmpty = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHourglassEmpty(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="hourglass-empty"><path stroke="currentColor" strokeLinejoin="bevel" d="M4.5 1.5v3.038c0 1.497.882 2.854 2.25 3.462l-.468.208A3 3 0 0 0 4.5 10.95v3.55" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 1.5h-9m9 13h-9" /><path stroke="currentColor" strokeLinejoin="bevel" d="M11.5 1.5v3.038A3.79 3.79 0 0 1 9.25 8l.468.208A3 3 0 0 1 11.5 10.95v3.55" />{props.children}</SvgRoot>;
});
export default IconHourglassEmpty;
