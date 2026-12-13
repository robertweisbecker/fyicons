import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWaves = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWaves(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="waves"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m1.5 12.5.493-.431a2.47 2.47 0 0 1 3.109-.118 2.47 2.47 0 0 0 2.852.08l.09-.06a2.62 2.62 0 0 1 2.911 0c.926.616 2.14.583 3.03-.085l.515-.386m-13-3 .493-.431a2.47 2.47 0 0 1 3.109-.118 2.47 2.47 0 0 0 2.852.08l.09-.06a2.62 2.62 0 0 1 2.911 0c.926.616 2.14.583 3.03-.085L14.5 7.5m-13-3 .493-.431a2.47 2.47 0 0 1 3.109-.118 2.47 2.47 0 0 0 2.852.08l.09-.06a2.62 2.62 0 0 1 2.911 0c.926.616 2.14.583 3.03-.085L14.5 3.5" />{props.children}</SvgRoot>;
});
export default IconWaves;
