import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldCode = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldCode(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-code"><path fill="currentColor" d="M7.324 1.242a2 2 0 0 1 1.352 0l4.33 1.555A1.5 1.5 0 0 1 14 4.209v3.419a6.5 6.5 0 0 1-2.731 5.297L8.58 14.838l-.136.08a.99.99 0 0 1-.888 0l-.136-.08-2.689-1.913A6.5 6.5 0 0 1 2 7.628v-3.42c0-.632.398-1.197.993-1.411zm1.014.941a1 1 0 0 0-.676 0L3.331 3.738a.5.5 0 0 0-.331.47v3.42c0 1.78.862 3.45 2.312 4.481L8 14.022l2.688-1.913A5.5 5.5 0 0 0 13 7.628v-3.42a.5.5 0 0 0-.331-.47zm.782 3.994a.5.5 0 0 1 .705-.055l1.75 1.5a.5.5 0 0 1 0 .76l-1.75 1.5a.501.501 0 0 1-.65-.76l1.307-1.12-1.307-1.12a.5.5 0 0 1-.055-.705M6.175 6.12a.5.5 0 0 1 .65.76L5.518 8l1.307 1.12a.5.5 0 0 1-.65.76l-1.75-1.5a.502.502 0 0 1 0-.76z" />{props.children}</SvgRoot>;
});
export default IconShieldCode;
