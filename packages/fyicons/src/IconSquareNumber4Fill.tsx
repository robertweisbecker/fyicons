import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSquareNumber4Fill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSquareNumber4Fill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="square-number-4-fill"><path fill="currentColor" d="M11.5 2A2.5 2.5 0 0 1 14 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2zM9.25 5.773c0-.727-.932-1.029-1.358-.439L5.38 8.811A.75.75 0 0 0 5.989 10H8.25v.5a.5.5 0 0 0 1 0V10h.5a.5.5 0 0 0 0-1h-.5zM8.25 9H6.478L8.25 6.547z" />{props.children}</SvgRoot>;
});
export default IconSquareNumber4Fill;
