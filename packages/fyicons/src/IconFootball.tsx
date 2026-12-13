import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFootball = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFootball(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="football"><path stroke="currentColor" strokeLinejoin="round" d="M11.5 11.5c-2.19 2.19-5.98 2.249-7.866 2.12-.348-.023-.522-.035-.714-.14a1.15 1.15 0 0 1-.4-.4c-.104-.192-.116-.366-.14-.714C2.252 10.48 2.31 6.691 4.5 4.5s5.98-2.249 7.867-2.12c.347.023.521.035.713.14.146.08.321.254.4.4.105.192.117.366.14.714.129 1.885.07 5.675-2.12 7.866Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m13.25 6.75-4-4m-2.5 10.5-4-4" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10 7 9 6m-.5 2.5-1-1M7 10 6 9" />{props.children}</SvgRoot>;
});
export default IconFootball;
