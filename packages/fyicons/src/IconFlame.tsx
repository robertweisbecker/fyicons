import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlame = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlame(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flame"><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M6.5 1.5c1.647 0 3.105 1.593 3 3.25s-1.348 2-2 3.25.25 2.5 1.5 2.5c2.25 0 2.5-3 2.5-3s1 .322 1 2.75c0 1.992-1.5 4.25-4.5 4.25s-4.5-2.25-4.5-4.25S4.65 7.027 6 5c1-1.5.5-3.5.5-3.5Z" />{props.children}</SvgRoot>;
});
export default IconFlame;
