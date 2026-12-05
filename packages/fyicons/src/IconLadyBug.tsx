import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLadybug = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLadybug(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="ladybug"><path fill="currentColor" d="M10 3v1H6V3a2 2 0 1 1 4 0" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 3.5 4 5m8 7 1.5 1.5" /><circle cx={8} cy={7} r={1} fill="currentColor" /><ellipse cx={4.125} cy={7} fill="currentColor" rx={0.875} ry={1} /><circle cx={6} cy={10} r={1} fill="currentColor" /><ellipse cx={11.875} cy={7} fill="currentColor" rx={0.875} ry={1} /><circle cx={10} cy={10} r={1} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 8.5h2m-13 0h2M12 5l1.5-1.5m-11 10L4 12m8.5-3.5c0 1.222-.56 2.817-.995 3.873-.29.7-.984 1.127-1.741 1.127H9.5l-1.5-1-1.5 1h-.264c-.757 0-1.452-.427-1.74-1.127C4.06 11.317 3.5 9.722 3.5 8.5c0-3.179 1.5-5 4.5-5s4.5 1.821 4.5 5" />{props.children}</SvgRoot>;
});
export default IconLadybug;
