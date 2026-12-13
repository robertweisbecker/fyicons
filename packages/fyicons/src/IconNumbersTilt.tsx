import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumbersTilt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumbersTilt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="numbers-tilt"><path fill="currentColor" d="M12.004 6.915c1.043 0 2.003.736 2.003 1.793 0 .528-.24.976-.61 1.292.37.316.61.764.61 1.293 0 1.056-.96 1.791-2.003 1.792-.705 0-1.376-.325-1.743-.866a.5.5 0 0 1 .826-.561c.158.232.499.426.917.427.633 0 1.003-.422 1.003-.793 0-.37-.37-.792-1.003-.793a.5.5 0 0 1-.1-.99l.1-.01.115-.004c.563-.048.888-.44.888-.787 0-.371-.37-.793-1.003-.793-.418 0-.76.195-.917.427a.5.5 0 0 1-.826-.562c.367-.54 1.038-.865 1.743-.865M7.42 5.003h.003l.017.001v.001c1.027.112 1.93.93 1.803 2.051-.063.558-.367.957-.714 1.257-.33.286-.751.522-1.092.727-.532.32-.91.592-1.084.959h2.393a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5c0-1.275.968-1.89 1.676-2.316.387-.233.705-.412.953-.627.232-.2.348-.389.374-.613.05-.436-.3-.883-.928-.945l-.02-.003a1 1 0 0 0-1.081.666.5.5 0 0 1-.948-.323A1.995 1.995 0 0 1 7.42 5.003M3.223 3.084A.5.5 0 0 1 4 3.5v5a.5.5 0 0 1-1 0V4.434l-.723.482a.5.5 0 0 1-.554-.832z" />{props.children}</SvgRoot>;
});
export default IconNumbersTilt;
