import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserBadgePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserBadgePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-badge-plus"><path fill="currentColor" d="M12.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7M8 9c.5 0 .996.057 1.475.168q-.43.391-.748.88A6 6 0 0 0 8 10c-1.34 0-2.618.484-3.553 1.334a4.44 4.44 0 0 0-1.23 1.854.51.51 0 0 0 .116.535c.144.16.387.277.667.277h4.258q.19.535.5 1H4a1.9 1.9 0 0 1-1.41-.607 1.51 1.51 0 0 1-.32-1.527 5.44 5.44 0 0 1 1.504-2.271C4.902 9.569 6.424 9 8 9m4.5 1a.5.5 0 0 0-.5.5v1.495h-1.5a.5.5 0 0 0 0 1H12V14.5a.5.5 0 0 0 1 0v-1.505h1.5a.5.5 0 0 0 0-1H13V10.5a.5.5 0 0 0-.5-.5M8 1a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5" />{props.children}</SvgRoot>;
});
export default IconUserBadgePlus;
