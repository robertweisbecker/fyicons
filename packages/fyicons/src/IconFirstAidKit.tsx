import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFirstAidKit = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFirstAidKit(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="first-aid-kit"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 4.5v-2a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v2" /><path fill="currentColor" d="M13.5 3A1.5 1.5 0 0 1 15 4.5v6a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 10.5v-6A1.5 1.5 0 0 1 2.5 3zM7 5v2H5v2h2v2h2V9h2V7H9V5z" />{props.children}</SvgRoot>;
});
export default IconFirstAidKit;
