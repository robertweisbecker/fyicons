import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBriefcase = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBriefcase(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="briefcase"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.7 12.5h6.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874c.218-.428.218-.988.218-2.108V6.7c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C12.98 3.5 12.42 3.5 11.3 3.5H4.7c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C1.5 5.02 1.5 5.58 1.5 6.7v2.6c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.428.218.988.218 2.108.218" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 7.5h9a2 2 0 1 0 0-4h-9a2 2 0 1 0 0 4" /><path stroke="currentColor" strokeLinejoin="round" d="M10.5 4V2.5a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1V4" /><path stroke="currentColor" strokeLinecap="round" d="M6.5 9.25v-1.5a.25.25 0 0 1 .25-.25h2.5a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-2.5a.25.25 0 0 1-.25-.25Z" />{props.children}</SvgRoot>;
});
export default IconBriefcase;
