import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSchool = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSchool(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="school"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 7.5c-.569-.448-.987-1.075-1.293-1.734C11.405 4.042 9.901 2.5 8 2.5S4.594 4.042 3.793 5.766C3.487 6.425 3.069 7.052 2.5 7.5m7 6h-3V11a1.5 1.5 0 0 1 3 0z" /><circle cx={8} cy={6} r={1.25} fill="currentColor" /><path fill="currentColor" d="M11 1v2h2.5a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 1.5v3m1 2v6a1 1 0 0 1-1 1h-2m-6-7v6a1 1 0 0 0 1 1h2" />{props.children}</SvgRoot>;
});
export default IconSchool;
