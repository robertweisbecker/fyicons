import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWrenchTilt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWrenchTilt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="wrench-tilt"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.474 5.347a3.536 3.536 0 0 1-4.681 3.977l-3.914 4.565a1.964 1.964 0 1 1-2.77-2.77l4.567-3.914a3.536 3.536 0 0 1 3.976-4.68L9.515 4.573a1.407 1.407 0 0 0 1.912 1.912z" /><circle cx={3.624} cy={12.375} r={0.625} fill="currentColor" />{props.children}</SvgRoot>;
});
export default IconWrenchTilt;
