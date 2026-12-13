import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconReceipt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconReceipt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="receipt"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 14.5h-8a2 2 0 0 1-2-2v-10l1.5-1 1.5 1 1.5-1 1.5 1 1.5-1 1.5 1v7" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 9.5v4a1 1 0 1 1-2 0v-4zm-9-3h2m2 0h1m-5 3h2m2 0h1" />{props.children}</SvgRoot>;
});
export default IconReceipt;
