import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEject = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEject(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="eject"><path fill="currentColor" d="M13 10.001a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1zm-10 3h10v-2H3zM7.2 2.266a1.25 1.25 0 0 1 1.6 0l5.96 4.965c.717.6.294 1.769-.64 1.769H1.88C.945 9 .522 7.83 1.24 7.231zm.96.768a.25.25 0 0 0-.32 0L1.881 8H14.12z" />{props.children}</SvgRoot>;
});
export default IconEject;
