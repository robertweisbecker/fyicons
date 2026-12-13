import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSigma = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSigma(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sigma"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 4.5v-2h-8l4 5.5-4 5.5h8v-2" />{props.children}</SvgRoot>;
});
export default IconSigma;
