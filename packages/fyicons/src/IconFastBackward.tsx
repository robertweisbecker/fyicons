import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFastBackward = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFastBackward(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fast-backward"><path fill="currentColor" d="M15 3.87a.966.966 0 0 0-1.502-.803L9 6.065V3.872a.967.967 0 0 0-1.38-.874l-.123.07L1.31 7.195a.966.966 0 0 0 0 1.607l6.188 4.13A.967.967 0 0 0 9 12.127V9.933l4.498 3A.966.966 0 0 0 15 12.128zm-1 8.195L9 8.731V7.267l5-3.334zm-6 0L1.906 8 8 3.934z" />{props.children}</SvgRoot>;
});
export default IconFastBackward;
