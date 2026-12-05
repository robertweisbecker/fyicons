import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconKbdSpace = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconKbdSpace(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="kbd-space"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 10.5v3h-13v-3" />{props.children}</SvgRoot>;
});
export default IconKbdSpace;
