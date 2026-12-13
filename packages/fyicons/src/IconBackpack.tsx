import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBackpack = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBackpack(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="backpack"><path fill="currentColor" d="M9.497 3a3.5 3.5 0 0 1 3.5 3.5V13a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V6.5a3.5 3.5 0 0 1 3.5-3.5zm-5.5 10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V8.07A10.7 10.7 0 0 1 10 8.755v2.244a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8.755a10.6 10.6 0 0 1-2.004-.69zM9 8.937q-.484.061-.999.063c-.343 0-.678-.024-1-.063V11h2zM6.497 4a2.5 2.5 0 0 0-2.5 2.5v.451l.09.049c.216.11.533.26.922.408.784.3 1.846.592 2.992.592 1.147 0 2.21-.293 2.993-.592.39-.149.706-.298.922-.408l.08-.043V6.5a2.5 2.5 0 0 0-2.5-2.5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 3.5V3a1.5 1.5 0 1 0-3 0v.5zm-1 2h-1" />{props.children}</SvgRoot>;
});
export default IconBackpack;
