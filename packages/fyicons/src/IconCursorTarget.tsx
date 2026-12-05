import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCursorTarget = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCursorTarget(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="cursor-target"><path fill="currentColor" d="M8.417 9.084a.5.5 0 0 1 .643-.647l4.717 1.789a.5.5 0 0 1 .176.82l-.955.955 1.647 1.646a.5.5 0 0 1 .001.707l-.292.293a.5.5 0 0 1-.708 0L12 13.001l-.956.955a.5.5 0 0 1-.82-.174z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.434 14.475a6.5 6.5 0 1 1 7.041-5.908" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.482 11.462a3.5 3.5 0 1 1 3.981-3.97" />{props.children}</SvgRoot>;
});
export default IconCursorTarget;
