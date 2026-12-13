import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquareNumber5 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquareNumber5(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-number-5"><path fill="currentColor" d="M11.5 2A2.5 2.5 0 0 1 14 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2zm-7 1A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3zm5 2a.5.5 0 0 1 0 1H7.264l-.162 1.078C7.365 7.035 7.68 7 8 7h.054c1.149.007 2.017.984 1.984 2.098a2.06 2.06 0 0 1-1.727 1.971l-.046.008a2.12 2.12 0 0 1-2.092-.897l-.086-.128a.5.5 0 0 1 .826-.563L7 9.616c.244.359.675.545 1.104.475l.045-.008c.501-.082.874-.508.89-1.016C9.054 8.48 8.6 8.003 8.047 8H8c-.33 0-.67.049-.935.1a6 6 0 0 0-.399.093l-.02.006-.005.001-.635-.554.333-2.22.021-.09A.5.5 0 0 1 6.833 5z" />{props.children}</SvgRoot>;
});
export default IconSquareNumber5;
