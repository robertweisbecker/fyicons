import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArmchair = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArmchair(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="armchair"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 10.5V7a1.5 1.5 0 1 0-3 0v.035c0 .303.09.6.258.852l.406.61A2 2 0 0 1 3.5 9.605V11.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V9.606a2 2 0 0 1 .336-1.11l.406-.61c.168-.251.258-.548.258-.85V7a1.5 1.5 0 0 0-3 0v3.5zm5-2h-5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 5.5v-1a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v1m8 7v.5a.5.5 0 0 1-1 0v-.5m-5 0v.5a.5.5 0 0 1-1 0v-.5" />{props.children}</SvgRoot>;
});
export default IconArmchair;
