import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSoccer = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSoccer(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="soccer"><path fill="currentColor" d="m5.372 11.379.389 2.725a6.52 6.52 0 0 1-3.566-3.18zm8.432-.454a6.52 6.52 0 0 1-3.565 3.178l.39-2.724zM10.5 6.875 9.563 10H6.437L5.5 6.875 8 5zm-6.352-.599-2.64 2.072a6.47 6.47 0 0 1 1.61-4.638zm8.734-2.565a6.47 6.47 0 0 1 1.608 4.636l-2.638-2.07zM8 1.5a6.5 6.5 0 0 1 2.606.545L8 4 5.393 2.045A6.5 6.5 0 0 1 8 1.5" /><path stroke="currentColor" d="m8 8 6-2.5M8 8 2 5.5M8 8V1.5M8 8l-4 5m4-5 4 5" /><circle cx={8} cy={8} r={6.5} stroke="currentColor" strokeLinejoin="round" />{props.children}</SvgRoot>;
});
export default IconSoccer;
