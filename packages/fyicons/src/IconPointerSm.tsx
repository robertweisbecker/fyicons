import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPointerSm = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPointerSm(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pointer-sm"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8.5 8.5 3.348-1.141c.898-.307.904-1.575.009-1.89L3.979 2.696a1 1 0 0 0-1.274 1.28l2.798 7.839c.319.894 1.587.882 1.89-.018z" />{props.children}</SvgRoot>;
});
export default IconPointerSm;
