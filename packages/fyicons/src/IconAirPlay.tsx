import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAirPlay = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAirPlay(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="air-play"><path stroke="currentColor" strokeLinecap="square" d="M12.5 11.5h1a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1" /><path fill="currentColor" stroke="currentColor" strokeLinejoin="round" d="M5.5 13.5h5l-2.5-3z" />{props.children}</SvgRoot>;
});
export default IconAirPlay;
