import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconExclamation = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconExclamation(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="exclamation"><path fill="currentColor" d="M9 2a.9.9 0 0 0-.26-.707A1.05 1.05 0 0 0 8 1c-.283 0-.553.105-.74.293A.9.9 0 0 0 7 2l.025.375.45 6.75.025.375a.5.5 0 0 0 .162.33.5.5 0 0 0 .338.138.5.5 0 0 0 .338-.137A.5.5 0 0 0 8.5 9.5l.025-.375.45-6.75zM8 14a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 8 14" />{props.children}</SvgRoot>;
});
export default IconExclamation;
