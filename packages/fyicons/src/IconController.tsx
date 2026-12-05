import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconController = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconController(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="controller"><path stroke="currentColor" d="M11.502 3.5a3 3 0 0 1 3 3v3h-.001l-.001.001v1.255a1.744 1.744 0 0 1-3.398.552l-.545-1.637a.25.25 0 0 0-.237-.17H5.68a.25.25 0 0 0-.237.17l-.546 1.637a1.744 1.744 0 0 1-3.397-.552V7.304l.002-.04V6.5a3 3 0 0 1 3-3z" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M12.5 3.25a.5.5 0 0 0-.5-.5h-1.5v.5m-5 0v-.5H4a.5.5 0 0 0-.5.5m1 2.25v2m1-1h-2" /><circle cx={11.5} cy={6.5} r={1.125} stroke="currentColor" />{props.children}</SvgRoot>;
});
export default IconController;
