import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconArchway = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconArchway(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="archway"><path fill="currentColor" d="M14.5 2a.5.5 0 0 1 0 1H14v4h.5a.5.5 0 0 1 0 1H14v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V9a1 1 0 0 0-2 0v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8h-.5a.5.5 0 0 1 0-1H2V3h-.5a.5.5 0 0 1 0-1zM8 5a3 3 0 0 0-3 3H3v5h3V9a2 2 0 1 1 4 0v4h3V8h-2a3 3 0 0 0-1.852-2.771A3 3 0 0 0 8 5M3 7h1.128a4 4 0 0 1 1.044-1.828A4 4 0 0 1 11.872 7H13V3H3z" />{props.children}</SvgRoot>;
});
export default IconArchway;
