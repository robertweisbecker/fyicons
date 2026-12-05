import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconKbdCommand = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconKbdCommand(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="kbd-command"><path stroke="currentColor" d="M9.5 6.5h2a2 2 0 1 0 0-4 2 2 0 0 0-2 2zm-3 0h3v3h-3zm3 3h2a2 2 0 1 1 0 4 2 2 0 0 1-2-2zm-3-3h-2a2 2 0 1 1 0-4 2 2 0 0 1 2 2zm0 3h-2a2 2 0 1 0 0 4 2 2 0 0 0 2-2z" />{props.children}</SvgRoot>;
});
export default IconKbdCommand;
