import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPointerTerminal = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPointerTerminal(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pointer-terminal"><g clipPath={"url(#" + idPrefix + "clip0_2231_2667)"}><path fill="currentColor" d="M10.348 7.859c.898-.307.904-1.575.009-1.89L2.479 3.196a1 1 0 0 0-1.274 1.28l2.798 7.839c.319.894 1.587.882 1.89-.018L7 9z" /></g><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 11.5h5" /><defs><clipPath id={idPrefix + "clip0_2231_2667"}><path fill="white" d="M-1.5.5h16v16h-16z" /></clipPath></defs>{props.children}</SvgRoot>;
});
export default IconPointerTerminal;
