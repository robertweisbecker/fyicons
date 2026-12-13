import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSparkleFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSparkleFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sparkle-fill"><path fill="currentColor" d="M8.003 1.094a.67.67 0 0 1 .657.535l.105.51a6.54 6.54 0 0 0 5.157 5.099l.669.13a.645.645 0 0 1 0 1.264l-.67.13a6.54 6.54 0 0 0-5.156 5.1l-.105.509a.672.672 0 0 1-1.314 0l-.105-.508a6.54 6.54 0 0 0-5.157-5.1l-.669-.13a.644.644 0 0 1 0-1.265l.669-.13a6.54 6.54 0 0 0 5.157-5.1l.105-.509a.67.67 0 0 1 .657-.535" />{props.children}</SvgRoot>;
});
export default IconSparkleFill;
