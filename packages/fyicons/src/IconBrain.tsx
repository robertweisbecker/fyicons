import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBrain = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBrain(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="brain"><path stroke="currentColor" strokeLinejoin="round" d="M9.75 1.5a2.75 2.75 0 0 1 2.74 2.548A2.5 2.5 0 0 1 14.5 6.5c0 .563-.19 1.081-.504 1.5.315.418.504.937.504 1.5a2.5 2.5 0 0 1-2.01 2.45A2.747 2.747 0 0 1 8 13.87a2.748 2.748 0 0 1-4.49-1.92A2.5 2.5 0 0 1 2.003 8 2.5 2.5 0 0 1 1.5 6.5c0-1.212.864-2.224 2.01-2.452a2.748 2.748 0 0 1 4.489-1.92A2.74 2.74 0 0 1 9.75 1.5Z" /><path stroke="currentColor" strokeLinecap="round" d="M8.002 4.5v1m-.001 2v1M8 10.5v1" />{props.children}</SvgRoot>;
});
export default IconBrain;
