import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber5Fill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber5Fill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-5-fill"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1M6.833 5a.5.5 0 0 0-.473.337l-.021.089-.333 2.22.635.554h.005l.02-.007.085-.022a6 6 0 0 1 .314-.07C7.33 8.049 7.67 8 8 8h.048c.552.003 1.007.48.99 1.067a1.06 1.06 0 0 1-.889 1.016l-.045.008c-.429.07-.86-.116-1.104-.475l-.087-.127a.5.5 0 0 0-.826.563l.086.128c.463.68 1.28 1.03 2.092.897l.046-.008a2.06 2.06 0 0 0 1.727-1.971C10.071 7.984 9.203 7.007 8.054 7H8c-.32 0-.635.035-.898.078L7.264 6H9.5a.5.5 0 0 0 0-1z" />{props.children}</SvgRoot>;
});
export default IconCircleNumber5Fill;
