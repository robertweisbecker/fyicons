import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSuitcaseRollingTag = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSuitcaseRollingTag(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="suitcase-rolling-tag"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.75} d="M9.5 5.5v3" /><path fill="currentColor" d="m8 9 1.5-1.5L11 9v2.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.7 13.5h2.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874c.218-.428.218-.988.218-2.108V8.7c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C10.98 5.5 10.42 5.5 9.3 5.5H6.7c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C3.5 7.02 3.5 7.58 3.5 8.7v1.6c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.428.218.988.218 2.108.218m2.8-8v-4m0 0h-3m3 0h1m-4 0v4m0-4h-1" /><path stroke="currentColor" strokeLinecap="round" d="M11.5 13.5v.5a.5.5 0 0 1-1 0v-.5m-5 0v.5a.5.5 0 0 1-1 0v-.5" />{props.children}</SvgRoot>;
});
export default IconSuitcaseRollingTag;
