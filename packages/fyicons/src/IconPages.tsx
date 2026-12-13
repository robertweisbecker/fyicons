import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPages = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPages(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pages"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m10.5 11.264 1.589.224a1.275 1.275 0 0 0 1.44-1.086l.958-6.818a1.275 1.275 0 0 0-1.085-1.44l-4.491-.632a1.275 1.275 0 0 0-1.44 1.086l-.127.902" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m2.436 4.594 5.028-1.068a1.18 1.18 0 0 1 1.402.91l1.608 7.568a1.18 1.18 0 0 1-.91 1.402l-5.028 1.068a1.18 1.18 0 0 1-1.401-.91L1.526 5.996a1.18 1.18 0 0 1 .91-1.402m1.108 2.572 3.913-.832M4.044 9.166l2.445-.52" />{props.children}</SvgRoot>;
});
export default IconPages;
