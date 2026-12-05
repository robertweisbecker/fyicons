import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChecklistChecked = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChecklistChecked(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="checklist-checked"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 4.5h6m-6 7h6m-8-9-2.25 4-1.75-2m4.001 5-2.25 4-1.75-2" />{props.children}</SvgRoot>;
});
export default IconChecklistChecked;
