import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileSm = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileSm(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-sm"><path fill="currentColor" d="M12 6.543V11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.457zM6 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V7H9a1 1 0 0 1-1-1V4z" />{props.children}</SvgRoot>;
});
export default IconFileSm;
