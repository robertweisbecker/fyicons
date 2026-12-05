import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconApple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconApple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="apple"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5 1.389.833c.66.396 1.51.319 1.98-.29 1.86-2.412 3.565-6.947.13-8.293-.678-.266-1.6-.05-2.327.216a3.43 3.43 0 0 1-2.344 0C6.1 5.7 5.178 5.484 4.5 5.75c-3.435 1.346-1.73 5.88.131 8.292.47.61 1.32.687 1.98.291z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.5 6v-.5a2 2 0 0 0-2-2" /><path fill="currentColor" d="M12 1h-2a2 2 0 0 0-2 2v2a1 1 0 0 0 1 1V4a3 3 0 0 0 3-3" />{props.children}</SvgRoot>;
});
export default IconApple;
