import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCouch = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCouch(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="couch"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 12.5v.5a.5.5 0 0 1-1 0v-.5m-9 0v.5a.5.5 0 0 1-1 0v-.5m9-4.5a1.5 1.5 0 0 1 3 0v2.5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V8a1.5 1.5 0 1 1 3 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 10.5V9.25a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 .75.75v1.25z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.75} d="M8 8.5v2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 6.5v-1a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v1" />{props.children}</SvgRoot>;
});
export default IconCouch;
