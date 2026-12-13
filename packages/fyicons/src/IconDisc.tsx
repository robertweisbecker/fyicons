import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDisc = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDisc(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="disc"><circle cx={8} cy={8} r={6.5} stroke="currentColor" /><path stroke="currentColor" d="M5.5 8a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Z" /><circle cx={8} cy={8} r={1} fill="currentColor" /><path fill="currentColor" d="M11 2.804a6 6 0 0 1 2.796 3.643l-3.478.932A2.4 2.4 0 0 0 9.2 5.922zM5 13.196a6 6 0 0 1-2.796-3.643l3.478-.932A2.4 2.4 0 0 0 6.8 10.078z" />{props.children}</SvgRoot>;
});
export default IconDisc;
