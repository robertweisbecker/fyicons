import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBarCode = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBarCode(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bar-code"><rect width={1} height={8} x={1} y={4} fill="currentColor" rx={0.25} /><rect width={2} height={8} x={3} y={4} fill="currentColor" rx={0.25} /><rect width={1} height={8} x={6} y={4} fill="currentColor" rx={0.25} /><rect width={1} height={8} x={8} y={4} fill="currentColor" rx={0.25} /><rect width={1} height={8} x={14} y={4} fill="currentColor" rx={0.25} /><rect width={2} height={8} x={11} y={4} fill="currentColor" rx={0.25} />{props.children}</SvgRoot>;
});
export default IconBarCode;
