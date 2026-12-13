import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber1Fill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber1Fill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-1-fill"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m.736 4.06a.5.5 0 0 0-.513.024l-1.5 1a.5.5 0 1 0 .554.832L8 6.434V10.5a.5.5 0 0 0 1 0v-5a.5.5 0 0 0-.264-.44" />{props.children}</SvgRoot>;
});
export default IconCircleNumber1Fill;
