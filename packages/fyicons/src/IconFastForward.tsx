import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFastForward = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFastForward(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fast-forward"><path fill="currentColor" d="M7 3.872a.967.967 0 0 1 1.38-.874l.123.07 6.188 4.128a.966.966 0 0 1 0 1.608l-6.188 4.129A.967.967 0 0 1 7 12.128V9.236l-4.43 3.547A.966.966 0 0 1 1 12.03V3.971a.967.967 0 0 1 1.448-.838l.122.084L7 6.763zm1 8.193L14.094 8 8 3.935zm-6-.106L6.945 8 2 4.04z" />{props.children}</SvgRoot>;
});
export default IconFastForward;
