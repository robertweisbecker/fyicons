import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserPersonFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserPersonFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-person-fill"><path fill="currentColor" d="M8 10c1.93 0 3.64 1.076 4.682 2.727.678 1.074-.28 2.273-1.549 2.273H4.867c-1.27 0-2.227-1.2-1.55-2.273C4.36 11.077 6.069 10 8 10m0-8.25c1.4 0 2.75.964 2.75 2.708 0 .964-.255 1.938-.734 2.653C9.546 7.813 8.88 8.25 8 8.25s-1.547-.438-2.016-1.139c-.479-.715-.734-1.69-.734-2.653C5.25 2.714 6.6 1.75 8 1.75" />{props.children}</SvgRoot>;
});
export default IconUserPersonFill;
