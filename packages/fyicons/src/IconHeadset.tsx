import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHeadset = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHeadset(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="headset"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.749 10.5h-.75a1.5 1.5 0 0 1-1.5-1.5V8a1.5 1.5 0 0 1 1.5-1.5h.75a.75.75 0 0 1 .75.75v2.5a.75.75 0 0 1-.75.75m6.505 0h.75a1.5 1.5 0 0 0 1.5-1.5V8a1.5 1.5 0 0 0-1.5-1.5h-.75a.75.75 0 0 0-.75.75v2.5c0 .414.336.75.75.75" /><path stroke="currentColor" d="M12.5 10.5v1a2 2 0 0 1-2 2H9" /><path stroke="currentColor" d="M6.25 14.5H8.5a1 1 0 1 0 0 -2H6.25a0.75 0.75 0 0 0 -0.75 0.75v0.5C5.5 14.164 5.836 14.5 6.25 14.5zM2.5 7a5.5 5.5 0 1 1 11 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 7v1m-11-1v1" />{props.children}</SvgRoot>;
});
export default IconHeadset;
