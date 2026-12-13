import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArrowsMove = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArrowsMove(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="arrows-move"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 1.5v13M1.5 8H14m-1.5-2 2 2-2 2M6 3.5l2-2 2 2m-4 9 2 2 2-2M3.5 6l-2 2 2 2" />{props.children}</SvgRoot>;
});
export default IconArrowsMove;
