import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSummary = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSummary(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="summary"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 11.5h6m-6-7h6" /><path stroke="currentColor" d="M5.5 11.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0-7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />{props.children}</SvgRoot>;
});
export default IconSummary;
