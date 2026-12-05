import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBrightnessLow = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBrightnessLow(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="brightness-low"><circle cx={13.625} cy={10.375} r={0.625} fill="currentColor" /><circle cx={11.625} cy={7.375} r={0.625} fill="currentColor" /><circle cx={8} cy={6} r={0.625} fill="currentColor" /><circle cx={4.375} cy={7.375} r={0.625} fill="currentColor" /><circle cx={2.375} cy={10.375} r={0.625} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 10.5h-5" />{props.children}</SvgRoot>;
});
export default IconBrightnessLow;
