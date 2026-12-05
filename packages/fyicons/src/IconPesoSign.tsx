import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPesoSign = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPesoSign(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="peso-sign"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.423h3.538a3.462 3.462 0 1 0 0-6.923H4.5zm0 0V13.5m-2-9h11m-11 3h11" />{props.children}</SvgRoot>;
});
export default IconPesoSign;
