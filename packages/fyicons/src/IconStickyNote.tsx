import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconStickyNote = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconStickyNote(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sticky-note"><path stroke="currentColor" d="M7.672 13.5H3.5a1 1 0 0 1-1-1v-8a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3.172a2 2 0 0 1-.586 1.414l-3.828 3.828a2 2 0 0 1-1.414.586Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 6.5v1a1 1 0 0 1-1 1H8.75a.25.25 0 0 0-.25.25v3.75a1 1 0 0 1-1 1h-2" />{props.children}</SvgRoot>;
});
export default IconStickyNote;
