import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBowlChopsticks = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBowlChopsticks(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bowl-chopsticks"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 14.5h-7m3.5-6 6.5-4m-7 4 3-7m-2.667 13h.334A5.333 5.333 0 0 0 13.5 9.167a.667.667 0 0 0-.667-.667H3.167a.667.667 0 0 0-.667.667A5.333 5.333 0 0 0 7.833 14.5" />{props.children}</SvgRoot>;
});
export default IconBowlChopsticks;
