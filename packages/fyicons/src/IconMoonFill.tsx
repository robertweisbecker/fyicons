import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMoonFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMoonFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="moon-fill"><path fill="currentColor" d="M6.731 1.117a.5.5 0 0 1 .515.756 5 5 0 0 0 6.88 6.88.501.501 0 0 1 .757.515A7 7 0 0 1 1 8a7 7 0 0 1 5.731-6.883" />{props.children}</SvgRoot>;
});
export default IconMoonFill;
