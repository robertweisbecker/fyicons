import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHighlighter = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHighlighter(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="highlighter"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m5 12 3-1 5.94-5.94a1.5 1.5 0 0 0 0-2.12l-.953-.952a1.5 1.5 0 0 0-2.043-.073L4.5 7.5l-1 3M8 11 4.5 7.5M5 12l-1.5-1.5M5 12l-1.373 1.373a.25.25 0 0 1-.288.046l-1.84-.92 2-2" />{props.children}</SvgRoot>;
});
export default IconHighlighter;
