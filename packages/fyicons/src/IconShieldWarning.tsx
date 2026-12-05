import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldWarning = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldWarning(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-warning"><path fill="currentColor" d="M7.324 1.242a2 2 0 0 1 1.352 0l4.33 1.555A1.5 1.5 0 0 1 14 4.209v3.419a6.5 6.5 0 0 1-2.731 5.297L8.58 14.838l-.136.08a.99.99 0 0 1-.888 0l-.136-.08-2.689-1.913A6.5 6.5 0 0 1 2 7.628V4.209a1.5 1.5 0 0 1 .993-1.412zm1.014.942a1 1 0 0 0-.676 0L3.331 3.738A.5.5 0 0 0 3 4.21v3.419a5.5 5.5 0 0 0 2.312 4.481L8 14.023l2.688-1.914A5.5 5.5 0 0 0 13 7.628V4.209a.5.5 0 0 0-.331-.47z" /><path fill="currentColor" d="M8 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6c.212 0 .415.08.556.22.14.14.207.331.194.53l-.013.188-.224 3.375L8.5 8.5a.5.5 0 0 1-.162.331.5.5 0 0 1-.338.137.5.5 0 0 1-.338-.137A.5.5 0 0 1 7.5 8.5l-.013-.187-.224-3.376-.013-.187a.68.68 0 0 1 .194-.53A.8.8 0 0 1 8 4" />{props.children}</SvgRoot>;
});
export default IconShieldWarning;
