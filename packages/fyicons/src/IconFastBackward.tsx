import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFastBackward = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFastBackward(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fast-backward"><path fill="currentColor" d="M7.618 2.998a.967.967 0 0 1 1.38.874v2.889l4.428-3.544.122-.084a.967.967 0 0 1 1.448.838v8.058a.966.966 0 0 1-1.57.754L8.998 9.238v2.89a.967.967 0 0 1-1.503.805l-6.188-4.13a.966.966 0 0 1 0-1.607l6.188-4.128zM1.904 8l6.094 4.065v-8.13zm7.147 0 4.945 3.96V4.04z" />{props.children}</SvgRoot>;
});
export default IconFastBackward;
