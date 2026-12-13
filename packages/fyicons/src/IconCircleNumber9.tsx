import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber9 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber9(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-9"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m0 3a2 2 0 0 1 2 2.001c0 1.396-.562 2.385-1.126 3.02-.28.314-.56.543-.772.693a4 4 0 0 1-.341.215l-.025.012-.007.004-.003.002h-.001l-.001.001-.095.036a.501.501 0 0 1-.354-.93l.01-.004.047-.027q.068-.039.191-.126a3.6 3.6 0 0 0 .913-.945Q8.226 9 8 9.001A2.001 2.001 0 0 1 8 5m0 1a1 1 0 1 0 .001 2.001A1 1 0 0 0 8 6" />{props.children}</SvgRoot>;
});
export default IconCircleNumber9;
