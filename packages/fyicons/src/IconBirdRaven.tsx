import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBirdRaven = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBirdRaven(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bird-raven"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.25 12.5H5.5a3 3 0 0 1-3-3v-3h-1l1.309-3.271A2.75 2.75 0 0 1 5.362 1.5H7.5v1h1.146a3 3 0 0 1 2.683 1.658l.171.342-4 1v.521c0 .565.408 1.047.965 1.14a2.89 2.89 0 0 1 2.374 2.374L11.5 13.5H9.972a4 4 0 0 1-3.578-2.211L5.5 9.5" /><circle cx={5.5} cy={3.5} r={0.75} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m11.5 11.5 2.487-2.487a1.75 1.75 0 0 0 .513-1.238V6.5l-2 1-1-1-1.25 1.25M4.5 14.5l2.5-2 .5 2" />{props.children}</SvgRoot>;
});
export default IconBirdRaven;
