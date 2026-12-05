import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrash = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrash(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="trash"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 4.5h11" /><path stroke="currentColor" d="m10.499 4.5-.44-1.847A1.5 1.5 0 0 0 8.6 1.5H7.398a1.5 1.5 0 0 0-1.46 1.153L5.5 4.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m3.554 5.05.766 7.65a2 2 0 0 0 1.99 1.8h3.38a2 2 0 0 0 1.99-1.801l.764-7.65a.5.5 0 0 0-.497-.549H4.052a.5.5 0 0 0-.498.55M6.5 7.5v3m2.999-3 .001 3" />{props.children}</SvgRoot>;
});
export default IconTrash;
