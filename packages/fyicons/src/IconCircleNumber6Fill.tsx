import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber6Fill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber6Fill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-6-fill"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m.936 4.254a.5.5 0 0 0-.59-.23l-.092.04-.001.001h-.001l-.003.002-.007.004-.101.064a5 5 0 0 0-1.023.92A4.7 4.7 0 0 0 6 9.12v.006a2.125 2.125 0 1 0 1.612-2.06 4 4 0 0 1 .881-.954c.082-.063.15-.11.194-.14l.05-.03.01-.005.082-.06a.5.5 0 0 0 .107-.622M8.125 8a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25" />{props.children}</SvgRoot>;
});
export default IconCircleNumber6Fill;
