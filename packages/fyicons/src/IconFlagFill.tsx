import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlagFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlagFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flag-fill"><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 11.25s-1.5.904-4.5-1c-2.73-1.915-4.5.25-4.5.25v-7S5.27 1.335 8 3.25c3 1.904 4.5 1.25 4.5 1.25z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.5 14.5v-13" />{props.children}</SvgRoot>;
});
export default IconFlagFill;
