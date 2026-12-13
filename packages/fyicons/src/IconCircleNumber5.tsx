import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber5 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber5(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-5"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m1.5 3a.5.5 0 0 1 0 1H7.264l-.162 1.078C7.365 7.035 7.68 7 8 7h.054c1.149.007 2.017.984 1.984 2.098a2.06 2.06 0 0 1-1.727 1.971l-.046.008a2.12 2.12 0 0 1-2.092-.897l-.086-.128a.5.5 0 0 1 .826-.563L7 9.616c.244.359.675.545 1.104.475l.045-.008c.501-.082.874-.508.89-1.016C9.054 8.48 8.6 8.003 8.047 8H8c-.33 0-.67.049-.935.1a6 6 0 0 0-.399.093l-.02.006-.005.001-.635-.554.333-2.22.021-.09A.5.5 0 0 1 6.833 5z" />{props.children}</SvgRoot>;
});
export default IconCircleNumber5;
