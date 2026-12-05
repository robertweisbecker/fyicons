import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLightbulbSm = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLightbulbSm(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="lightbulb-sm"><path stroke="currentColor" d="M8 3.5a4 4 0 0 1 3.137 6.481c-.49.619-.987 1.269-1.142 2.043l-.334 1.672a1 1 0 0 1-.98.804H7.319a1 1 0 0 1-.98-.804l-.335-1.673c-.155-.774-.65-1.423-1.14-2.041A4 4 0 0 1 8 3.5Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10 11.5H6m2-10v-1m3.89 2.61.706-.706M13.5 6.5h1m-12 0h-1m2.61-3.39-.706-.706" />{props.children}</SvgRoot>;
});
export default IconLightbulbSm;
