import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBrain = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBrain(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="brain"><path stroke="currentColor" strokeLinejoin="round" d="M10 1.5A2.5 2.5 0 0 1 12.5 4v.505a2.124 2.124 0 0 1 1.034 3.899 2.247 2.247 0 0 1-1.083 4.086A2.5 2.5 0 0 1 10 14.5c-.82 0-1.544-.396-2-1.005A2.5 2.5 0 0 1 6 14.5a2.5 2.5 0 0 1-2.452-2.011 2.25 2.25 0 0 1-1.083-4.086A2.122 2.122 0 0 1 3.5 4.505V4A2.5 2.5 0 0 1 8 2.504 2.5 2.5 0 0 1 10 1.5Z" /><path stroke="currentColor" strokeLinecap="round" d="M8.002 4.5v1m-.001 2v1M8 10.5v1" />{props.children}</SvgRoot>;
});
export default IconBrain;
