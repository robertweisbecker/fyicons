import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSphere = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSphere(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sphere"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.63 11.25a6.5 6.5 0 0 1-11.26 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.401 2.5C9.028 1.872 8.56 1.493 8 1.493c-3.284 0-3.383 13 0 13 .573 0 1.046-.373 1.42-.993m.714-9q.108.48.185 1m-.164 6q.107-.48.18-1m.16-2q.01-.5-.004-1" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.506 6.592c-.628.373-1.006.84-1.006 1.401 0 3.284 13 3.383 13 0 0-.573-.374-1.046-.994-1.42m-9-.714a13 13 0 0 1 1-.185m6 .164a13 13 0 0 0-1-.18m-2-.16a19 19 0 0 0-1 .004" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.134 4.5c.146.643.116 1.25.116 1.25s.598-.06 1.256.088" />{props.children}</SvgRoot>;
});
export default IconSphere;
