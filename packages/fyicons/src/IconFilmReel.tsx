import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFilmReel = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFilmReel(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="film-reel"><path stroke="currentColor" strokeLinecap="round" d="M8 13.5h6.5" /><path fill="currentColor" d="M7.5 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9m0 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2M5 6.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m5 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2M7.5 7a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m0-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2" /><circle cx={7.5} cy={7.5} r={6} stroke="currentColor" />{props.children}</SvgRoot>;
});
export default IconFilmReel;
