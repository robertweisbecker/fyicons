import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHomeFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHomeFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="home-fill"><path fill="currentColor" d="M6.586 1.707a2 2 0 0 1 2.829 0l5.232 5.232A1.208 1.208 0 0 1 13.793 9h-.792v3.501a1.5 1.5 0 0 1-1.5 1.5H9.5v-2.5a1.5 1.5 0 0 0-3 0V14H4.501a1.5 1.5 0 0 1-1.5-1.5L3.002 9h-.794a1.207 1.207 0 0 1-.854-2.06z" />{props.children}</SvgRoot>;
});
export default IconHomeFill;
