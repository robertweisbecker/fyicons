import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMoonStarFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMoonStarFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="moon-star-fill"><path fill="currentColor" d="M6.731 1.116a.5.5 0 0 1 .515.756 5 5 0 0 0 6.88 6.88.501.501 0 0 1 .757.516A7 7 0 1 1 6.73 1.116m5.127 1.416.403-1.277a.25.25 0 0 1 .477 0l.403 1.277a.5.5 0 0 0 .327.326l1.278.404a.25.25 0 0 1 0 .476l-1.278.404a.5.5 0 0 0-.327.326l-.403 1.277a.25.25 0 0 1-.477 0l-.403-1.277a.5.5 0 0 0-.326-.326l-1.277-.404a.25.25 0 0 1 0-.476l1.277-.404a.5.5 0 0 0 .326-.326" />{props.children}</SvgRoot>;
});
export default IconMoonStarFill;
