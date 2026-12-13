import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconKeylines = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconKeylines(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="keylines"><path stroke="currentColor" strokeLinejoin="round" d="M5.1 14.5h5.8c.56 0 .84 0 1.054-.109a1 1 0 0 0 .437-.437c.109-.214.109-.494.109-1.054V3.1c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C11.74 1.5 11.46 1.5 10.9 1.5H5.1c-.56 0-.84 0-1.054.109a1 1 0 0 0-.437.437C3.5 2.26 3.5 2.54 3.5 3.1v9.8c0 .56 0 .84.109 1.054a1 1 0 0 0 .437.437c.214.109.494.109 1.054.109Z" /><path stroke="currentColor" strokeLinejoin="round" d="M3.1 12.5h9.8c.56 0 .84 0 1.054-.109a1 1 0 0 0 .437-.437c.109-.214.109-.494.109-1.054V5.1c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C13.74 3.5 13.46 3.5 12.9 3.5H3.1c-.56 0-.84 0-1.054.109a1 1 0 0 0-.437.437C1.5 4.26 1.5 4.54 1.5 5.1v5.8c0 .56 0 .84.109 1.054a1 1 0 0 0 .437.437c.214.109.494.109 1.054.109Z" />{props.children}</SvgRoot>;
});
export default IconKeylines;
