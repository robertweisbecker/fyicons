import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBasket = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBasket(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="basket"><path fill="currentColor" d="m13 9.5-.082-.493a.5.5 0 0 0-.386.317zm-10 0 .468-.176-.101-.27-.285-.047zm9-5V5zm-.135 8.027-.468-.176zM13 9.5l-.468-.176-1.135 3.027.468.176.468.175 1.135-3.026zm-2.54 4V13H5.54v1h4.92zm-6.325-.973.468-.176-1.135-3.027L3 9.5l-.468.176 1.135 3.026zM14.5 7.729h.5V6.5h-1v1.23zM1.5 6.5H1v1.23h1V6.5zm11-2V4H12v1h.5zm-.5 0V4H3.5v1H12zM1.5 7.73H1c0 1.121.811 2.079 1.918 2.263L3 9.5l.082-.493A1.295 1.295 0 0 1 2 7.729zm13-1.23h.5A2.5 2.5 0 0 0 12.5 4v1A1.5 1.5 0 0 1 14 6.5zm-1.5 3 .082.493A2.295 2.295 0 0 0 15 7.73h-1c0 .633-.458 1.174-1.082 1.278zm-7.46 4V13a1 1 0 0 1-.937-.649l-.468.176-.468.175A2 2 0 0 0 5.54 14zm-4.04-7H2A1.5 1.5 0 0 1 3.5 5V4A2.5 2.5 0 0 0 1 6.5zm10.365 6.027-.468-.176a1 1 0 0 1-.937.649v1a2 2 0 0 0 1.873-1.298z" /><circle cx={11.001} cy={7} r={1} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11 7 9.5 2.5" /><circle cx={5} cy={7} r={1} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m5 7 1.5-4.5" />{props.children}</SvgRoot>;
});
export default IconBasket;
