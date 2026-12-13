import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNotepad = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNotepad(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="notepad"><path fill="currentColor" d="M10.5 1a.5.5 0 0 1 .5.5V2h1.5a.5.5 0 0 1 .5.5V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V2.5a.5.5 0 0 1 .5-.5H5v-.5a.5.5 0 0 1 1 0V2h1.5v-.5a.5.5 0 0 1 1 0V2H10v-.5a.5.5 0 0 1 .5-.5M4 13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3h-1v.5a.5.5 0 0 1-1 0V3H8.5v.5a.5.5 0 0 1-1 0V3H6v.5a.5.5 0 0 1-1 0V3H4z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m5.5 7.5.419-.419a.82.82 0 0 1 1.162 0c.25.25.632.312.949.154l.977-.488a2.34 2.34 0 0 1 1.045-.247h.448m-4 4 .05-.09c.281-.499.918-.67 1.412-.377A1.02 1.02 0 0 0 9.3 9.767l.2-.267" />{props.children}</SvgRoot>;
});
export default IconNotepad;
