import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconReceipt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconReceipt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="receipt"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12 2.5H4.5a2 2 0 0 0-2 2v9l2-2 2 2 2-2 2 2V7" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 9.5V4a1.5 1.5 0 0 0-3 0v3.5z" /><path stroke="currentColor" strokeLinecap="round" d="M4.5 5.5h4m-4 3h2" />{props.children}</SvgRoot>;
});
export default IconReceipt;
