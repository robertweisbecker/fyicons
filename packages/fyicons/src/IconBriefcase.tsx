import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBriefcase = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBriefcase(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="briefcase"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.7 12.5h6.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874c.218-.428.218-.988.218-2.108V5.1c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C13.74 3.5 13.46 3.5 12.9 3.5H3.1c-.56 0-.84 0-1.054.109a1 1 0 0 0-.437.437C1.5 4.26 1.5 4.54 1.5 5.1v4.2c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.428.218.988.218 2.108.218" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.1 7.5h9.8c.56 0 .84 0 1.054-.109a1 1 0 0 0 .437-.437c.109-.214.109-.494.109-1.054v-.8c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C13.74 3.5 13.46 3.5 12.9 3.5H3.1c-.56 0-.84 0-1.054.109a1 1 0 0 0-.437.437C1.5 4.26 1.5 4.54 1.5 5.1v.8c0 .56 0 .84.109 1.054a1 1 0 0 0 .437.437C2.26 7.5 2.54 7.5 3.1 7.5" /><path stroke="currentColor" strokeLinejoin="round" d="M10.5 4V2.5a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1V4" /><path stroke="currentColor" strokeLinecap="round" d="M6.5 9.25v-1.5a.25.25 0 0 1 .25-.25h2.5a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-2.5a.25.25 0 0 1-.25-.25Z" />{props.children}</SvgRoot>;
});
export default IconBriefcase;
