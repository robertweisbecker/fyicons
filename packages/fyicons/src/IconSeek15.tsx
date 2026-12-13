import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSeek15 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSeek15(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="seek-15"><path fill="currentColor" d="M13.5 7.001a.5.5 0 0 1 0 1h-2.236l-.162 1.078c.263-.043.578-.078.898-.078h.054c1.149.007 2.017.985 1.984 2.098a2.06 2.06 0 0 1-1.728 1.972l-.045.007a2.12 2.12 0 0 1-2.092-.897l-.086-.128a.5.5 0 0 1 .826-.562l.087.126c.244.359.675.545 1.104.475l.045-.008c.501-.082.874-.508.89-1.015.016-.588-.439-1.065-.991-1.068H12c-.33 0-.67.049-.935.1a6 6 0 0 0-.399.094l-.02.005-.005.001-.635-.553.333-2.221.021-.089a.5.5 0 0 1 .473-.337zm-5.499-6a7 7 0 0 1 4.693 1.806l.744-.743a.33.33 0 0 1 .564.233V4.67a.33.33 0 0 1-.33.33h-2.373a.33.33 0 0 1-.234-.563l.92-.92A5.997 5.997 0 0 0 2 8a6 6 0 0 0 1.758 4.242.501.501 0 0 1-.708.708A7.002 7.002 0 0 1 8 1.001m-.028 6.084a.5.5 0 0 1 .777.416v5a.5.5 0 1 1-1 0V8.435l-.723.482a.5.5 0 1 1-.554-.832z" />{props.children}</SvgRoot>;
});
export default IconSeek15;
