import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber9Alt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber9Alt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-9-alt"><path stroke="currentColor" strokeLinecap="round" d="M4.342 12.156c.95 1.013 1.845 1.344 3.062 1.344 1.392 0 2.72-1.048 3.42-2.444 1.363-2.715.888-8.556-3.5-8.556" /><path stroke="currentColor" strokeLinecap="round" d="M7.45 9.5C5.584 9.5 3.823 8.1 3.823 6s1.76-3.5 3.625-3.5 3.625 1.4 3.625 3.5-1.76 3.5-3.625 3.5Z" />{props.children}</SvgRoot>;
});
export default IconNumber9Alt;
