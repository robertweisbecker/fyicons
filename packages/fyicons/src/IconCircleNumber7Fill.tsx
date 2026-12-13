import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber7Fill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber7Fill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-7-fill"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1M6.5 4.999a.5.5 0 0 0 0 1h2.262l-1.726 4.316a.5.5 0 0 0 .929.37l1.999-5a.5.5 0 0 0-.464-.686z" />{props.children}</SvgRoot>;
});
export default IconCircleNumber7Fill;
