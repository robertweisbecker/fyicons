import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHighlighterTip = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHighlighterTip(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="highlighter-tip"><path stroke="currentColor" strokeLinecap="round" d="M11.5 14.5v-3.604q0-.396-.078-.784l-.68-3.406A1.5 1.5 0 0 0 9.27 5.5H6.73a1.5 1.5 0 0 0-1.471 1.206l-.681 3.406a4 4 0 0 0-.078.784V14.5z" /><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 1.5v4h-3v-2z" /><path stroke="currentColor" strokeLinejoin="round" d="M11.5 10.5h-7" />{props.children}</SvgRoot>;
});
export default IconHighlighterTip;
