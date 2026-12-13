import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSendAlt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSendAlt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="send-alt"><path fill="currentColor" d="M2.095 4.3c-.544-1.471.973-2.86 2.39-2.189l9.571 4.533c1.143.542 1.143 2.17 0 2.711l-9.57 4.534c-1.418.671-2.935-.718-2.39-2.189L3.463 8zm1.962-1.285a.75.75 0 0 0-1.024.938L4.345 7.5h4.153a.5.5 0 0 1 0 1H4.345l-1.312 3.547a.75.75 0 0 0 1.024.938l9.57-4.533a.5.5 0 0 0 0-.904z" />{props.children}</SvgRoot>;
});
export default IconSendAlt;
