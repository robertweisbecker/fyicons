import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldUserSolid = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldUserSolid(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-user-solid"><path fill="currentColor" d="M7.324 1.243a2 2 0 0 1 1.352 0l4.33 1.555A1.5 1.5 0 0 1 14 4.21v3.419a6.5 6.5 0 0 1-2.731 5.297L8.58 14.839l-.136.08a.99.99 0 0 1-.888 0l-.136-.08-2.689-1.914A6.5 6.5 0 0 1 2 7.63V4.21c0-.632.398-1.197.993-1.411zm1.014.941a1 1 0 0 0-.676 0L3.331 3.74A.5.5 0 0 0 3 4.21v3.42a5.5 5.5 0 0 0 2.097 4.317C5.444 10.906 6.702 10 8 10s2.555.907 2.902 1.947A5.5 5.5 0 0 0 13 7.629v-3.42a.5.5 0 0 0-.331-.47zM8 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4" />{props.children}</SvgRoot>;
});
export default IconShieldUserSolid;
