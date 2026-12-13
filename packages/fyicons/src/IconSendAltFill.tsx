import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSendAltFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSendAltFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="send-alt-fill"><path fill="currentColor" d="M2.057 3.756c-.342-1.027.694-1.973 1.686-1.54l10.106 4.409c1.2.524 1.2 2.226 0 2.75l-10.106 4.41c-.992.431-2.028-.514-1.686-1.541l.905-2.718A1.5 1.5 0 0 1 4.386 8.5h4.11a.5.5 0 0 0 0-1h-4.11c-.646 0-1.22-.414-1.424-1.026z" />{props.children}</SvgRoot>;
});
export default IconSendAltFill;
